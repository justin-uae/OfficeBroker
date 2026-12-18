"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import PhoneInput, {
  formatPhoneNumberIntl,
  isValidPhoneNumber,
  isSupportedCountry,
  type Country,
} from "react-phone-number-input";
import CountrySelect from "@/components/CountrySelect";
import { CRM_API_URL, FORM_ENDPOINT, RECAPTCHA_SITE_KEY, SITE } from "@/data/site";
import { ENQUIRY_INTERESTS } from "@/data/service-nav";
import { track } from "@/lib/analytics";

const STEPS = ["What do you need?", "About your team", "Your contact details"];
const LAST_STEP = STEPS.length - 1;
const TEAM_SIZES = ["Just me", "2–4 people", "5–10 people", "11–20 people", "20+ people"];

const DEFAULT_COUNTRY: Country = "AE";

// Flags are served as static SVGs from public/flags/ (copied from country-flag-icons/3x2) and
// fetched only when shown, instead of importing react-phone-number-input/flags, which bundled
// all ~265 flags as inline SVG components (~230 KB of JS) into every page with a form.
const FLAG_URL = "/flags/{XX}.svg";
function LazyFlag({ country, countryName, flagUrl = FLAG_URL }: { country: Country; countryName: string; flagUrl?: string }) {
  return (
    <img
      src={flagUrl.replace("{XX}", country)}
      alt={countryName}
      loading="lazy"
      decoding="async"
      width={20}
      height={15}
    />
  );
}

declare global {
  interface Window {
    grecaptcha?: {
      getResponse(widgetId?: number): string;
      reset(widgetId?: number): void;
      render(container: HTMLElement, parameters: { sitekey: string }): number;
    };
  }
}

// reCAPTCHA is loaded on demand — only once a visitor starts interacting with a form — instead of
// site-wide from the root layout. It's ~300 KB of third-party JS that most visitors (who read and
// leave, or call/WhatsApp) never need, and it was being downloaded on every page view.
let recaptchaPromise: Promise<void> | null = null;
function loadRecaptcha(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.grecaptcha?.render) return Promise.resolve();
  if (recaptchaPromise) return recaptchaPromise;
  recaptchaPromise = new Promise<void>((resolve, reject) => {
    const callbackName = "__onRecaptchaLoad";
    (window as unknown as Record<string, () => void>)[callbackName] = () => resolve();
    const script = document.createElement("script");
    // render=explicit: each form renders its own widget (see ensureWidget below).
    script.src = `https://www.google.com/recaptcha/api.js?render=explicit&onload=${callbackName}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      recaptchaPromise = null; // allow a retry on the next interaction
      reject(new Error("reCAPTCHA failed to load"));
    };
    document.head.appendChild(script);
  });
  return recaptchaPromise;
}

// Best-effort forward to the CRM so this enquiry also lands as a lead there. Fire-and-forget by
// design: it must never block, delay or affect the existing send-enquiry.php email flow or its
// success/error UI — a slow or unreachable CRM should be invisible to the visitor.
function forwardToCrm(formData: FormData, context?: string) {
  try {
    fetch(CRM_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        // The CRM endpoint has no fields for these, so they lead the message rather than being lost.
        message: [
          formData.get("interest") ? `Interested in: ${formData.get("interest")}` : "",
          formData.get("team_size") ? `Team size: ${formData.get("team_size")}` : "",
          String(formData.get("message") || ""),
        ]
          .filter(Boolean)
          .join("\n"),
        utm_campaign: context || formData.get("context") || "",
        landingPage: typeof window !== "undefined" ? window.location.href : "",
      }),
    }).catch(() => {});
  } catch {
    // Swallow — this is a secondary integration, never the primary submission path.
  }
}

export default function ContactForm({
  context,
  interest: defaultInterest = "",
}: {
  context?: string;
  /** Preselects the "Interested in" field, e.g. on a service page. */
  interest?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [phone, setPhone] = useState<string>();
  const [defaultCountry, setDefaultCountry] = useState<Country>(DEFAULT_COUNTRY);
  const recaptchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);

  const [engaged, setEngaged] = useState(false);
  const fieldId = useId();

  // Stepper: 0 = what they need, 1 = team size + notes, 2 = contact details + submit.
  // All steps stay mounted (inactive ones are `hidden`) so every choice is still in the FormData.
  const [step, setStep] = useState(0);
  const stepHeadingRef = useRef<HTMLParagraphElement>(null);
  const stepChanged = useRef(false);
  useEffect(() => {
    if (!stepChanged.current) return;
    stepHeadingRef.current?.focus();
  }, [step]);
  const goTo = useCallback((next: number) => {
    stepChanged.current = true;
    setStep(Math.max(0, Math.min(LAST_STEP, next)));
  }, []);

  // Renders this form's own reCAPTCHA widget into its own div. Explicit rendering (rather than the
  // script's one-time auto-scan) also covers forms mounted later via client-side navigation.
  const ensureWidget = useCallback(() => {
    loadRecaptcha()
      .then(() => {
        if (widgetIdRef.current !== null || !recaptchaRef.current || !window.grecaptcha?.render) return;
        widgetIdRef.current = window.grecaptcha.render(recaptchaRef.current, { sitekey: RECAPTCHA_SITE_KEY });
      })
      .catch(() => {});
  }, []);

  // First focus/tap/hover on the form: load reCAPTCHA and look up the visitor's dial code.
  const handleEngage = useCallback(() => {
    if (engaged) return;
    setEngaged(true);
    ensureWidget();
    track("form_start", { form_location: context || "unknown" });
  }, [engaged, ensureWidget, context]);

  // Best-effort: default the dial code to the visitor's own country, detected from their IP.
  // Deferred until the visitor engages with the form, never blocks it — falls back to
  // DEFAULT_COUNTRY on any failure, and does nothing once the visitor has already picked a
  // country themselves (PhoneInput ignores defaultCountry then).
  useEffect(() => {
    if (!engaged) return;
    let cancelled = false;
    fetch("https://get.geojs.io/v1/ip/country.json")
      .then((res) => res.json())
      .then((data) => {
        const detected = data?.country as string | undefined;
        if (!cancelled && detected && isSupportedCountry(detected)) {
          setDefaultCountry(detected as Country);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [engaged]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Enter on an earlier step moves forward rather than submitting.
    if (step < LAST_STEP) {
      goTo(step + 1);
      return;
    }

    if (!phone || !isValidPhoneNumber(phone)) {
      setError("Please enter a valid phone number.");
      setStatus("error");
      return;
    }

    const recaptchaResponse =
      widgetIdRef.current !== null ? window.grecaptcha?.getResponse(widgetIdRef.current) ?? "" : "";
    if (!recaptchaResponse) {
      ensureWidget();
      setError("Please confirm you are not a robot.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.set("g-recaptcha-response", recaptchaResponse);
    formData.set("page", window.location.pathname);

    forwardToCrm(formData, context);

    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        track("generate_lead", {
          form_location: context || "unknown",
          interest: String(formData.get("interest") || ""),
          team_size: String(formData.get("team_size") || ""),
        });
      } else {
        track("form_error", { form_location: context || "unknown", reason: "server" });
        setError(data.message || "Something went wrong. Please try again.");
        setStatus("error");
        if (widgetIdRef.current !== null) window.grecaptcha?.reset(widgetIdRef.current);
      }
    } catch {
      track("form_error", { form_location: context || "unknown", reason: "network" });
      setError("Something went wrong. Please try again.");
      setStatus("error");
      if (widgetIdRef.current !== null) window.grecaptcha?.reset(widgetIdRef.current);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="py-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50">
          <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <p className="mt-5 text-lg font-semibold text-slate-900">Thank you, your enquiry is in.</p>
        <p className="mt-1 text-sm text-slate-600">An advisor will be in touch shortly. Need an answer sooner?</p>
        <div className="mt-5 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
          <a
            href={SITE.phoneHref}
            data-track-location="form-success"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            <PhoneIcon className="h-4 w-4" /> Call us
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-track-location="form-success"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <ChatIcon className="h-4 w-4 text-emerald-600" /> WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleEngage}
      onPointerEnter={handleEngage}
      onTouchStart={handleEngage}
    >
      {context && <input type="hidden" name="context" value={context} />}

      {/* Progress */}
      <div className="mb-5">
        <div className="flex items-center justify-between text-xs font-medium">
          <p
            ref={stepHeadingRef}
            tabIndex={-1}
            aria-live="polite"
            className="text-[15px] font-semibold text-slate-900 focus:outline-none"
          >
            {STEPS[step]}
          </p>
          <span className="shrink-0 text-slate-500">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden>
          {STEPS.map((s, i) => (
            <span
              key={s}
              className={`h-1.5 rounded-full transition-colors duration-300 ${
                i <= step ? "bg-gradient-to-r from-brand-700 to-brand-500" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: what they need */}
      <div hidden={step !== 0}>
        <fieldset>
          <legend className="sr-only">What do you need?</legend>
          <div className="grid grid-cols-2 gap-2">
            {ENQUIRY_INTERESTS.map((i, idx) => (
              <label
                key={i}
                className={`block min-w-0 cursor-pointer ${idx === ENQUIRY_INTERESTS.length - 1 && idx % 2 === 0 ? "col-span-2" : ""}`}
                // Picking an option is the whole step, so a mouse/tap choice moves on automatically.
                // (detail is 0 for keyboard-generated clicks, so arrowing through options doesn't.)
                onClick={(e) => {
                  if (e.detail > 0) window.setTimeout(() => goTo(1), 200);
                }}
              >
                <input
                  type="radio"
                  name="interest"
                  value={i}
                  defaultChecked={i === defaultInterest}
                  className="peer sr-only"
                />
                <span className={OPTION_CLASS}>
                  <span className="leading-snug">{i}</span>
                  <CheckDot />
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Step 2: team size + notes */}
      <div hidden={step !== 1} className="space-y-5">
        <fieldset>
          <legend className={LABEL_CLASS}>How many people?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TEAM_SIZES.map((t) => (
              <label key={t} className="cursor-pointer">
                <input type="radio" name="team_size" value={t} className="peer sr-only" />
                <span className={CHIP_CLASS}>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Anything else?" optional htmlFor={`${fieldId}-message`}>
          <textarea
            id={`${fieldId}-message`}
            name="message"
            rows={3}
            placeholder="Preferred area, budget, move-in date…"
            className={`${INPUT_CLASS} h-auto resize-y py-3`}
          />
        </Field>
      </div>

      {/* Step 3: contact details */}
      <div hidden={step !== 2} className="space-y-4">
        <Field label="Full name" htmlFor={`${fieldId}-name`}>
          <div className="relative">
            <UserIcon className={ICON_CLASS} />
            <input
              id={`${fieldId}-name`}
              // Only required on the visible step: browsers refuse to submit a form whose hidden
              // required field is empty, which would break Enter-to-advance on the earlier steps.
              required={step === 2}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              className={`${INPUT_CLASS} pl-11`}
            />
          </div>
        </Field>
        <Field label="Email" htmlFor={`${fieldId}-email`}>
          <div className="relative">
            <MailIcon className={ICON_CLASS} />
            <input
              id={`${fieldId}-email`}
              required={step === 2}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              className={`${INPUT_CLASS} pl-11`}
            />
          </div>
        </Field>
        <Field label="Phone" htmlFor={`${fieldId}-phone`}>
          <div className="flex h-12 rounded-xl border border-slate-200 bg-slate-50/70 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-500/15 hover:border-slate-300">
            <PhoneInput
              required={step === 2}
              international={false}
              defaultCountry={defaultCountry}
              value={phone}
              onChange={setPhone}
              flagUrl={FLAG_URL}
              flagComponent={LazyFlag}
              countrySelectComponent={CountrySelect}
              className="flex min-w-0 flex-1"
              numberInputProps={{
                id: `${fieldId}-phone`,
                autoComplete: "tel",
                placeholder: "50 123 4567",
                className:
                  "min-w-0 flex-1 rounded-r-xl bg-transparent px-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none",
              }}
            />
          </div>
          <input type="hidden" name="phone" value={phone ? formatPhoneNumberIntl(phone) : ""} />
        </Field>

        <div className="max-w-full overflow-hidden min-h-[60px] sm:min-h-[78px]">
          <div ref={recaptchaRef} className="origin-top-left scale-75 sm:scale-100" />
        </div>

        {status === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-inset ring-red-200">
            <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-11.5a.75.75 0 011.5 0v4a.75.75 0 01-1.5 0v-4zM10 14.75a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex gap-2">
        {step > 0 && (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/25"
          >
            <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 10H4M9 5l-5 5 5 5" />
            </svg>
            Back
          </button>
        )}
        {step < LAST_STEP ? (
          <button type="button" onClick={() => goTo(step + 1)} className={PRIMARY_BUTTON_CLASS}>
            {step === 0 ? "Next" : "Continue"}
            <ArrowIcon />
          </button>
        ) : (
          <button type="submit" disabled={status === "submitting"} className={PRIMARY_BUTTON_CLASS}>
            {status === "submitting" ? (
              <>
                <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 animate-spin" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                  <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Sending…
              </>
            ) : (
              <>
                Request a Quote
                <ArrowIcon />
              </>
            )}
          </button>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
        <svg aria-hidden viewBox="0 0 20 20" className="mt-px h-3.5 w-3.5 shrink-0 text-slate-400" fill="currentColor">
          <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
        </svg>
        <span>
          Your details stay private. By submitting you agree to our{" "}
          <a href="/privacy/" className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-2 hover:decoration-slate-500">Privacy Policy</a> and{" "}
          <a href="/terms/" className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-2 hover:decoration-slate-500">Terms</a>.
        </span>
      </p>
    </form>
  );
}

const PRIMARY_BUTTON_CLASS =
  "group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-700 to-brand-600 px-5 text-[15px] font-semibold text-white shadow-lg shadow-brand-700/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-700/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0";
const OPTION_CLASS =
  "flex h-full min-h-[44px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[13px] font-medium text-slate-700 transition hover:border-brand-300 hover:bg-brand-50/60 peer-checked:border-brand-600 peer-checked:bg-brand-50 peer-checked:text-brand-800 peer-checked:ring-1 peer-checked:ring-brand-600 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/25 [&>span:last-child]:opacity-0 peer-checked:[&>span:last-child]:opacity-100";

function CheckDot() {
  return (
    <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition-opacity">
      <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 10.5l3 3 7-7" />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

const LABEL_CLASS = "text-[13px] font-semibold text-slate-700";
const INPUT_CLASS =
  "block h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-[15px] text-slate-900 placeholder:text-slate-400 transition hover:border-slate-300 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/15";
const ICON_CLASS = "pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400";
const CHIP_CLASS =
  "inline-flex min-h-[36px] select-none items-center rounded-full border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white peer-checked:shadow-md peer-checked:shadow-brand-600/25 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/25";

function Field({
  label,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className={`mb-1.5 flex items-baseline justify-between ${LABEL_CLASS}`}>
        {label}
        {optional && <span className="text-xs font-normal text-slate-500">Optional</span>}
      </label>
      {children}
    </div>
  );
}

type IconProps = { className?: string };
const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
function UserIcon({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  );
}
function MailIcon({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}
function PhoneIcon({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
    </svg>
  );
}
function ChatIcon({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M20 12a8 8 0 01-11.6 7.1L4 20l1-4.1A8 8 0 1120 12z" />
    </svg>
  );
}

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
        message: formData.get("message"),
        utm_campaign: context || formData.get("context") || "",
        landingPage: typeof window !== "undefined" ? window.location.href : "",
      }),
    }).catch(() => {});
  } catch {
    // Swallow — this is a secondary integration, never the primary submission path.
  }
}

export default function ContactForm({ context, bare }: { context?: string; bare?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [phone, setPhone] = useState<string>();
  const [defaultCountry, setDefaultCountry] = useState<Country>(DEFAULT_COUNTRY);
  const recaptchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);

  const [engaged, setEngaged] = useState(false);
  const fieldId = useId();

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
  }, [engaged, ensureWidget]);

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

    forwardToCrm(formData, context);

    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setError(data.message || "Something went wrong. Please try again.");
        setStatus("error");
        if (widgetIdRef.current !== null) window.grecaptcha?.reset(widgetIdRef.current);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
      if (widgetIdRef.current !== null) window.grecaptcha?.reset(widgetIdRef.current);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-brand-50 border border-brand-100 p-8 text-center">
        <h3 className="text-lg font-semibold text-brand-900">Thank you — we'll be in touch shortly.</h3>
        <p className="mt-2 text-sm text-slate-600">
          You can also call us directly on{" "}
          <a href={SITE.phoneHref} className="font-semibold text-brand-700">{SITE.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleEngage}
      onPointerEnter={handleEngage}
      onTouchStart={handleEngage}
      className={
        bare
          ? "space-y-4"
          : "space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      }
    >
      {context && <input type="hidden" name="context" value={context} />}
      <div>
        <label htmlFor={`${fieldId}-name`} className="block text-sm font-medium text-slate-700">Full Name</label>
        <input
          id={`${fieldId}-name`}
          required
          type="text"
          name="name"
          autoComplete="name"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label htmlFor={`${fieldId}-phone`} className="block text-sm font-medium text-slate-700">Phone Number</label>
        <PhoneInput
          required
          international={false}
          defaultCountry={defaultCountry}
          value={phone}
          onChange={setPhone}
          flagUrl={FLAG_URL}
          flagComponent={LazyFlag}
          countrySelectComponent={CountrySelect}
          className="mt-1 flex"
          numberInputProps={{
            id: `${fieldId}-phone`,
            autoComplete: "tel",
            className:
              "min-w-0 flex-1 rounded-r-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500",
          }}
        />
        <input type="hidden" name="phone" value={phone ? formatPhoneNumberIntl(phone) : ""} />
      </div>
      <div>
        <label htmlFor={`${fieldId}-email`} className="block text-sm font-medium text-slate-700">Email Address</label>
        <input
          id={`${fieldId}-email`}
          required
          type="email"
          name="email"
          autoComplete="email"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label htmlFor={`${fieldId}-message`} className="block text-sm font-medium text-slate-700">Message</label>
        <textarea
          id={`${fieldId}-message`}
          name="message"
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div className="max-w-full overflow-hidden min-h-[60px] sm:min-h-[78px]">
        <div ref={recaptchaRef} className="origin-top-left scale-75 sm:scale-100" />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending…" : "Submit"}
      </button>
      <p className="text-xs text-slate-600">
        By submitting your information you agree to our{" "}
        <a href="/privacy/" className="underline">Privacy Policy</a> and{" "}
        <a href="/terms/" className="underline">Terms &amp; Conditions</a>.
      </p>
    </form>
  );
}

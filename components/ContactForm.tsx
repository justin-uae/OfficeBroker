"use client";

import { useState } from "react";
import { FORM_ENDPOINT, RECAPTCHA_SITE_KEY, SITE } from "@/data/site";

declare global {
  interface Window {
    grecaptcha?: {
      getResponse(): string;
      reset(): void;
    };
  }
}

export default function ContactForm({ context, bare }: { context?: string; bare?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const recaptchaResponse = window.grecaptcha?.getResponse() ?? "";
    if (!recaptchaResponse) {
      setError("Please confirm you are not a robot.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.set("g-recaptcha-response", recaptchaResponse);

    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setError(data.message || "Something went wrong. Please try again.");
        setStatus("error");
        window.grecaptcha?.reset();
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
      window.grecaptcha?.reset();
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
      className={
        bare
          ? "space-y-4"
          : "space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      }
    >
      {context && <input type="hidden" name="context" value={context} />}
      <div>
        <label className="block text-sm font-medium text-slate-700">Full Name</label>
        <input
          required
          type="text"
          name="name"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Phone Number</label>
        <input
          required
          type="tel"
          name="phone"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Email Address</label>
        <input
          required
          type="email"
          name="email"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Message</label>
        <textarea
          name="message"
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div className="max-w-full overflow-hidden">
        <div
          className="g-recaptcha origin-top-left scale-75 sm:scale-100"
          data-sitekey={RECAPTCHA_SITE_KEY}
        />
      </div>

      {status === "error" && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending…" : "Submit"}
      </button>
      <p className="text-xs text-slate-500">
        By submitting your information you agree to the{" "}
        <a href="/terms" className="underline">Privacy Policy</a> and Terms Apply.
      </p>
    </form>
  );
}

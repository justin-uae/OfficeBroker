// Conversion tracking. Events go to GA4 via gtag when NEXT_PUBLIC_GA_ID is set at build time
// (see components/Analytics.tsx), and are also pushed to window.dataLayer so a GTM container can
// pick them up instead. With neither configured, track() does nothing.
//
// Events (mark generate_lead, click_phone and click_whatsapp as key events in GA4 admin):
//   generate_lead   - enquiry form submitted successfully   { form_location, interest, team_size }
//   form_start      - first interaction with an enquiry form { form_location }
//   form_error      - submission failed                      { form_location, reason }
//   click_phone     - tel: link clicked                      { location }
//   click_whatsapp  - WhatsApp link clicked                  { location }
//   click_email     - mailto: link clicked                   { location }

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    if (window.gtag) {
      window.gtag("event", event, params);
    } else if (window.dataLayer) {
      window.dataLayer.push({ event, ...params });
    }
  } catch {
    // Tracking must never break the page.
  }
}

/** Classifies a clicked href into a contact event, or null if it isn't a contact link. */
export function contactEventFor(href: string): string | null {
  if (href.startsWith("tel:")) return "click_phone";
  if (href.startsWith("mailto:")) return "click_email";
  if (/wa\.me|whatsapp\.com/i.test(href)) return "click_whatsapp";
  return null;
}

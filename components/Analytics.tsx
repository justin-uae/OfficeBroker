"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, contactEventFor, track } from "@/lib/analytics";

// Loads GA4 only when NEXT_PUBLIC_GA_ID is set at build time. GA4's enhanced measurement records
// client-side navigations as page views, so no route listener is needed here.
//
// Also records every phone / WhatsApp / email click site-wide with one delegated listener, so
// links in server components (header, footer, page bodies) are tracked without each becoming a
// client component. `data-track-location` on a link (or an ancestor) labels where it was.
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const event = contactEventFor(link.getAttribute("href") || "");
      if (!event) return;
      const labelled = link.closest("[data-track-location]") as HTMLElement | null;
      track(event, { location: labelled?.dataset.trackLocation || window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}

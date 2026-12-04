"use client";

import { useEffect } from "react";
import { trackEvent } from "@/app/utils/analytics";

// Site-wide tracking of important contact actions. Renders nothing.
//   - clicks on mailto: / tel: / WhatsApp / Calendly links
//   - a finished booking inside the embedded Calendly widget
export default function LeadClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const params = {
        link_url: href,
        link_text: (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 100),
        page_path: window.location.pathname,
      };

      if (href.startsWith("mailto:")) trackEvent("email_click", params);
      else if (href.startsWith("tel:")) trackEvent("phone_click", params);
      else if (/wa\.me|whatsapp\.com/i.test(href)) trackEvent("whatsapp_click", params);
      else if (/calendly\.com/i.test(href)) trackEvent("calendly_click", params);
    };

    // The embedded Calendly widget tells the page when a meeting is booked.
    const onMessage = (e) => {
      if (e.origin !== "https://calendly.com") return;
      if (e.data?.event === "calendly.event_scheduled") {
        trackEvent("calendly_booking", { page_path: window.location.pathname });
      }
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}

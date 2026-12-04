// Small helpers for sending events to Google Tag Manager (GTM).
// GTM reads everything pushed to `window.dataLayer`; GTM then forwards
// these events to GA4 (see the GTM setup notes in the hand-over).
//
// Event names (all lowercase, GA4 style):
//   generate_lead    – a contact form or audit request was sent successfully
//   calendly_click   – someone clicked a Calendly booking link
//   calendly_booking – someone finished booking a meeting in Calendly
//   email_click      – someone clicked a mailto: link
//   phone_click      – someone clicked a tel: link
//   whatsapp_click   – someone clicked a WhatsApp link

export function trackEvent(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

// Call ONLY after the server confirmed the form was sent.
// Never call it for failed or invalid submissions.
export function trackLead(formName) {
  trackEvent("generate_lead", {
    form_name: formName,
    page_path: window.location.pathname,
  });
}

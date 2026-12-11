declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/** Fires conversion events to GA4 and Meta Pixel when they are installed. */
export function trackLead(type: string) {
  try {
    window.gtag?.("event", "generate_lead", { enquiry_type: type });
    window.fbq?.("track", "Lead", { content_category: type });
  } catch {}
}

export function trackWhatsApp(source: string) {
  try {
    window.gtag?.("event", "whatsapp_click", { source });
    window.fbq?.("track", "Contact", { content_category: source });
  } catch {}
}

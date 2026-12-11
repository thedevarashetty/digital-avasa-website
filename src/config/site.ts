/**
 * ─────────────────────────────────────────────────────────────
 *  DIGITAL AVASA — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Every business detail the website shows lives here.
 *  Change a value, rebuild, and it updates everywhere.
 *
 *  Values marked  TODO(owner)  still need your confirmation.
 *  Anything left as null / "" is hidden on the site automatically,
 *  so the website never shows a broken link or a made-up detail.
 *
 *  Secrets and tracking IDs are NOT kept here — they go in
 *  environment variables (see .env.example).
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Digital Avasa",
  legalName: "Digital Avasa", // TODO(owner): registered business name, if different
  tagline: "Learn • Automate • Grow",
  philosophy:
    "We help businesses grow digitally, and we help people learn to grow businesses digitally.",
  endorsement: "A HireVista Careers company",
  parent: { name: "HireVista Careers", url: "" }, // TODO(owner): HireVista website URL, e.g. https://hirevistacareers.in
  city: "Hyderabad",
  region: "Telangana",
  country: "IN",
  serviceAreas: ["Telangana", "Andhra Pradesh"],

  /** Public site URL — used for canonical links, sitemap and social previews. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://digital-avasa-website.vercel.app").replace(/\/$/, ""), // TODO(owner): switch to your own domain (e.g. https://digitalavasa.com) once connected in Vercel

  contact: {
    email: "info@hirevistacareers.in", // TODO(owner): switch to a @digitalavasa address when ready
    /** WhatsApp number in international format, digits only (no +, spaces or dashes). */
    whatsapp: "919701630881", // TODO(owner): confirm this is the business WhatsApp number
    /** Shown on screen. */
    whatsappDisplay: "+91 97016 30881",
    phone: "", // optional separate calling number
    address: "", // TODO(owner): full address, only if you want it public
    hours: "", // e.g. "Mon–Sat, 10 am – 7 pm"
  },

  /** Leave a link empty to hide its icon. Never put a handle here that you don't own yet. */
  social: {
    instagram: "", // TODO(owner): e.g. https://instagram.com/digitalavasa
    youtube: "",
    linkedin: "",
    facebook: "",
    telegram: "", // public Telegram channel (the student group link is shared after enrollment)
  },
} as const;

export const studioConfig = {
  name: "Digital Avasa Studio",
  whatsappMessage: "Hi Digital Avasa Studio, I'd like to talk about growing my business.",
  /** Optional booking link (Calendly, Cal.com, Google Calendar booking page). */
  consultationUrl: "", // TODO(owner)
  budgetOptions: [
    "Under ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "Above ₹1,00,000",
    "Not sure yet",
  ],
} as const;

export const academyConfig = {
  name: "Digital Avasa Academy",
  whatsappMessage: "Hi Digital Avasa Academy, I'd like to know more about the Digital Marketing Programme.",
  advisorWhatsappMessage: "Hi, I'd like to talk to an advisor about the Digital Marketing Programme.",

  programme: {
    slug: "digital-marketing",
    name: "Practical Digital Marketing Programme",
    currency: "INR",
    /** "Starting from" fee in rupees — the lowest plan. Advisors confirm the final plan and fee. */
    price: 9999,
    /** Optional crossed-out regular fee. Leave null unless it is a real price you charge. */
    referencePrice: null as number | null,
    priceLabel: "Starting from",
    referencePriceLabel: "Regular fee",
    /** Shown on the site; leave null to show "Announced soon". */
    duration: null as string | null, // TODO(owner): e.g. "10 weeks"
    nextBatch: null as string | null, // TODO(owner): e.g. "Starts 12 January 2027"
    classTimings: null as string | null, // TODO(owner): e.g. "Mon, Wed, Fri · 8–9:30 pm"
    seats: null as number | null, // only if genuinely limited
    accessMonths: 24,
    language: "Telugu-led classes, English materials",
  },

  /**
   * Payment & enrollment links. When paymentUrl is set, a "Pay & enroll" button appears.
   * Use a Razorpay Payment Page / Payment Link URL (or your existing checkout).
   */
  paymentUrl: "", // TODO(owner): e.g. https://rzp.io/l/digital-avasa-dm
  enrollmentUrl: "", // optional external enrollment form; leave empty to use the built-in form
} as const;

/** Format rupees the Indian way: 14999 → ₹14,999 */
export function inr(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

export function whatsappLink(message: string) {
  const n = site.contact.whatsapp.replace(/\D/g, "");
  if (!n) return "";
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

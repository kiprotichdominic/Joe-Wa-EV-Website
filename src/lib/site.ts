// Company details shown across the site. Values marked TODO are placeholders
// until Joe Wa EV confirms them (PRD: open questions).
const isDev = process.env.NODE_ENV !== "production";

function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3001";
}

function appUrl(): string | null {
  return process.env.NEXT_PUBLIC_APP_URL || (isDev ? "http://localhost:3000" : null);
}

export const site = {
  name: "Joe Wa EV",
  description:
    "Lease an electric car for Uber and Bolt in Nairobi, or lease to own one, or fund one and get paid every Wednesday.",
  url: siteUrl(),
  // null in production until the dashboard app is live: app/login links are hidden, not broken.
  appUrl: appUrl(),
  // Calls and WhatsApp share one number.
  phone: "+254 798 169 881",
  phoneHref: "tel:+254798169881",
  whatsapp: "https://wa.me/254798169881",
  email: "hello@joewaev.co.ke",
  address: "Nairobi, Kenya",
  hours: "Mon to Sat, 8:00 to 18:00 EAT",
  // Current paybill (SPEC §1.6; Q1 may change it).
  paybill: "880100",
  accountPrefix: "697628#",
  // Lease to own uses its own paybill and a fixed account number.
  rentToOwnPaybill: "516600",
  rentToOwnAccount: "446846",
} as const;

// Company facts used by /privacy and /terms. null = not yet confirmed by Joe Wa EV
// (docs/launch-questions.md); the pages show "to be confirmed" and a draft banner until all are set.
export const legal: {
  name: string | null; // registered company name, e.g. "Joe Wa EV Limited"
  registeredAddress: string | null;
  odpcNumber: string | null; // ODPC data controller registration number
  customerRetentionYears: number | null; // how long customer contracts and payment records are kept
  pricesIncludeVat: boolean | null; // whether the daily rates and deposits shown include VAT
  updated: string; // shown as "Last updated" on both pages
} = {
  name: null,
  registeredAddress: null,
  odpcNumber: null,
  customerRetentionYears: null,
  pricesIncludeVat: null,
  updated: "1 December 2026",
};

export const legalComplete = Object.values(legal).every((v) => v !== null);

// Lease-to-own partner, shown on /lease-to-own.
export const partner = {
  name: "Rideence",
  // Symbol cropped from rideence-logo.png; the full logo's wordmark is unreadable at badge size.
  logo: "/partners/rideence-mark.png",
} as const;

export const whatsappLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

// `badge` shows a small Volt tag next to the link (e.g. "New" on the flagship offer).
export const nav: readonly { href: string; label: string; badge?: string }[] = [
  { href: "/lease-to-own", label: "Lease to own", badge: "New" },
  { href: "/lease-a-vehicle", label: "Lease a vehicle" },
  { href: "/invest", label: "Invest" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

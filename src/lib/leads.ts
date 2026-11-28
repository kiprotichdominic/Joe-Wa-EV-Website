// Client side of the lead forms. Field names match the dashboard API's
// DriverLeadSerializer / InvestorLeadSerializer exactly.

export const PRIVACY_VERSION = "2026-11-draft"; // keep in step with the dashboard's privacy notice

type Common = { name: string; phone: string; consent: boolean; website: string };

export type DriverLead = Common & {
  type: "driver";
  id_number: string;
  area: string;
  preferred_plan: string;
  licence_held: boolean;
  can_afford_deposit: boolean;
};

export type InvestorLead = Common & {
  type: "investor";
  email: string;
  vehicles_interested: number;
  preferred_contact_time: string;
};

// `fallback` = the API is missing or down, so the form should offer WhatsApp instead.
export type LeadResult =
  | { ok: true }
  | { ok: false; message: string; fields: Record<string, string[]>; fallback?: boolean };

const UNAVAILABLE = "We couldn't send your details just now. Send them to us on WhatsApp instead and we'll call you back.";

export async function sendLead(lead: DriverLead | InvestorLead): Promise<LeadResult> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, privacy_version: PRIVACY_VERSION }),
    });
    if (res.ok) return { ok: true };
    const data = await res.json().catch(() => null);
    const err = data?.error;
    if (res.status >= 500 || err?.code === "unavailable") {
      return { ok: false, message: err?.message ?? UNAVAILABLE, fields: {}, fallback: true };
    }
    if (res.status === 429) return { ok: false, message: "Too many tries. Please wait a minute and send again.", fields: {} };
    return {
      ok: false,
      message: err?.message ?? "Something went wrong. Please try again.",
      fields: err?.fields && typeof err.fields === "object" ? err.fields : {},
    };
  } catch {
    return { ok: false, message: "No connection. Check your data or Wi-Fi and try again.", fields: {} };
  }
}

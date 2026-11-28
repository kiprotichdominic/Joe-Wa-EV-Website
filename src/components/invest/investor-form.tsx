"use client";

import { CircleCheck } from "lucide-react";
import { useState } from "react";

import { Consent, Field, FormError, Honeypot, inputClass, toFieldErrors } from "@/components/form-parts";
import { buttonClass } from "@/components/ui";
import { sendLead } from "@/lib/leads";
import { track } from "@/lib/track";

const vehicleOptions = [
  { value: "1", label: "One (or part of one)" },
  { value: "2", label: "Two" },
  { value: "3", label: "Three" },
  { value: "5", label: "Four or more" },
];
const times = ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Saturdays"];

export function InvestorForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", vehicles: "", time: "" });
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((prev) => ({ ...prev, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!f.name.trim()) errs.name = "Enter your name.";
    if (!f.phone.trim()) errs.phone = "Enter your phone number.";
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) errs.email = "Enter a valid email address.";
    if (!f.vehicles) errs.vehicles_interested = "Choose how many vehicles.";
    if (!f.time) errs.preferred_contact_time = "Choose a time for our call.";
    if (!consent) errs.consent = "Please agree so we can contact you.";
    setFields(errs);
    setMessage("");
    if (Object.keys(errs).length) return;

    setBusy(true);
    const result = await sendLead({
      type: "investor",
      name: f.name.trim(),
      phone: f.phone.trim(),
      email: f.email.trim(),
      vehicles_interested: Number(f.vehicles),
      preferred_contact_time: f.time,
      consent,
      website,
    });
    setBusy(false);
    if (result.ok) {
      track("investor_form_submit");
      setDone(true);
      return;
    }
    setMessage(result.message);
    setFallback(!!result.fallback);
    setFields(toFieldErrors(result.fields));
  }

  if (done) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-[28px] border border-line bg-white p-10 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-volt">
          <CircleCheck className="size-10 text-night" aria-hidden />
        </span>
        <h3 className="display text-4xl">Asante, {f.name.split(" ")[0]}!</h3>
        <p className="max-w-md text-[17px] leading-relaxed text-ink-soft">
          Our team will call you on {f.phone} ({f.time.toLowerCase()}) to talk through current vehicles and terms.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative flex flex-col gap-5 rounded-[28px] border border-line bg-white p-6 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={fields.name}>
          <input className={inputClass} value={f.name} onChange={set("name")} placeholder="e.g. Jane Wanjiku" autoComplete="name" aria-invalid={!!fields.name} />
        </Field>
        <Field label="Phone" error={fields.phone}>
          <input className={inputClass} value={f.phone} onChange={set("phone")} placeholder="0712 345 678" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!fields.phone} />
        </Field>
        <Field label="Email" error={fields.email}>
          <input className={inputClass} value={f.email} onChange={set("email")} placeholder="you@example.com" type="email" autoComplete="email" aria-invalid={!!fields.email} />
        </Field>
        <Field label="Vehicles you're interested in" error={fields.vehicles_interested}>
          <select className={`${inputClass} invalid:text-muted`} value={f.vehicles} onChange={set("vehicles")} required aria-invalid={!!fields.vehicles_interested}>
            <option value="" disabled>Choose…</option>
            {vehicleOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field label="Best time to call" error={fields.preferred_contact_time}>
          <select className={`${inputClass} invalid:text-muted`} value={f.time} onChange={set("time")} required aria-invalid={!!fields.preferred_contact_time}>
            <option value="" disabled>Choose a time…</option>
            {times.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <Honeypot value={website} onChange={setWebsite} />
      <Consent checked={consent} onChange={setConsent} error={fields.consent} />
      <FormError
        message={message}
        whatsappText={
          fallback
            ? `Hi Joe Wa EV, I'd like to talk about investing.\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nVehicles: ${vehicleOptions.find((o) => o.value === f.vehicles)?.label ?? f.vehicles}\nBest time to call: ${f.time}`
            : undefined
        }
      />
      <button type="submit" disabled={busy} className={buttonClass("primary", "lg", "disabled:opacity-60")}>
        {busy ? "Sending…" : "Register interest"}
      </button>
      <p className="text-[13px] leading-normal text-muted">
        This page is not an offer. Amounts, terms and risks are set out in the signed investor agreement.
      </p>
    </form>
  );
}

"use client";

import { CircleCheck } from "lucide-react";
import { useRef, useState } from "react";

import { Choice, ChoiceGroup, Consent, Field, FormError, Honeypot, inputClass, toFieldErrors } from "@/components/form-parts";
import { buttonClass } from "@/components/ui";
import { kes, plans } from "@/lib/content";
import { sendLead } from "@/lib/leads";
import { whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

import { usePlan } from "./plan-context";

export function DriverForm() {
  const { plan, choose } = usePlan();
  const [f, setF] = useState({ name: "", phone: "", id_number: "", area: "", licence: "yes", deposit: "yes" });
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const started = useRef(false);

  const set = (k: keyof typeof f) => (v: string) => {
    if (!started.current) {
      started.current = true;
      track("driver_form_start");
    }
    setF((prev) => ({ ...prev, [k]: v }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!f.name.trim()) errs.name = "Enter your name.";
    if (!f.phone.trim()) errs.phone = "Enter your phone number.";
    if (!f.id_number.trim()) errs.id_number = "Enter your ID number.";
    if (!f.area.trim()) errs.area = "Tell us where you drive.";
    if (!consent) errs.consent = "Please agree so we can contact you.";
    setFields(errs);
    setMessage("");
    if (Object.keys(errs).length) return;

    setBusy(true);
    const result = await sendLead({
      type: "driver",
      name: f.name.trim(),
      phone: f.phone.trim(),
      id_number: f.id_number.trim(),
      area: f.area.trim(),
      preferred_plan: plan.id,
      licence_held: f.licence === "yes",
      can_afford_deposit: f.deposit === "yes",
      consent,
      website,
    });
    setBusy(false);
    if (result.ok) {
      track("driver_form_submit", { plan: plan.id });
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
          We&apos;ll call you on {f.phone} within one working day about the {plan.name} plan. Keep your ID and licence handy.
        </p>
        <a href={whatsappLink("Hi Joe Wa EV, I just applied to drive.")} className="font-semibold text-forest underline" target="_blank" rel="noopener noreferrer">
          Questions now? WhatsApp us
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative flex flex-col gap-5 rounded-[28px] border border-line bg-white p-6 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={fields.name}>
          <input className={inputClass} value={f.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" placeholder="As on your ID" aria-invalid={!!fields.name} />
        </Field>
        <Field label="Phone (M-Pesa)" error={fields.phone} hint="The number you pay with">
          <input className={inputClass} value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="0712 345 678" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!fields.phone} />
        </Field>
        <Field label="National ID number" error={fields.id_number}>
          <input className={inputClass} value={f.id_number} onChange={(e) => set("id_number")(e.target.value)} placeholder="e.g. 12345678" inputMode="numeric" aria-invalid={!!fields.id_number} />
        </Field>
        <Field label="Area you drive in" error={fields.area}>
          <input className={inputClass} value={f.area} onChange={(e) => set("area")(e.target.value)} placeholder="e.g. Kasarani" aria-invalid={!!fields.area} />
        </Field>
      </div>

      <ChoiceGroup legend="Preferred plan">
        {plans.map((p) => (
          <Choice key={p.id} name="plan" value={p.id} checked={plan.id === p.id} onChange={() => choose(p.id, "form")}>
            {p.name} · {kes(p.rate)}/day
          </Choice>
        ))}
      </ChoiceGroup>

      <div className="grid gap-4 sm:grid-cols-2">
        <ChoiceGroup legend="Do you hold a driving licence?">
          <Choice name="licence" value="yes" checked={f.licence === "yes"} onChange={set("licence")}>Yes</Choice>
          <Choice name="licence" value="no" checked={f.licence === "no"} onChange={set("licence")}>No</Choice>
        </ChoiceGroup>
        <ChoiceGroup legend="Can you pay the deposit now?">
          <Choice name="deposit" value="yes" checked={f.deposit === "yes"} onChange={set("deposit")}>Yes</Choice>
          <Choice name="deposit" value="no" checked={f.deposit === "no"} onChange={set("deposit")}>Not yet</Choice>
        </ChoiceGroup>
      </div>

      <Honeypot value={website} onChange={setWebsite} />
      <Consent checked={consent} onChange={setConsent} error={fields.consent} />
      <FormError
        message={message}
        whatsappText={
          fallback
            ? `Hi Joe Wa EV, I'd like to drive.\nName: ${f.name}\nPhone: ${f.phone}\nID: ${f.id_number}\nArea: ${f.area}\nPlan: ${plan.name}\nLicence: ${f.licence === "yes" ? "Yes" : "No"}\nDeposit ready: ${f.deposit === "yes" ? "Yes" : "Not yet"}`
            : undefined
        }
      />
      <button type="submit" disabled={busy} className={buttonClass("primary", "lg", "disabled:opacity-60")}>
        {busy ? "Sending…" : "Send application"}
      </button>
    </form>
  );
}

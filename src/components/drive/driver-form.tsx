"use client";

import { CircleCheck } from "lucide-react";
import { useRef, useState } from "react";

import { Choice, ChoiceGroup, Consent, Field, FormError, Honeypot, inputClass, toFieldErrors } from "@/components/form-parts";
import { useLanguage } from "@/components/language";
import { buttonClass } from "@/components/ui";
import { kes, plans as allPlans, type Plan } from "@/lib/content";
import { sendLead } from "@/lib/leads";
import { whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

import { driverFormCopy, type DriverFormCopy } from "./driver-form-copy";
import { usePlan } from "./plan-context";

// `source` tags campaign traffic (e.g. a QR flyer). The leads API doesn't store it,
// so it goes to analytics and into any WhatsApp hand-off where staff can see it.
// The leads API requires id_number; when the form doesn't ask for it, staff see this instead.
const ID_NOT_ASKED = "Not asked";

export function DriverForm({
  copy,
  source,
  plans = allPlans,
  askIdNumber = true,
}: {
  copy?: DriverFormCopy;
  source?: string;
  plans?: Plan[];
  askIdNumber?: boolean;
}) {
  const { lang } = useLanguage();
  const t = copy ?? driverFormCopy[lang];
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
  const sourceProps: Record<string, string> = source ? { source } : {};
  const sourceLine = source ? `\nSource: ${source}` : "";

  const set = (k: keyof typeof f) => (v: string) => {
    if (!started.current) {
      started.current = true;
      track("driver_form_start", sourceProps);
    }
    setF((prev) => ({ ...prev, [k]: v }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!f.name.trim()) errs.name = t.errName;
    if (!f.phone.trim()) errs.phone = t.errPhone;
    if (askIdNumber && !f.id_number.trim()) errs.id_number = t.errId;
    if (!f.area.trim()) errs.area = t.errArea;
    if (!consent) errs.consent = t.errConsent;
    setFields(errs);
    setMessage("");
    setFallback(false);
    if (Object.keys(errs).length) return;

    setBusy(true);
    const result = await sendLead({
      type: "driver",
      name: f.name.trim(),
      phone: f.phone.trim(),
      id_number: askIdNumber ? f.id_number.trim() : ID_NOT_ASKED,
      area: f.area.trim(),
      preferred_plan: plan.id,
      licence_held: f.licence === "yes",
      can_afford_deposit: f.deposit === "yes",
      consent,
      website,
    });
    setBusy(false);
    if (result.ok) {
      track("driver_form_submit", { plan: plan.id, ...sourceProps });
      setDone(true);
      return;
    }
    setMessage(result.fallback ? t.unavailable : result.message);
    setFallback(!!result.fallback);
    setFields(toFieldErrors(result.fields));
  }

  if (done) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-[28px] border border-line bg-white p-10 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-volt">
          <CircleCheck className="size-10 text-night" aria-hidden />
        </span>
        <h3 className="display text-4xl">{t.thanks(f.name.split(" ")[0])}</h3>
        <p className="max-w-md text-[17px] leading-relaxed text-ink-soft">{t.doneBody(f.phone, plan.name)}</p>
        <a
          href={whatsappLink(`Hi Joe Wa EV, I just applied to drive.${sourceLine}`)}
          className="font-semibold text-forest underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.doneWhatsapp}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative flex flex-col gap-5 rounded-[28px] border border-line bg-white p-6 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.name} error={fields.name}>
          <input className={inputClass} value={f.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" placeholder={t.namePlaceholder} aria-invalid={!!fields.name} />
        </Field>
        <Field label={t.phone} error={fields.phone} hint={t.phoneHint}>
          <input className={inputClass} value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="0712 345 678" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!fields.phone} />
        </Field>
        {askIdNumber && (
          <Field label={t.idNumber} error={fields.id_number}>
            <input className={inputClass} value={f.id_number} onChange={(e) => set("id_number")(e.target.value)} placeholder={t.idPlaceholder} inputMode="numeric" aria-invalid={!!fields.id_number} />
          </Field>
        )}
        {/* Without the ID field the area input would sit alone in one column. */}
        <Field label={t.area} error={fields.area} className={askIdNumber ? "" : "sm:col-span-2"}>
          <input className={inputClass} value={f.area} onChange={(e) => set("area")(e.target.value)} placeholder={t.areaPlaceholder} aria-invalid={!!fields.area} />
        </Field>
      </div>

      <ChoiceGroup legend={t.plan}>
        {plans.map((p) => (
          <Choice key={p.id} name="plan" value={p.id} checked={plan.id === p.id} onChange={() => choose(p.id, "form")}>
            {p.name} · {kes(p.rate)}{t.perDay}
          </Choice>
        ))}
      </ChoiceGroup>

      <div className="grid gap-4 sm:grid-cols-2">
        <ChoiceGroup legend={t.licence}>
          <Choice name="licence" value="yes" checked={f.licence === "yes"} onChange={set("licence")}>{t.yes}</Choice>
          <Choice name="licence" value="no" checked={f.licence === "no"} onChange={set("licence")}>{t.no}</Choice>
        </ChoiceGroup>
        <ChoiceGroup legend={t.deposit}>
          <Choice name="deposit" value="yes" checked={f.deposit === "yes"} onChange={set("deposit")}>{t.yes}</Choice>
          <Choice name="deposit" value="no" checked={f.deposit === "no"} onChange={set("deposit")}>{t.notYet}</Choice>
        </ChoiceGroup>
      </div>

      <Honeypot value={website} onChange={setWebsite} />
      <Consent checked={consent} onChange={setConsent} error={fields.consent} text={t.consent} linkText={t.privacyLink} />
      <FormError
        message={message}
        buttonLabel={t.sendOnWhatsapp}
        whatsappText={
          fallback
            ? `Hi Joe Wa EV, I'd like to drive.\nName: ${f.name}\nPhone: ${f.phone}${askIdNumber ? `\nID: ${f.id_number}` : ""}\nArea: ${f.area}\nPlan: ${plan.name}\nLicence: ${f.licence === "yes" ? "Yes" : "No"}\nDeposit ready: ${f.deposit === "yes" ? "Yes" : "Not yet"}${sourceLine}`
            : undefined
        }
      />
      <button type="submit" disabled={busy} className={buttonClass("primary", "lg", "disabled:opacity-60")}>
        {busy ? t.sending : t.submit}
      </button>
    </form>
  );
}

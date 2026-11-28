"use client";

import Image from "next/image";
import { Check, IdCard, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";

import { DriverForm } from "@/components/drive/driver-form";
import { driverFormCopy, type Lang } from "@/components/drive/driver-form-copy";
import { PlanProvider, usePlan } from "@/components/drive/plan-context";
import { FaqList } from "@/components/faq-list";
import { StepGrid } from "@/components/sections";
import { Container, Eyebrow, SectionTitle, buttonClass } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { BILLABLE_DAYS_PER_WEEK, kes } from "@/lib/content";
import { ownership, rentToOwnCopy, rtoPlans } from "@/lib/rent-to-own";
import { partner, whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

const LANG_KEY = "jwe-lang";
const infoIcons = [IdCard, Smartphone, ShieldCheck];

// QR codes carry ?src=<flyer-or-location>; keep it short and safe to show staff.
const cleanSource = (raw: string | null) =>
  raw?.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || undefined;

export function RentToOwnPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [source, setSource] = useState<string>();

  // Read ?lang= and ?src= after mount so the page itself stays static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch {}
    const initial = fromUrl === "sw" || fromUrl === "en" ? fromUrl : saved === "sw" ? "sw" : "en";
    const src = cleanSource(params.get("src"));
    setLang(initial);
    setSource(src);
    track("rto_view", { lang: initial, ...(src && { source: src }) });
  }, []);

  const switchLang = (next: Lang) => {
    setLang(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
    track("rto_language", { lang: next });
  };

  const t = rentToOwnCopy[lang];
  const waText = `${t.whatsappText}${source ? `\nSource: ${source}` : ""}`;

  return (
    <PlanProvider>
      <div lang={lang === "sw" ? "sw" : "en-KE"}>
        {/* Hero: the whole offer above the fold on a phone, with the form one tap away. */}
        <section className="bg-night text-white">
          <Container className="flex flex-col gap-8 pt-6 pb-14 sm:pt-10 lg:flex-row lg:items-center lg:gap-14 lg:pb-20">
            <div className="flex flex-1 flex-col items-start gap-5">
              <div className="flex w-full items-center justify-between gap-3">
                <Eyebrow onDark>{t.eyebrow}</Eyebrow>
                <LangToggle lang={lang} onChange={switchLang} />
              </div>
              <h1 className="display text-[46px] leading-[0.95] sm:text-[76px]">
                {t.title[0]} <span className="text-volt">{t.title[1]}</span>
              </h1>
              <p className="text-base font-semibold text-on-night sm:text-lg">{t.tagline}</p>
              <dl className="grid w-full max-w-[640px] grid-cols-2 gap-2.5 sm:grid-cols-3">
                {t.facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1.5 rounded-2xl bg-white/[0.06] p-5 last:odd:col-span-2 sm:last:odd:col-span-1">
                    <dt className="text-[13px] text-on-night">{fact.label}</dt>
                    <dd className="display tabular whitespace-nowrap text-[26px] leading-none text-white sm:text-[30px]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a href="#apply" onClick={() => track("rto_cta", { place: "hero" })} className={buttonClass("primary", "lg")}>
                  {t.apply}
                </a>
                <a
                  href={whatsappLink(waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { page: "/rent-to-own", ...(source && { source }) })}
                  className={buttonClass("outline-light", "lg")}
                >
                  <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden /> {t.whatsapp}
                </a>
              </div>
              <PartnerBadge label={t.partner} />
            </div>
            <VideoCard
              preview="/cars-preview.mp4"
              full="/joe_wa_ev_video_2.mp4"
              poster="/cars-poster.jpg"
              label="A walk around a Joe Wa EV car"
              name="rto_cars_tour"
              className="mx-auto hidden w-full max-w-[300px] shrink-0 sm:block"
            />
          </Container>
        </section>

        {/* Ownership */}
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-8 rounded-[32px] border border-line bg-white p-7 sm:p-12 lg:flex-row lg:items-center lg:gap-14">
            <div className="flex flex-1 flex-col gap-4">
              <SectionTitle eyebrow={t.ownEyebrow} title={t.ownTitle} />
              <p className="text-lg leading-relaxed text-ink-soft">{t.ownBody(ownership.termMonths)}</p>
            </div>
            <ul className="flex flex-1 flex-col gap-3">
              {[...t.ownPoints, ...ownership.terms[lang]].map((point) => (
                <li key={point} className="flex items-start gap-3 rounded-2xl bg-tint px-4 py-3.5 text-[16px]">
                  <Check className="mt-0.5 size-5 shrink-0 text-forest" strokeWidth={2.25} aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Container>

        {/* Plans */}
        <section id="plans" aria-labelledby="rto-plans" className="pb-16 lg:pb-24">
          <Container className="flex flex-col gap-8">
            <SectionTitle eyebrow={t.plansEyebrow} title={<span id="rto-plans">{t.plansTitle}</span>} />
            <PlanPicker t={t} />
            <p className="text-sm text-muted">{t.plansNote}</p>
          </Container>
        </section>

        {/* Steps */}
        <section className="border-y border-line bg-white">
          <Container className="flex flex-col gap-10 py-16 lg:py-24">
            <SectionTitle eyebrow={t.stepsEyebrow} title={t.stepsTitle} />
            <StepGrid steps={t.steps} />
          </Container>
        </section>

        {/* Requirements, payments, arrears */}
        <Container className="grid gap-5 py-16 md:grid-cols-3 lg:py-24">
          {t.info.map(({ title, items }, i) => {
            const Icon = infoIcons[i];
            return (
              <div key={title} className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-8">
                <Icon className="size-8 text-forest" strokeWidth={1.75} aria-hidden />
                <h2 className="display text-[30px] leading-none">{title}</h2>
                <ul className="flex flex-col gap-3 text-ink-soft">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            );
          })}
        </Container>

        {/* Application */}
        <section id="apply" aria-labelledby="rto-apply" className="scroll-mt-20 bg-tint/60">
          <Container className="flex flex-wrap gap-10 py-16 lg:gap-14 lg:py-24">
            <div className="flex flex-[1_1_300px] flex-col items-start gap-4">
              <Eyebrow>{t.formEyebrow}</Eyebrow>
              <h2 id="rto-apply" className="display text-[34px] leading-[1.02] sm:text-5xl">{t.formTitle}</h2>
              <p className="text-lg leading-relaxed text-ink-soft">{t.formBody}</p>
              <a
                href={whatsappLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline"
              >
                <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden /> {t.whatsapp}
              </a>
            </div>
            <div className="min-w-0 flex-[1.3_1_520px]">
              <DriverForm copy={driverFormCopy[lang]} source={source ? `rto-${source}` : "rto"} plans={rtoPlans} askIdNumber={false} />
            </div>
          </Container>
        </section>

        <Container className="flex flex-wrap gap-14 py-16 pb-28 lg:py-24">
          <div className="flex-[1_1_300px]">
            <SectionTitle title={t.faqTitle} />
          </div>
          <div className="flex-[2_1_520px]">
            <FaqList faqs={t.faqs} />
          </div>
        </Container>

        {/* Phone only: keeps the main action in thumb reach. */}
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 px-4 pt-3 pb-5 backdrop-blur lg:hidden">
          <a href="#apply" onClick={() => track("rto_cta", { place: "sticky" })} className={buttonClass("primary", "md", "w-full")}>
            {t.apply}
          </a>
        </div>
      </div>
    </PlanProvider>
  );
}

// White chip so the green logo keeps its contrast on the dark hero.
function PartnerBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-6 pl-1.5 text-night">
      <Image src={partner.logo} alt="" width={56} height={56} className="size-12 sm:size-14" />
      <span className="flex flex-col leading-tight">
        <span className="text-[13px] text-muted">{label}</span>
        <span className="text-lg font-bold sm:text-xl">{partner.name}</span>
      </span>
    </div>
  );
}

function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div role="group" aria-label="Language / Lugha" className="flex shrink-0 rounded-full bg-white/10 p-1">
      {(["en", "sw"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => onChange(l)}
          className={`min-h-9 rounded-full px-3.5 text-sm font-semibold transition-colors ${lang === l ? "bg-volt text-night" : "text-white/80 hover:text-white"}`}
        >
          {l === "en" ? "EN" : "SW"}
          <span className="sr-only">{l === "en" ? " English" : " Kiswahili"}</span>
        </button>
      ))}
    </div>
  );
}

// Compact plan picker: choosing a plan pre-fills the form below and scrolls to it.
function PlanPicker({ t }: { t: (typeof rentToOwnCopy)["en"] }) {
  const { plan: selected, choose } = usePlan();
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
      {rtoPlans.map((p) => {
        const isSelected = p.id === selected.id;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              choose(p.id, "rto_plan");
              const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              document.getElementById("apply")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
            }}
            className={`flex flex-col gap-5 rounded-[24px] bg-white p-6 text-left transition-shadow ${isSelected ? "border-2 border-forest shadow-[0_0_0_6px_rgba(46,125,10,0.10)]" : "border border-line hover:border-ink/40"}`}
          >
            <span className="flex min-h-[30px] items-center justify-between gap-3">
              <span className="flex flex-col gap-0.5">
                <span className="text-lg font-semibold">{p.name}</span>
                {p.rangeKm && <span className="text-sm text-muted">{t.range(p.rangeKm)}</span>}
              </span>
              {p.current && <span className="rounded-full bg-volt px-3 py-1.5 text-[13px] font-semibold text-night">{t.currentOffer}</span>}
            </span>
            <span className="flex items-baseline gap-2">
              <span className="display tabular text-[48px] leading-none">{kes(p.rate)}</span>
              <span className="text-muted">{t.perDay}</span>
            </span>
            <span className="flex flex-col gap-2.5 border-t border-line pt-4 text-[15px]">
              <Row label={t.deposit} value={`KES ${kes(p.deposit)}`} />
              <Row label={t.charger} value={t.chargerType[p.charger]} />
              <Row label={t.perWeek} value={`KES ${kes(p.rate * BILLABLE_DAYS_PER_WEEK)}`} />
            </span>
            <span
              className={`mt-auto flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold ${isSelected ? "bg-forest text-white" : "border-[1.5px] border-ink"}`}
            >
              {isSelected && <Check className="size-4" strokeWidth={2.5} aria-hidden />}
              {isSelected ? t.chosen : t.choose}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className="tabular font-semibold">{value}</span>
    </span>
  );
}

"use client";

import Image from "next/image";
import { ArrowRight, Check, IdCard, ShieldCheck, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";

import { DriverForm } from "@/components/drive/driver-form";
import { driverFormCopy, type Lang } from "@/components/drive/driver-form-copy";
import { PlanProvider, usePlan } from "@/components/drive/plan-context";
import { FaqList } from "@/components/faq-list";
import { PlanCard } from "@/components/plan-card";
import { HeroVisual, StepGrid, type HeroVideo } from "@/components/sections";
import { Container, Eyebrow, SectionTitle, buttonClass } from "@/components/ui";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { BILLABLE_DAYS_PER_WEEK, kes } from "@/lib/content";
import { ownership, rentToOwnCopy, rtoPlans } from "@/lib/rent-to-own";
import { partner, whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

const heroVideos: [HeroVideo, HeroVideo] = [
  { preview: "/cars-preview.mp4", full: "/joe_wa_ev_video_2.mp4", poster: "/cars-poster.jpg", label: "A walk around a Joe Wa EV car", name: "rto_cars_tour" },
  { preview: "/fleet-preview.mp4", full: "/joe_wa_ev_video_3.mp4", poster: "/fleet-poster.jpg", label: "A walk along the Joe Wa EV fleet", name: "rto_fleet" },
];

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
        {/* Hero: same layout as the homepage hero, with the language toggle and partner badge. */}
        <Container className="flex flex-wrap items-center gap-14 pt-12 pb-16 sm:pt-[72px] sm:pb-[88px]">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink-soft">
                <span className="size-2 rounded-full bg-forest" />
                {t.eyebrow}
              </span>
              <LangToggle lang={lang} onChange={switchLang} />
            </div>
            <h1 className="display text-[44px] leading-[0.95] sm:text-[72px] lg:text-[56px] xl:text-[72px]">
              <span className="block">{t.title[0]}</span>
              <span className="block">
                <span className="highlight">{t.title[1]}</span>
              </span>
            </h1>
            <p className="max-w-[520px] text-lg leading-relaxed text-ink-soft sm:text-xl">{t.tagline}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#apply" onClick={() => track("rto_cta", { place: "hero" })} className={buttonClass("primary", "lg")}>
                {t.apply} <ArrowRight className="size-[18px]" aria-hidden />
              </a>
              <a
                href={whatsappLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { page: "/rent-to-own", ...(source && { source }) })}
                className={buttonClass("outline", "lg")}
              >
                <WhatsAppIcon className="size-5" strokeWidth={1.75} aria-hidden /> {t.whatsapp}
              </a>
            </div>
            <dl className="grid w-full max-w-[640px] grid-cols-2 gap-2.5 sm:grid-cols-3">
              {t.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-white p-5 last:odd:col-span-2 sm:last:odd:col-span-1">
                  <dt className="text-[13px] text-muted">{fact.label}</dt>
                  <dd className="display tabular whitespace-nowrap text-[26px] leading-none text-ink sm:text-[30px]">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <PartnerBadge label={t.partner} />
          </div>
          <div className="min-w-0 flex-[1_1_480px]">
            <HeroVisual videos={heroVideos} />
          </div>
        </Container>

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
                <WhatsAppIcon className="size-5" strokeWidth={1.75} aria-hidden /> {t.whatsapp}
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
    <div className="inline-flex items-center gap-3 self-start rounded-full border border-line bg-white py-1.5 pr-6 pl-1.5 text-night">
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
    <div role="group" aria-label="Language / Lugha" className="flex shrink-0 rounded-full border border-line bg-white p-1">
      {(["en", "sw"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => onChange(l)}
          className={`min-h-9 rounded-full px-3.5 text-sm font-semibold transition-colors ${lang === l ? "bg-volt text-night" : "text-ink-soft hover:text-ink"}`}
        >
          {l === "en" ? "EN" : "SW"}
          <span className="sr-only">{l === "en" ? " English" : " Kiswahili"}</span>
        </button>
      ))}
    </div>
  );
}

// Plan picker: choosing a plan pre-fills the form below and scrolls to it.
function PlanPicker({ t }: { t: (typeof rentToOwnCopy)["en"] }) {
  const { plan: selected, choose } = usePlan();
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {rtoPlans.map((p) => {
        const isSelected = p.id === selected.id;
        return (
          <PlanCard
            key={p.id}
            plan={p}
            selected={isSelected}
            subtitle={t.chargeType[p.charger]}
            rangeCaption={t.rangeCaption}
            badge={p.current ? t.currentOffer : undefined}
            price={{ amount: p.rate, unit: t.perDay }}
            rows={[
              { label: t.deposit, value: `KES ${kes(p.deposit)}` },
              { label: t.perWeek, value: `KES ${kes(p.rate * BILLABLE_DAYS_PER_WEEK)}` },
            ]}
            action={
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  choose(p.id, "rto_plan");
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  document.getElementById("apply")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
                }}
                className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full font-semibold transition-colors ${isSelected ? "bg-forest text-white hover:bg-forest-hover" : "border-[1.5px] border-ink hover:bg-ink hover:text-white"}`}
              >
                {isSelected && <Check className="size-4" strokeWidth={2.5} aria-hidden />}
                {isSelected ? t.chosen : t.choose}
                <span className="sr-only">: {p.model}</span>
              </button>
            }
          />
        );
      })}
    </div>
  );
}

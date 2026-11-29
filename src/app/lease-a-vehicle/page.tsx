import { ArrowRight, IdCard, ShieldCheck, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CostCalculator } from "@/components/drive/cost-calculator";
import { DriverForm } from "@/components/drive/driver-form";
import { PlanCards } from "@/components/drive/plan-cards";
import { PlanProvider } from "@/components/drive/plan-context";
import { FaqList } from "@/components/faq-list";
import { HeroVisual, type HeroVideo } from "@/components/sections";
import { Container, Eyebrow, SectionTitle, buttonClass } from "@/components/ui";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { driverFaqs, kes, plans } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lease a vehicle for Uber and Bolt",
  description: "Lease an electric car in Nairobi from KES 2,900 a day. Sundays free, pay by M-Pesa, no late penalties.",
  alternates: { canonical: "/lease-a-vehicle" },
};

const info = [
  {
    icon: IdCard,
    title: "What you need",
    items: ["Valid Kenyan driving licence", "National ID", "A ride-hailing account", "The deposit for your plan"],
  },
  {
    icon: Smartphone,
    title: "How paying works",
    items: [
      `Pay by M-Pesa to paybill ${site.paybill}`,
      `Account ${site.accountPrefix} followed by your car registration`,
      "Each payment clears your oldest day first",
      "SMS receipt with your paid-up-to date",
    ],
  },
  {
    icon: ShieldCheck,
    title: "If you fall behind",
    items: ["No late penalties", "An SMS reminder after one day", "A call from our team after two days", "We agree a way forward together"],
  },
];

const minRate = Math.min(...plans.map((p) => p.rate));
const minDeposit = Math.min(...plans.map((p) => p.deposit));

const facts = [
  { value: `KES ${kes(minRate)}`, label: "Daily rate from" },
  { value: `KES ${kes(minDeposit)}`, label: "Deposit from" },
  { value: "Free", label: "On Sundays" },
];

const heroVideos: [HeroVideo, HeroVideo] = [
  { preview: "/lease-preview.mp4", full: "/joe_wa_ev_video_4.mp4", poster: "/lease-poster.jpg", label: "A Joe Wa EV presenter beside one of our cars", name: "lease_tour" },
  { preview: "/fleet-preview.mp4", full: "/joe_wa_ev_video_3.mp4", poster: "/fleet-poster.jpg", label: "A walk along the Joe Wa EV fleet", name: "hero-fleet" },
];

const WA_TEXT = "Hi Joe Wa EV, I'd like to drive one of your EVs.";

export default function DrivePage() {
  return (
    <PlanProvider>
      {/* Hero: same layout as the homepage hero, with this page's prices above the fold. */}
      <Container className="flex flex-wrap items-center gap-14 pt-12 pb-16 sm:pt-[72px] sm:pb-[88px]">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink-soft">
            <span className="size-2 rounded-full bg-forest" />
            Lease a vehicle · Nairobi
          </span>
          <h1 className="display text-[44px] leading-[0.95] sm:text-[72px] lg:text-[56px] xl:text-[72px]">
            <span className="block">Lease a vehicle.</span>
            <span className="block">
              Pay <span className="highlight">by the day.</span>
            </span>
          </h1>
          <p className="max-w-[520px] text-lg leading-relaxed text-ink-soft sm:text-xl">
            Pick a plan, pay a deposit, get the keys. Then pay daily by M-Pesa, Monday to Saturday.
          </p>
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <Link href="#apply" className={buttonClass("primary", "lg")}>
              Apply to drive <ArrowRight className="size-[18px]" aria-hidden />
            </Link>
            <a href={whatsappLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "lg")}>
              <WhatsAppIcon className="size-5" strokeWidth={1.75} aria-hidden /> WhatsApp us
            </a>
          </div>
          <dl className="grid w-full max-w-[640px] grid-cols-2 gap-2.5 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-white p-5 last:odd:col-span-2 sm:last:odd:col-span-1">
                <dt className="text-[13px] text-muted">{fact.label}</dt>
                <dd className="display tabular whitespace-nowrap text-[26px] leading-none text-ink sm:text-[30px]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <HeroVisual videos={heroVideos} />
        </div>
      </Container>

      <section id="plans" aria-labelledby="plans-title" className="pt-16 lg:pt-24">
        <Container className="flex flex-col gap-8">
          <SectionTitle eyebrow="Plans" title={<span id="plans-title">Choose your car.</span>} />
          <PlanCards />
          <p className="text-sm text-muted">
            Rates and deposits are confirmed in your signed contract. Part of the deposit is refundable, as set in your contract.
          </p>
        </Container>
      </section>

      <Container className="pt-16 pb-20 lg:pb-28">
        <div className="flex flex-wrap items-center gap-14 rounded-[32px] bg-night p-7 text-white sm:p-14">
          <div className="flex flex-[1_1_340px] flex-col gap-4">
            <SectionTitle onDark eyebrow="What it costs you" title="You only pay for working days." />
            <p className="text-[17px] leading-relaxed text-on-night">
              Sundays and public holidays are never billed. Pay a day at a time, or a week ahead. Extra payments become credit.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <CostCalculator />
          </div>
        </div>
      </Container>

      <Container className="grid gap-5 pb-20 md:grid-cols-3 lg:pb-28">
        {info.map(({ icon: Icon, title, items }) => (
          <div key={title} className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-8">
            <Icon className="size-8 text-forest" strokeWidth={1.75} aria-hidden />
            <h2 className="display text-[30px] leading-none">{title}</h2>
            <ul className="flex flex-col gap-3 text-ink-soft">
              {items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </Container>

      <section id="apply" aria-labelledby="apply-title">
        <Container className="flex flex-wrap gap-14 py-20 lg:py-28">
          <div className="flex flex-[1_1_320px] flex-col items-start gap-4">
            <Eyebrow>Apply</Eyebrow>
            <h2 id="apply-title" className="display text-[34px] leading-[1.02] sm:text-5xl">Two minutes. Then we call you.</h2>
            <p className="text-lg leading-relaxed text-ink-soft">
              We call back within one working day to talk through plans, the deposit and your start date.
            </p>
            <a
              href={whatsappLink(WA_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline"
            >
              <WhatsAppIcon className="size-5" strokeWidth={1.75} aria-hidden /> Prefer WhatsApp? Message us
            </a>
          </div>
          <div className="min-w-0 flex-[1.3_1_520px]">
            <DriverForm askIdNumber={false} />
          </div>
        </Container>
      </section>

      <Container className="flex flex-wrap gap-14 pb-20 lg:pb-28">
        <div className="flex-[1_1_300px]">
          <SectionTitle title="Driver questions." />
        </div>
        <div className="flex-[2_1_520px]">
          <FaqList faqs={driverFaqs} schema />
        </div>
      </Container>

      {/* Phone only: keeps the main action in thumb reach. */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 px-4 pt-3 pb-5 backdrop-blur lg:hidden">
        <Link href="#apply" className={buttonClass("primary", "md", "w-full")}>
          Apply to drive
        </Link>
      </div>
    </PlanProvider>
  );
}

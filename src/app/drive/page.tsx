import { IdCard, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CostCalculator } from "@/components/drive/cost-calculator";
import { DriverForm } from "@/components/drive/driver-form";
import { PlanCards } from "@/components/drive/plan-cards";
import { PlanProvider } from "@/components/drive/plan-context";
import { FaqList } from "@/components/faq-list";
import { PhoneMock } from "@/components/sections";
import { Container, Eyebrow, SectionTitle, TextLink, buttonClass } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { driverFaqs } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Drive an EV for Uber and Bolt",
  description: "Lease an electric car in Nairobi from KES 2,900 a day. Sundays free, pay by M-Pesa, no late penalties.",
  alternates: { canonical: "/drive" },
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
      "Pay in the driver app with your M-Pesa PIN",
      `Or paybill ${site.paybill}, account ${site.accountPrefix}RegNo`,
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

export default function DrivePage() {
  return (
    <PlanProvider>
      <Container className="flex max-w-[1000px] flex-col items-center gap-6 pt-16 pb-14 text-center sm:pt-20">
        <Eyebrow>Drive with Joe Wa EV</Eyebrow>
        <h1 className="display text-[52px] leading-[0.95] sm:text-[88px]">
          Your own EV for ride-hailing, <span className="highlight">by the day.</span>
        </h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-ink-soft sm:text-xl">
          Pick a plan, pay a deposit, get the keys. Then pay daily by M-Pesa, Monday to Saturday. Sundays are free.
        </p>
      </Container>

      <section id="plans" aria-label="Plans">
        <Container>
          <PlanCards />
          <p className="mt-5 text-center text-sm text-muted">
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

      <section aria-labelledby="cars-title" className="bg-night text-white">
        <Container className="flex flex-wrap items-center gap-14 py-20 lg:py-24">
          <div className="flex flex-[1_1_380px] flex-col items-start gap-4">
            <Eyebrow onDark>See the cars</Eyebrow>
            <h2 id="cars-title" className="display text-[34px] leading-[1.02] sm:text-5xl">Take a walk around before you apply.</h2>
            <p className="text-lg leading-relaxed text-on-night">
              Compact, quiet electric cars built for city trips. Watch the tour, then come and see one in person.
            </p>
            <Link href="#apply" className={buttonClass("primary", "lg", "mt-2")}>Apply to drive</Link>
          </div>
          <VideoCard
            preview="/cars-preview.mp4"
            full="/joe_wa_ev_video_2.mp4"
            poster="/cars-poster.jpg"
            label="A walk around a Joe Wa EV car"
            name="cars_tour"
            className="mx-auto w-full max-w-[320px] shrink-0"
          />
        </Container>
      </section>

      <section className="border-y border-line bg-white">
        <Container className="flex flex-wrap items-center gap-14 py-20 lg:py-24">
          <div className="flex flex-[1_1_380px] flex-col items-start gap-4">
            <SectionTitle eyebrow="The driver app" title="Your balance, always in your pocket." />
            <p className="text-lg leading-relaxed text-ink-soft">
              See what you owe, the day you&apos;re paid up to, and every invoice. Pay in two taps. Install it on your phone, no app store needed.
            </p>
            {site.appUrl && <TextLink href={site.appUrl}>Already driving? Open the app</TextLink>}
          </div>
          <PhoneMock />
        </Container>
      </section>

      <section id="apply" aria-labelledby="apply-title">
        <Container className="flex flex-wrap gap-14 py-20 lg:py-28">
          <div className="flex flex-[1_1_320px] flex-col items-start gap-4">
            <Eyebrow>Apply</Eyebrow>
            <h2 id="apply-title" className="display text-[34px] leading-[1.02] sm:text-5xl">Two minutes. Then we call you.</h2>
            <p className="text-lg leading-relaxed text-ink-soft">
              We call back within one working day to talk through plans, the deposit and your start date.
            </p>
            <a
              href={whatsappLink("Hi Joe Wa EV, I'd like to drive one of your EVs.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline"
            >
              <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden /> Prefer WhatsApp? Message us
            </a>
          </div>
          <div className="min-w-0 flex-[1.3_1_520px]">
            <DriverForm />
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

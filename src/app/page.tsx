import { ArrowRight, Car, Gauge, TrendingUp, VolumeX, Wrench } from "lucide-react";
import Link from "next/link";

import { FaqList } from "@/components/faq-list";
import { HowItWorksTabs } from "@/components/how-it-works-tabs";
import { CheckItem, CtaBand, HeroVisual } from "@/components/sections";
import { Chip, Container, SectionTitle, TextLink, buttonClass } from "@/components/ui";
import { driverFaqs, investorFaqs } from "@/lib/content";
import { site } from "@/lib/site";

const proof = [
  { value: "2,900", label: "KES a day, current plan" },
  { value: "6 days", label: "Billed a week. Sunday free" },
  { value: "0", label: "Late penalties" },
  { value: "Weds", label: "Investor payouts, every week" },
];

const why = [
  { icon: Gauge, title: "Cheaper per kilometre", body: "Charging costs a fraction of petrol for the same distance, so more of each trip stays with you." },
  { icon: Wrench, title: "Fewer garage days", body: "No oil changes, no gearbox, no exhaust. Fewer parts to fail means more time on the road." },
  { icon: VolumeX, title: "Riders notice", body: "A smooth, silent ride through Nairobi traffic, without the fumes." },
];

export default function Home() {
  return (
    <>
      <Container className="flex flex-wrap items-center gap-14 pt-12 pb-16 sm:pt-[72px] sm:pb-[88px]">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink-soft">
            <span className="size-2 rounded-full bg-forest" />
            {site.tagline} · Nairobi
          </span>
          <h1 className="display text-[52px] leading-[0.95] sm:text-[88px]">
            Drive electric. <span className="highlight">Earn more</span> every day.
          </h1>
          <p className="max-w-[520px] text-lg leading-relaxed text-ink-soft sm:text-xl">
            Lease an electric car for Uber and Bolt from <strong className="text-ink">KES 2,900 a day</strong>. Pay by M-Pesa, any day. Sundays are on us.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/drive#apply" className={buttonClass("primary", "lg")}>
              Apply to drive <ArrowRight className="size-[18px]" aria-hidden />
            </Link>
            <Link href="/invest" className={buttonClass("outline", "lg")}>
              Invest in a vehicle
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-soft">
            <CheckItem>No late penalties</CheckItem>
            <CheckItem>Pay from your phone</CheckItem>
            <CheckItem>SMS receipt every time</CheckItem>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <HeroVisual />
        </div>
      </Container>

      <section aria-label="Key facts" className="bg-night text-white">
        <Container className="grid grid-cols-2 gap-6 py-12 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.label} className="flex flex-col gap-1.5 border-l border-white/15 pl-5">
              <span className="display tabular text-[44px] leading-none text-volt">{p.value}</span>
              <span className="text-[15px] text-on-night">{p.label}</span>
            </div>
          ))}
        </Container>
      </section>

      <Container className="flex flex-col gap-10 pt-20 pb-14 lg:pt-28">
        <SectionTitle eyebrow="Two ways in" title="One car. Two ways to earn." />
        <div className="grid gap-6 md:grid-cols-2">
          <Link href="/drive" className="group flex flex-col gap-7 rounded-[28px] border border-line bg-white p-8 transition-transform hover:-translate-y-0.5 sm:p-10">
            <div className="flex items-start justify-between">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-tint">
                <Car className="size-7 text-forest" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="rounded-full bg-volt px-3 py-1.5 text-[13px] font-semibold text-night">For drivers</span>
            </div>
            <div className="flex flex-col gap-2.5">
              <h3 className="display text-[40px] leading-none">Drive an EV</h3>
              <p className="text-[17px] leading-relaxed text-ink-soft">Your own electric car for ride-hailing, leased by the day. Pay daily by M-Pesa and keep what you earn.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Chip>From KES 2,900/day</Chip>
              <Chip>Sundays free</Chip>
              <Chip>Deposit from KES 6,000</Chip>
            </div>
            <span className="mt-auto flex items-center gap-2 font-semibold text-forest">
              See plans and apply <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
          <Link href="/invest" className="group flex flex-col gap-7 rounded-[28px] bg-night p-8 text-white transition-transform hover:-translate-y-0.5 sm:p-10">
            <div className="flex items-start justify-between">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10">
                <TrendingUp className="size-7 text-volt" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold">For investors</span>
            </div>
            <div className="flex flex-col gap-2.5">
              <h3 className="display text-[40px] leading-none">Fund an EV</h3>
              <p className="text-[17px] leading-relaxed text-on-night">Fund all or part of a car leased to a vetted driver. Earn the daily amount in your contract, paid every Wednesday.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Chip onDark>No minimum</Chip>
              <Chip onDark>We carry driver risk</Chip>
              <Chip onDark>Full refund on exit</Chip>
            </div>
            <span className="mt-auto flex items-center gap-2 font-semibold text-volt">
              How investing works <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        </div>
      </Container>

      <Container className="pt-14 pb-20 lg:pb-28">
        <HowItWorksTabs title={<SectionTitle eyebrow="How it works" title="On the road in four steps." />} />
      </Container>

      <section className="border-y border-line bg-white">
        <Container className="flex flex-wrap gap-14 py-20 lg:py-28">
          <div className="flex flex-[1_1_340px] flex-col gap-4">
            <SectionTitle eyebrow="Why electric" title="Less on fuel. More in your pocket." />
            <p className="text-lg leading-relaxed text-ink-soft">An electric car costs less to run and spends less time in the garage. That difference is yours.</p>
          </div>
          <ul className="flex flex-[1.4_1_460px] flex-col">
            {why.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className={`flex gap-6 border-t border-line py-7 ${i === why.length - 1 ? "border-b" : ""}`}>
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-tint">
                  <Icon className="size-7 text-forest" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="mb-1.5 text-[19px] font-semibold">{title}</h3>
                  <p className="leading-relaxed text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="flex flex-wrap gap-14 py-20 lg:py-28">
        <div className="flex flex-[1_1_300px] flex-col items-start gap-4">
          <SectionTitle eyebrow="Questions" title="Straight answers." />
          <TextLink href="/faq">All questions <ArrowRight className="size-4" aria-hidden /></TextLink>
        </div>
        <div className="flex-[2_1_520px]">
          <FaqList faqs={[...driverFaqs.slice(0, 3), investorFaqs[0]]} />
        </div>
      </Container>

      <CtaBand
        title="Ready to drive?"
        body="Apply in two minutes. Our team calls you back within one working day."
        primary={{ href: "/drive#apply", label: "Apply to drive" }}
        whatsappText="Hi Joe Wa EV, I'd like to drive one of your EVs."
      />
    </>
  );
}

import { ArrowRight, CalendarCheck, Car, Headset, KeyRound, Smartphone } from "lucide-react";
import Link from "next/link";

import { PlanCard } from "@/components/plan-card";
import { Container, buttonClass } from "@/components/ui";
import { kes, plans } from "@/lib/content";
import { rtoPlans } from "@/lib/rent-to-own";
import { site } from "@/lib/site";

const benefits = [
  { icon: Smartphone, title: "Pay by M-Pesa", body: "Any day, from your phone" },
  { icon: CalendarCheck, title: "Sundays free", body: "Billed 6 days a week" },
];

// Short icon-led benefits under the hero buttons.
export function HeroBenefits() {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-4">
      {benefits.map(({ icon: Icon, title, body }) => (
        <li key={title} className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint">
            <Icon className="size-5 text-forest" strokeWidth={2} aria-hidden />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-ink">{title}</span>
            <span className="text-sm text-muted">{body}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

const features = [
  { icon: Car, title: "Lease", body: "Drive for Uber and Bolt", href: "/lease-a-vehicle" },
  { icon: KeyRound, title: "Lease to own", body: "The car becomes yours", href: "/lease-to-own" },
  { icon: Smartphone, title: "Pay by M-Pesa", body: "SMS receipt every time", href: "/how-it-works" },
  { icon: Headset, title: "Driver support", body: site.hours, href: "/contact" },
];

// White strip of four entry points directly under the hero.
export function FeatureStrip() {
  return (
    <Container>
      <ul className="grid overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, body, href }, i) => (
          <li
            key={title}
            className={`border-line ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} lg:border-t-0 ${i > 0 ? "lg:border-l" : ""}`}
          >
            <Link href={href} className="group flex h-full items-center gap-4 px-6 py-6 transition-colors hover:bg-tint/50">
              <Icon className="size-9 shrink-0 text-forest" strokeWidth={1.6} aria-hidden />
              <span className="flex min-w-0 flex-col">
                <span className="font-semibold text-ink">{title}</span>
                <span className="text-[15px] text-muted">{body}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}

// One card per car, with lease and lease-to-own prices together.
export function CarPlans() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {plans.map((plan) => {
        const rto = rtoPlans.find((p) => p.id === plan.id);
        return (
          <PlanCard
            key={plan.id}
            plan={plan}
            subtitle={plan.name}
            rangeCaption="km on a full charge"
            price={{ amount: plan.rate, unit: "KES / day", caption: "Lease from" }}
            rows={[
              { label: "Lease deposit", value: `KES ${kes(plan.deposit)}` },
              ...(rto
                ? [
                    { label: "Lease to own from", value: `KES ${kes(rto.rate)} / day` },
                    { label: "Lease to own deposit", value: `KES ${kes(rto.deposit)}` },
                  ]
                : []),
            ]}
            action={
              <div className="flex flex-wrap gap-2.5">
                <Link href="/lease-a-vehicle#plans" className={buttonClass("forest", "md", "flex-1")}>
                  Lease <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link href="/lease-to-own#plans" className={buttonClass("outline", "md", "flex-1")}>
                  Lease to own
                </Link>
              </div>
            }
          />
        );
      })}
    </div>
  );
}

const minRate = Math.min(...plans.map((p) => p.rate));
const maxRange = Math.max(...plans.map((p) => p.rangeKm ?? 0));

const stats = [
  { value: `KES ${kes(minRate)}`, label: "a day, from" },
  { value: `${maxRange} km`, label: "per charge" },
  { value: "Sundays", label: "free, every week" },
  { value: "Zero", label: "tailpipe fumes" },
];

// Dark card of headline figures closing the "Why electric" section; derived from the plan data.
export function StatsBand() {
  return (
    <dl aria-label="At a glance" className="grid w-full grid-cols-2 overflow-hidden rounded-[28px] bg-night text-white lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col-reverse gap-2 px-6 py-9 sm:px-8 sm:py-10 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
        >
          <dt className="text-[15px] text-on-night">{s.label}</dt>
          <dd className="display tabular text-[36px] leading-none text-volt sm:text-[52px]">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

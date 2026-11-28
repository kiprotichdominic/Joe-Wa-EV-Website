import { ArrowRight, BatteryCharging, CalendarCheck, Car, Headset, KeyRound, Smartphone, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
  { icon: Car, title: "Lease", body: "Drive for Uber and Bolt", href: "/drive" },
  { icon: KeyRound, title: "Lease to own", body: "The car becomes yours", href: "/rent-to-own" },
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

// One card per charger plan, with lease and lease-to-own prices side by side.
export function CarPlans() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {plans.map((plan) => {
        const rto = rtoPlans.find((p) => p.id === plan.id);
        const fast = plan.charger === "Fast";
        return (
          <article key={plan.id} className="flex flex-col overflow-hidden rounded-[28px] border border-line bg-white sm:flex-row">
            <div className={`relative flex shrink-0 flex-col justify-between gap-6 overflow-hidden p-7 sm:w-[44%] ${fast ? "bg-night text-white" : "bg-tint"}`}>
              <Zap
                className={`absolute -right-8 -bottom-8 size-40 ${fast ? "text-volt/15" : "text-forest/10"}`}
                fill="currentColor"
                strokeWidth={0}
                aria-hidden
              />
              <span className={`relative self-start rounded-full px-3 py-1.5 text-[13px] font-semibold ${fast ? "bg-volt text-night" : "bg-forest text-white"}`}>
                {plan.model}
              </span>
              {plan.image && (
                <div className="relative flex items-center justify-center rounded-2xl bg-white p-3">
                  <Image src={plan.image} alt={`${plan.model} electric car`} width={188} height={128} className="h-auto w-full max-w-[220px]" />
                </div>
              )}
              {plan.rangeKm && (
                <div className="relative">
                  <div className="display tabular text-[64px] leading-none">{plan.rangeKm}</div>
                  <div className={`text-[15px] ${fast ? "text-on-night" : "text-ink-soft"}`}>km on a full charge</div>
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-5 p-7">
              <h3 className="sr-only">{plan.model}, {plan.name.toLowerCase()} plan</h3>
              <dl className="flex flex-col gap-4">
                <PriceRow label="Lease" rate={plan.rate} deposit={plan.deposit} />
                {rto && <PriceRow label="Lease to own" rate={rto.rate} deposit={rto.deposit} />}
                <div className="text-[15px] text-ink-soft">
                  <dt className="sr-only">Charger</dt>
                  <dd className="flex items-center gap-2">
                    <BatteryCharging className="size-[18px] text-forest" aria-hidden />
                    {plan.charger} charger
                  </dd>
                </div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-2.5">
                <Link href="/drive#plans" className={buttonClass("forest", "md", "flex-1")}>
                  Lease <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link href="/rent-to-own#plans" className={buttonClass("outline", "md", "flex-1")}>
                  Lease to own
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function PriceRow({ label, rate, deposit }: { label: string; rate: number; deposit: number }) {
  return (
    <div className="border-b border-line pb-4">
      <dt className="text-sm text-muted">{label} from</dt>
      <dd className="flex flex-col gap-0.5">
        <span className="tabular text-[22px] font-semibold text-ink">
          KES {kes(rate)} <span className="text-base font-normal text-muted">/ day</span>
        </span>
        <span className="tabular text-sm text-muted">KES {kes(deposit)} deposit</span>
      </dd>
    </div>
  );
}

const minRate = Math.min(...plans.map((p) => p.rate));
const maxRange = Math.max(...plans.map((p) => p.rangeKm ?? 0));

const stats = [
  { value: `KES ${kes(minRate)}`, label: "Lease from, per day" },
  { value: `${maxRange} km`, label: "Range on a full charge" },
  { value: "KES 0", label: "Every Sunday" },
  { value: "0", label: "Emissions" },
];

// Dark band of headline figures, all derived from the plan data.
export function StatsBand() {
  return (
    <section aria-label="At a glance" className="bg-night text-white">
      <Container>
        <dl className="grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse gap-1.5 px-5 ${i % 2 === 1 ? "border-l border-white/15" : ""} ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}>
              <dt className="text-[15px] text-on-night">{s.label}</dt>
              <dd className="display tabular text-[36px] leading-none text-volt sm:text-[44px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

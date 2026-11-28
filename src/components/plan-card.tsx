import { Zap } from "lucide-react";
import Image from "next/image";

import { kes, type Plan } from "@/lib/content";

type Row = { label: string; value: string };

type Props = {
  plan: Plan;
  subtitle: string; // charge type, e.g. "Slow charge"
  rangeCaption: string; // shown under the big km figure
  badge?: string; // e.g. "Current offer"
  price: { amount: number; unit: string; caption?: string };
  rows: Row[];
  action: React.ReactNode;
  selected?: boolean;
};

// One plan card for the homepage, the lease page and the lease-to-own page:
// car photo and range on the left, price, terms and the action on the right.
// Pages pass their own words and action, so the layout stays identical.
export function PlanCard({ plan, subtitle, rangeCaption, badge, price, rows, action, selected = false }: Props) {
  const fast = plan.charger === "Fast";
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[28px] bg-white sm:flex-row ${selected ? "border-2 border-forest shadow-[0_0_0_6px_rgba(46,125,10,0.10)]" : "border border-line"}`}
    >
      <div className={`relative flex shrink-0 flex-col justify-between gap-6 overflow-hidden p-7 sm:w-[40%] ${fast ? "bg-night text-white" : "bg-tint"}`}>
        <Zap
          className={`absolute -right-8 -bottom-8 size-40 ${fast ? "text-volt/15" : "text-forest/10"}`}
          fill="currentColor"
          strokeWidth={0}
          aria-hidden
        />
        {plan.image && (
          <div className="relative flex items-center justify-center rounded-2xl bg-white p-3">
            <Image src={plan.image} alt={`${plan.model} electric car`} width={188} height={128} className="h-auto w-full max-w-[188px]" />
          </div>
        )}
        {plan.rangeKm && (
          <div className="relative">
            <div className="display tabular text-[56px] leading-none">{plan.rangeKm}</div>
            <div className={`text-[15px] ${fast ? "text-on-night" : "text-ink-soft"}`}>{rangeCaption}</div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-7">
        {/* items-start keeps the heading at the same height with or without the badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-xl font-semibold">{plan.model}</h3>
            <p className="text-[15px] text-muted">{subtitle}</p>
          </div>
          {badge && <span className="shrink-0 rounded-full bg-volt px-3 py-1.5 text-[13px] font-semibold text-night">{badge}</span>}
        </div>

        <div className="flex flex-col gap-1">
          {price.caption && <span className="text-sm text-muted">{price.caption}</span>}
          <p className="flex items-baseline gap-2">
            <span className="display tabular text-[48px] leading-none">{kes(price.amount)}</span>
            <span className="text-muted">{price.unit}</span>
          </p>
        </div>

        <dl className="flex flex-col gap-2.5 border-t border-line pt-4 text-[15px]">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-3">
              <dt className="text-muted">{r.label}</dt>
              <dd className="tabular text-right font-semibold">{r.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto">{action}</div>
      </div>
    </article>
  );
}

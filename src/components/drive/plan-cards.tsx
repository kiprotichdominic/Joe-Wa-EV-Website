"use client";

import { BILLABLE_DAYS_PER_WEEK, kes, plans } from "@/lib/content";

import { usePlan } from "./plan-context";

// Full class strings so Tailwind can detect them.
function cardShadow(recommended: boolean | undefined, selected: boolean) {
  if (recommended && selected) return "shadow-[0_0_0_6px_rgba(46,125,10,0.10),0_28px_56px_-24px_rgba(20,45,10,0.28)]";
  if (recommended) return "shadow-[0_28px_56px_-24px_rgba(20,45,10,0.28)]";
  if (selected) return "shadow-[0_0_0_6px_rgba(46,125,10,0.10)]";
  return "";
}

export function PlanCards() {
  const { plan: selected, choose } = usePlan();
  // DOM order stays as-is (recommended first on mobile); on desktop the recommended plan sits in the middle.
  const others = plans.filter((p) => !p.current).map((p) => p.id);
  const desktopOrder = (p: (typeof plans)[number]) =>
    p.current ? "md:order-2" : others.indexOf(p.id) === 0 ? "md:order-1" : "md:order-3";

  return (
    <div className="grid gap-5 md:grid-cols-3 md:items-center md:py-4">
      {plans.map((p) => {
        const isSelected = p.id === selected.id;
        return (
          <div
            key={p.id}
            className={`flex flex-col gap-6 rounded-[28px] bg-white p-7 sm:p-8 ${desktopOrder(p)} ${p.current ? "md:py-11" : ""} ${isSelected ? "border-2 border-forest" : "border border-line"} ${cardShadow(p.current, isSelected)}`}
          >
            <div className="flex min-h-[30px] items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              {p.current && <span className="rounded-full bg-volt px-3 py-1.5 text-[13px] font-semibold text-night">Current offer</span>}
            </div>
            <p className="flex items-baseline gap-2">
              <span className="display tabular text-[56px] leading-none">{kes(p.rate)}</span>
              <span className="text-muted">KES / day</span>
            </p>
            <dl className="flex flex-col gap-3 border-t border-line pt-5 text-[15px]">
              <div className="flex justify-between"><dt className="text-muted">Deposit</dt><dd className="tabular font-semibold">KES {kes(p.deposit)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Charger</dt><dd className="font-semibold">{p.charger}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Per week ({BILLABLE_DAYS_PER_WEEK} days)</dt><dd className="tabular font-semibold">KES {kes(p.rate * BILLABLE_DAYS_PER_WEEK)}</dd></div>
            </dl>
            <a
              href="#apply"
              onClick={() => choose(p.id, "plan_card")}
              aria-label={`Apply with ${p.name}`}
              className={`mt-auto flex min-h-12 items-center justify-center rounded-full font-semibold transition-colors ${isSelected ? "bg-forest text-white hover:bg-forest-hover" : "border-[1.5px] border-ink hover:bg-ink hover:text-white"}`}
            >
              {isSelected ? "Apply with this plan" : "Choose this plan"}
            </a>
          </div>
        );
      })}
    </div>
  );
}

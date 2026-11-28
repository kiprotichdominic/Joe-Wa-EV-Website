"use client";

import { BILLABLE_DAYS_PER_WEEK, TYPICAL_BILLABLE_DAYS_PER_MONTH, kes, plans } from "@/lib/content";

import { usePlan } from "./plan-context";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CostCalculator() {
  const { plan, choose } = usePlan();

  return (
    <div className="flex flex-col gap-6">
      <div role="radiogroup" aria-label="Plan" className="flex flex-wrap gap-1 self-start rounded-full bg-white/10 p-1">
        {plans.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={p.id === plan.id}
            onClick={() => choose(p.id, "calculator")}
            className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors ${p.id === plan.id ? "bg-volt text-night" : "text-white hover:bg-white/10"}`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <ol className="grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="One week of billing: Monday to Saturday billed, Sunday free">
        {days.map((d) => {
          const free = d === "Sun";
          return (
            <li
              key={d}
              className={`flex flex-col items-center gap-1.5 rounded-[14px] px-1 py-3.5 ${free ? "bg-volt text-night" : "bg-white/10 text-white"}`}
            >
              <span className="text-[13px] opacity-80">{d}</span>
              <span className="tabular text-[12px] font-semibold sm:text-[13px]">{free ? "Free" : kes(plan.rate)}</span>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-[20px] border border-white/15 bg-white/5 p-6">
          <div className="text-sm text-on-night">Per week · {plan.name}</div>
          <div className="display tabular text-[40px] leading-tight text-volt">KES {kes(plan.rate * BILLABLE_DAYS_PER_WEEK)}</div>
        </div>
        <div className="rounded-[20px] border border-white/15 bg-white/5 p-6">
          <div className="text-sm text-on-night">Typical month ({TYPICAL_BILLABLE_DAYS_PER_MONTH} days)</div>
          <div className="display tabular text-[40px] leading-tight text-white">KES {kes(plan.rate * TYPICAL_BILLABLE_DAYS_PER_MONTH)}</div>
        </div>
      </div>
    </div>
  );
}

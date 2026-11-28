"use client";

import { Check } from "lucide-react";

import { PlanCard } from "@/components/plan-card";
import { BILLABLE_DAYS_PER_WEEK, kes, plans } from "@/lib/content";

import { usePlan } from "./plan-context";

// Lease plans. Choosing one pre-fills the application form below.
export function PlanCards() {
  const { plan: selected, choose } = usePlan();
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {plans.map((p) => {
        const isSelected = p.id === selected.id;
        return (
          <PlanCard
            key={p.id}
            plan={p}
            selected={isSelected}
            subtitle={p.name}
            rangeCaption="km on a full charge"
            badge={p.current ? "Current offer" : undefined}
            price={{ amount: p.rate, unit: "KES / day" }}
            rows={[
              { label: "Deposit", value: `KES ${kes(p.deposit)}` },
              { label: `Per week (${BILLABLE_DAYS_PER_WEEK} days)`, value: `KES ${kes(p.rate * BILLABLE_DAYS_PER_WEEK)}` },
            ]}
            action={
              <a
                href="#apply"
                onClick={() => choose(p.id, "plan_card")}
                aria-label={`Apply with the ${p.model}`}
                className={`flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold transition-colors ${isSelected ? "bg-forest text-white hover:bg-forest-hover" : "border-[1.5px] border-ink hover:bg-ink hover:text-white"}`}
              >
                {isSelected && <Check className="size-4" strokeWidth={2.5} aria-hidden />}
                {isSelected ? "Apply with this plan" : "Choose this plan"}
              </a>
            }
          />
        );
      })}
    </div>
  );
}

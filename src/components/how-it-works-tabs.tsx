"use client";

import { useState } from "react";

import { StepGrid } from "@/components/sections";
import { driverSteps, investorSteps } from "@/lib/content";

const tabs = [
  { id: "drivers", label: "For drivers", steps: driverSteps },
  { id: "investors", label: "For investors", steps: investorSteps },
] as const;

export function HowItWorksTabs({ title }: { title: React.ReactNode }) {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("drivers");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {title}
        <div role="tablist" aria-label="Audience" className="flex gap-1 rounded-full border border-line bg-white p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active === t.id}
              aria-controls="how-panel"
              onClick={() => setActive(t.id)}
              className={`min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${active === t.id ? "bg-night text-white" : "text-ink-soft hover:text-ink"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div id="how-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`}>
        <StepGrid steps={current.steps} />
      </div>
    </div>
  );
}

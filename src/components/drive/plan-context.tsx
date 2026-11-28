"use client";

import { createContext, useContext, useState } from "react";

import { plans, type Plan, type PlanId } from "@/lib/content";
import { track } from "@/lib/track";

type PlanState = { plan: Plan; choose: (id: PlanId, source: string) => void };

const PlanContext = createContext<PlanState | null>(null);

// Shares the chosen plan between the plan cards, the cost calculator and the
// application form, which sit in different sections of the Drive page.
export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<PlanId>(plans.find((p) => p.current)?.id ?? plans[0].id);
  const plan = plans.find((p) => p.id === id) ?? plans[0];
  const choose = (next: PlanId, source: string) => {
    setId(next);
    track("plan_selected", { plan: next, source });
  };
  return <PlanContext.Provider value={{ plan, choose }}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used inside PlanProvider");
  return ctx;
}

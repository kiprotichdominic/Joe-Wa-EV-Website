"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { kes } from "@/lib/content";
import { minRate } from "@/lib/rent-to-own";
import { track } from "@/lib/track";

// Floating lease-to-own promo, bottom-left (the WhatsApp button owns bottom-right).
// Shows a few seconds after load, stays closed once dismissed, and hides on /lease-to-own itself.
const STORAGE_KEY = "promo-lease-to-own-dismissed";
const DELAY_MS = 3000;

function wasDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function PromoBubble() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden = pathname.startsWith("/lease-to-own");

  useEffect(() => {
    if (hidden || wasDismissed()) return;
    const id = setTimeout(() => setVisible(true), DELAY_MS);
    return () => clearTimeout(id);
  }, [hidden]);

  if (hidden || !visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked: it simply shows again next visit.
    }
    track("promo_dismiss", { promo: "lease_to_own", page: pathname });
  };

  // Lease a vehicle has a sticky Apply bar on phones, so the bubble sits above it (same as the WhatsApp button).
  const lift = pathname === "/lease-a-vehicle" ? "bottom-24 lg:bottom-6" : "bottom-6";

  return (
    <aside
      aria-label="Lease to own offer"
      className={`fixed left-4 z-30 flex max-w-[calc(100vw-6.5rem)] animate-rise items-center rounded-full bg-night py-1.5 pr-1.5 pl-1.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:left-6 ${lift}`}
    >
      <Link
        href="/lease-to-own"
        onClick={() => track("promo_click", { promo: "lease_to_own", page: pathname })}
        className="group flex min-h-11 min-w-0 items-center gap-2.5 rounded-full pr-1 pl-1"
      >
        <span className="shrink-0 rounded-full bg-volt px-2 py-1 text-[11px] font-bold tracking-wide text-night uppercase">New</span>
        <span className="truncate text-sm sm:text-[15px]">
          <span className="font-semibold">Lease to own</span>
          <span className="text-on-night"> from </span>
          <span className="font-semibold text-volt">KES {kes(minRate)}</span>
          <span className="text-on-night">/day</span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-volt transition-transform group-hover:translate-x-0.5" aria-hidden />
      </Link>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss lease to own offer"
        className="ml-1 flex size-9 shrink-0 items-center justify-center rounded-full text-on-night-soft transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}

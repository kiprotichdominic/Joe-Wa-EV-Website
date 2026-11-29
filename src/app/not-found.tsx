import { ArrowRight, Car, KeyRound, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Container, buttonClass } from "@/components/ui";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { kes, plans } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

const minRate = Math.min(...plans.map((p) => p.rate));

// Where people who hit a dead link were most likely trying to go.
const destinations = [
  { icon: Car, title: "Lease a vehicle", body: `Drive for Uber and Bolt, from KES ${kes(minRate)} a day`, href: "/lease-a-vehicle" },
  { icon: KeyRound, title: "Lease to own", body: "Pay daily and the car becomes yours", href: "/lease-to-own" },
  { icon: TrendingUp, title: "Invest", body: "Fund an EV and earn every Wednesday", href: "/invest" },
];

export default function NotFound() {
  return (
    <Container className="flex flex-wrap items-center gap-14 py-20 sm:py-28">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start gap-6">
        <span className="display text-[96px] leading-none text-forest sm:text-[120px]">404</span>
        <h1 className="display text-[40px] leading-[1.02] sm:text-5xl">This road doesn&apos;t go anywhere.</h1>
        <p className="max-w-[460px] text-lg leading-relaxed text-ink-soft">
          The page you&apos;re looking for has moved or never existed. Try one of these, or ask us on WhatsApp.
        </p>
        <div className="grid gap-3 sm:flex sm:flex-wrap">
          <Link href="/" className={buttonClass("primary")}>Back to home</Link>
          <a
            href={whatsappLink("Hi Joe Wa EV, I couldn't find a page on your website.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("outline")}
          >
            <WhatsAppIcon className="size-[18px]" aria-hidden />
            WhatsApp us
          </a>
        </div>
      </div>

      <nav aria-label="Popular pages" className="min-w-0 flex-[1_1_420px]">
        <ul className="flex flex-col gap-3">
          {destinations.map(({ icon: Icon, title, body, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex items-center gap-5 rounded-3xl border border-line bg-white p-5 transition-colors hover:border-ink/30 sm:p-6"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tint">
                  <Icon className="size-6 text-forest" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-lg font-semibold text-ink">{title}</span>
                  <span className="text-[15px] text-muted">{body}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-forest transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}

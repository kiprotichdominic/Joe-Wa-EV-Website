import { ArrowRight, Check, MessageCircle, Zap } from "lucide-react";
import Link from "next/link";

import { Container, buttonClass } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { type Step } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2">
      <Check className="size-[18px] text-forest" strokeWidth={2.25} aria-hidden />
      {children}
    </span>
  );
}

// Hero visual: the Joe Wa EV video on a black panel, with the product itself
// (a driver's paid-up card) floating beside it.
export function HeroVisual() {
  return (
    <div className="relative">
      <div className="relative flex justify-center overflow-hidden rounded-[28px] bg-night py-8 sm:py-10">
        <Zap className="absolute -top-10 -right-10 size-[340px] text-volt/10" fill="currentColor" strokeWidth={0} aria-hidden />
        <div aria-hidden className="absolute inset-x-0 bottom-16 flex flex-col gap-3 opacity-80">
          <span className="ml-[18%] h-[3px] w-[60%] rounded-full bg-gradient-to-r from-transparent to-volt" />
          <span className="ml-[30%] h-[3px] w-[55%] rounded-full bg-gradient-to-r from-transparent to-volt/70" />
          <span className="ml-[10%] h-[3px] w-[45%] rounded-full bg-gradient-to-r from-transparent to-volt/40" />
        </div>
        <VideoCard
          preview="/hero-preview.mp4"
          full="/joe_wa_ev_video.mp4"
          poster="/hero-poster.jpg"
          label="Joe Wa EV introduces its electric cars"
          name="hero"
          className="relative w-[260px] border-4 border-white/10 sm:w-[300px]"
        />
        <div className="absolute top-6 right-6 hidden rounded-2xl bg-volt px-4 py-3 text-night sm:block">
          <div className="text-[13px] font-medium">Sunday</div>
          <div className="display text-2xl leading-tight">KES 0</div>
        </div>
      </div>
      <div className="absolute bottom-[120px] -left-2 hidden w-[230px] flex-col gap-3 rounded-[20px] bg-white p-5 shadow-[0_18px_40px_rgba(0,0,0,0.22)] sm:flex sm:-left-7">
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-muted">KDT 507K</span>
          <span className="rounded-full bg-ok-bg px-2.5 py-1 text-xs font-semibold text-ok">Paid up</span>
        </div>
        <div>
          <div className="text-[13px] text-muted">Paid up to</div>
          <div className="display text-[28px] leading-tight">Sat 5 Dec</div>
        </div>
        <div className="h-px bg-line" />
        <div className="flex justify-between text-sm">
          <span className="text-muted">Balance</span>
          <span className="tabular font-semibold">KES 0</span>
        </div>
      </div>
    </div>
  );
}

export function StepGrid({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex min-h-[220px] flex-col gap-4 rounded-3xl border border-line bg-white p-7">
          <span className="display text-[44px] leading-none text-forest">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="leading-relaxed text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function PhoneMock() {
  const rows = [
    { day: "Tue 1 Dec", status: "Unpaid", cls: "text-bad font-semibold" },
    { day: "Mon 30 Nov", status: "Paid", cls: "text-ok font-semibold" },
    { day: "Sun 29 Nov", status: "Free", cls: "text-muted" },
    { day: "Sat 28 Nov", status: "Paid", cls: "text-ok font-semibold" },
  ];
  return (
    <div role="img" aria-label="The Joe Wa EV driver app showing a balance of KES 2,900, paid up to Monday 30 November" className="mx-auto h-[600px] w-[300px] shrink-0 rounded-[44px] bg-ink p-3">
      <div className="flex h-full flex-col gap-4 rounded-[34px] bg-paper px-5 py-7" aria-hidden>
        <div className="flex items-center justify-between">
          <span className="display text-lg">Habari, driver</span>
          <span className="text-xs text-muted">KDT 507K</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-[20px] bg-night p-5 text-white">
          <span className="text-[13px] text-on-night">Balance due</span>
          <span className="display tabular text-[36px] leading-none">KES 2,900</span>
          <span className="text-[13px] text-volt">Paid up to Mon 30 Nov</span>
        </div>
        <span className="flex min-h-12 items-center justify-center rounded-full bg-volt font-semibold text-night">Pay with M-Pesa</span>
        <span className="mt-1 text-[13px] font-semibold text-muted">Invoices</span>
        <div className="flex flex-col rounded-2xl border border-line bg-white text-sm">
          {rows.map((r, i) => (
            <div key={r.day} className={`flex justify-between px-4 py-3.5 ${i < rows.length - 1 ? "border-b border-line" : ""}`}>
              <span>{r.day}</span>
              <span className={r.cls}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  whatsappText,
}: {
  title: string;
  body: string;
  primary: { href: string; label: string };
  whatsappText: string;
}) {
  return (
    <Container className="pb-20 lg:pb-28">
      <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[32px] bg-night px-7 py-14 sm:px-14 sm:py-[72px]">
        <Zap className="absolute -top-20 right-[20%] size-[360px] text-volt/[0.08]" fill="currentColor" strokeWidth={0} aria-hidden />
        <div className="relative flex flex-col gap-3">
          <h2 className="display text-[44px] leading-none text-white sm:text-[60px]">{title}</h2>
          <p className="text-lg text-on-night">{body}</p>
        </div>
        <div className="relative flex flex-wrap gap-3">
          <Link href={primary.href} className={buttonClass("primary", "lg")}>
            {primary.label}
            <ArrowRight className="size-[18px]" aria-hidden />
          </Link>
          <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-light", "lg")}>
            <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
            WhatsApp us
          </a>
        </div>
      </div>
    </Container>
  );
}

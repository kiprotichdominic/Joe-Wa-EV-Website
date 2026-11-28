import type { Metadata } from "next";

import { CtaBand, StepGrid } from "@/components/sections";
import { Container, Eyebrow, SectionTitle } from "@/components/ui";
import { driverSteps, investorSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "How it works",
  description: "How driving and investing with Joe Wa EV work, step by step.",
  alternates: { canonical: "/how-it-works" },
};

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function HowItWorksPage() {
  return (
    <>
      <Container className="flex flex-col gap-5 pt-16 pb-12 sm:pt-20">
        <Eyebrow>How it works</Eyebrow>
        <h1 className="display max-w-[900px] text-[52px] leading-[0.95] sm:text-[80px]">One car, one driver, one investor behind it.</h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-ink-soft">
          Investors fund electric cars. Joe Wa EV leases each car to one driver, who pays daily by M-Pesa. Investors are paid every Wednesday.
        </p>
      </Container>

      <Container className="flex flex-col gap-10 py-12">
        <SectionTitle eyebrow="For drivers" title="From application to the road." />
        <StepGrid steps={driverSteps} />
      </Container>

      <section className="my-12 border-y border-line bg-white">
        <Container className="flex flex-wrap items-center gap-14 py-20">
          <div className="flex flex-[1_1_340px] flex-col gap-4">
            <SectionTitle eyebrow="Billing" title="Six days billed. Sunday free." />
            <p className="text-lg leading-relaxed text-ink-soft">
              Each working day has its own invoice. A payment always clears the oldest unpaid day first, and anything extra covers the days ahead.
            </p>
          </div>
          <ol className="grid max-w-xl flex-[1_1_440px] grid-cols-7 gap-1.5 sm:gap-2" aria-label="Monday to Saturday billed, Sunday free">
            {week.map((d) => (
              <li key={d} className={`flex aspect-[4/5] flex-col items-center justify-center gap-1 rounded-xl sm:gap-1.5 sm:rounded-2xl ${d === "Sun" ? "bg-volt text-night" : "bg-night text-white"}`}>
                <span className="text-xs sm:text-sm">{d}</span>
                <span className="text-[10px] font-semibold sm:text-xs">{d === "Sun" ? "Free" : "Billed"}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container className="flex flex-col gap-10 py-12 pb-20 lg:pb-28">
        <SectionTitle eyebrow="For investors" title="From interest to Wednesday payouts." />
        <StepGrid steps={investorSteps} />
      </Container>

      <CtaBand
        title="Start today."
        body="Drivers apply in two minutes. Investors register interest and we call."
        primary={{ href: "/lease-a-vehicle#apply", label: "Apply to drive" }}
        whatsappText="Hi Joe Wa EV, I have a question."
      />
    </>
  );
}

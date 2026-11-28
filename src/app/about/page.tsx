import type { Metadata } from "next";

import { CtaBand } from "@/components/sections";
import { Container, Eyebrow, SectionTitle } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Joe Wa EV puts Nairobi's ride-hailing drivers in electric cars, funded by Kenyan investors.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Fair to drivers", body: "Clear daily rates, Sundays free, no late penalties, and a person to talk to when things get hard." },
  { title: "Honest with investors", body: "Every shilling recorded. Amounts fixed in signed agreements, deductions shown with receipts." },
  { title: "Electric by default", body: "Cleaner air in Nairobi traffic and lower running costs for the people who drive all day." },
];

// TODO: add team photos, company registration details and the office map once confirmed.
export default function AboutPage() {
  return (
    <>
      <Container className="flex flex-col gap-5 pt-16 pb-16 sm:pt-20">
        <Eyebrow>About Joe Wa EV</Eyebrow>
        <h1 className="display max-w-[900px] text-[52px] leading-[0.95] sm:text-[80px]">
          Electric cars for Nairobi. <span className="highlight">For drivers and investors alike.</span>
        </h1>
        <p className="max-w-[680px] text-lg leading-relaxed text-ink-soft">
          Joe Wa EV leases electric cars to ride-hailing drivers in Nairobi, by the day. Kenyan investors fund the cars, and we run everything in between:
          contracts, payments, the garage and support.
        </p>
      </Container>

      <section className="border-y border-line bg-white">
        <Container className="flex flex-col gap-12 py-20">
          <SectionTitle eyebrow="What we stand for" title="Simple rules, kept every day." />
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="flex flex-col gap-2.5 border-t-2 border-forest pt-6">
                <h2 className="text-xl font-semibold">{v.title}</h2>
                <p className="leading-relaxed text-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-20">
        <div className="flex flex-col gap-3 rounded-3xl border border-line bg-white p-8">
          <h2 className="display text-3xl">Visit us</h2>
          <p className="text-ink-soft">{site.address} · {site.hours}</p>
          <p className="text-ink-soft">
            <a href={site.phoneHref} className="font-semibold text-forest">{site.phone}</a> ·{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-forest">{site.email}</a>
          </p>
        </div>
      </Container>

      <CtaBand
        title="Ride with us."
        body="Drive an EV, or fund one."
        primary={{ href: "/lease-a-vehicle", label: "See driver plans" }}
        whatsappText="Hi Joe Wa EV, I have a question."
      />
    </>
  );
}

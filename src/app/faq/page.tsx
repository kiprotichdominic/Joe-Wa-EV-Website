import type { Metadata } from "next";

import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/sections";
import { Container, Eyebrow, SectionTitle } from "@/components/ui";
import { driverFaqs, investorFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Questions and answers",
  description: "Answers about driving and investing with Joe Wa EV: plans, deposits, payments, payouts and exits.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <Container className="flex flex-col gap-5 pt-16 pb-12 sm:pt-20">
        <Eyebrow>Questions</Eyebrow>
        <h1 className="display text-[52px] leading-[0.95] sm:text-[80px]">Straight answers.</h1>
      </Container>
      <Container className="flex flex-wrap gap-14 py-10">
        <div className="flex-[1_1_300px]"><SectionTitle title="Drivers" /></div>
        <div className="flex-[2_1_520px]"><FaqList faqs={driverFaqs} /></div>
      </Container>
      <Container className="flex flex-wrap gap-14 pt-10 pb-20 lg:pb-28">
        <div className="flex-[1_1_300px]"><SectionTitle title="Investors" /></div>
        <div className="flex-[2_1_520px]"><FaqList faqs={investorFaqs} /></div>
      </Container>
      <CtaBand
        title="Still unsure?"
        body="Ask us on WhatsApp. A person answers."
        primary={{ href: "/lease-a-vehicle#apply", label: "Apply to drive" }}
        whatsappText="Hi Joe Wa EV, I have a question."
      />
    </>
  );
}

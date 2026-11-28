import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { FaqList } from "@/components/faq-list";
import { InvestorForm } from "@/components/invest/investor-form";
import { Container, Eyebrow, SectionTitle, buttonClass } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { investorFaqs } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Invest in an electric vehicle",
  description: "Fund an electric car leased to a vetted Nairobi driver. Your daily amount is fixed in your agreement and paid every Wednesday.",
  alternates: { canonical: "/invest" },
};

const flow = [
  { title: "You fund a vehicle", body: "All of it, or a share alongside co-investors." },
  { title: "We lease it to a driver", body: "A vetted ride-hailing driver, on a signed contract with a deposit." },
  { title: "The driver pays daily", body: "By M-Pesa, recorded on our system as it arrives." },
  { title: "You're paid every Wednesday", body: "Your agreed daily amount for each billable day of the week before." },
];

const protections = [
  { title: "Paid even if the driver isn't", body: "Your daily amount is earned for every billable day, whether or not the driver paid that day." },
  { title: "Fixed in your contract", body: "Your daily amount only changes through a new signed agreement. Past days are never recalculated." },
  { title: "Garage costs, documented", body: "Any repair deducted from your payout is listed with its receipts in your portal." },
  { title: "Full refund on exit", body: "After six months, give one month's notice and your whole contribution is refunded." },
];

const terms = [
  { value: "6 months", label: "Minimum term" },
  { value: "1 month", label: "Written notice to exit" },
  { value: "Weekly", label: "Paid each Wednesday" },
  { value: "100%", label: "Contribution refunded on exit" },
];

export default function InvestPage() {
  return (
    <>
      <section className="bg-night text-white">
        <Container className="flex flex-wrap items-center gap-14 py-16 sm:py-24">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
            <Eyebrow onDark>Invest with Joe Wa EV</Eyebrow>
            <h1 className="display text-[52px] leading-[0.95] sm:text-[88px]">Put your money on the road.</h1>
            <p className="max-w-[540px] text-lg leading-relaxed text-on-night sm:text-xl">
              Fund an electric car leased to a vetted Nairobi driver. Earn the fixed daily amount in your agreement, paid every Wednesday.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#register" className={buttonClass("primary", "lg")}>Register interest</Link>
              <a href={whatsappLink("Hi Joe Wa EV, I'd like to book a call about investing.")} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-light", "lg")}>
                Book a call
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <span className="display text-xl">Your vehicles</span>
              <span className="text-[13px] text-muted">Investor portal</span>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[18px] border border-line bg-white p-5">
              <div className="flex items-center justify-between">
                <strong>KDS 214M</strong>
                <span className="rounded-full bg-ok-bg px-2.5 py-1 text-xs font-semibold text-ok">Leased</span>
              </div>
              <dl className="grid grid-cols-3 gap-3 text-[13px]">
                <div><dt className="text-muted">Your share</dt><dd className="text-[17px] font-semibold">100%</dd></div>
                <div><dt className="text-muted">Billable days</dt><dd className="text-[17px] font-semibold">6</dd></div>
                <div><dt className="text-muted">Garage</dt><dd className="text-[17px] font-semibold">KES 0</dd></div>
              </dl>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-[18px] bg-night p-5 text-white">
              <div>
                <div className="text-[13px] text-on-night">Next payout</div>
                <div className="display text-[28px] leading-tight">Wed 2 Dec</div>
              </div>
              <span className="text-sm text-volt">Per your agreement</span>
            </div>
            <span className="text-xs text-muted">Illustration of the investor portal. Your amounts come from your signed agreement.</span>
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-12 py-20 lg:py-28">
        <SectionTitle eyebrow="How your money works" title="From your M-Pesa to the road, and back every Wednesday." className="max-w-[720px]" />
        <ol className="flex flex-wrap items-stretch gap-3">
          {flow.map((s, i) => {
            const last = i === flow.length - 1;
            return (
              <li key={s.title} className="contents">
                <div className={`flex flex-[1_1_220px] flex-col gap-3.5 rounded-3xl p-7 ${last ? "bg-night text-white" : "border border-line bg-white"}`}>
                  <span className={`flex size-11 items-center justify-center rounded-xl font-bold ${last ? "bg-volt text-night" : "bg-tint text-forest"}`}>{i + 1}</span>
                  <h3 className="text-[19px] font-semibold">{s.title}</h3>
                  <p className={`leading-relaxed ${last ? "text-on-night" : "text-muted"}`}>{s.body}</p>
                </div>
                {!last && <ArrowRight className="hidden size-7 self-center text-[#9aa39e] xl:block" aria-hidden />}
              </li>
            );
          })}
        </ol>
      </Container>

      <section aria-labelledby="fleet-title" className="bg-night text-white">
        <Container className="flex flex-wrap items-center gap-14 py-20 lg:py-24">
          <VideoCard
            preview="/fleet-preview.mp4"
            full="/joe_wa_ev_video_3.mp4"
            poster="/fleet-poster.jpg"
            label="A walk along the Joe Wa EV fleet"
            name="fleet"
            className="mx-auto w-full max-w-[320px] shrink-0"
          />
          <div className="flex flex-[1_1_380px] flex-col items-start gap-4">
            <Eyebrow onDark>See the fleet</Eyebrow>
            <h2 id="fleet-title" className="display text-[34px] leading-[1.02] sm:text-5xl">Real cars, on real Nairobi roads.</h2>
            <p className="text-lg leading-relaxed text-on-night">
              Every vehicle you fund has a registration number, a driver on a signed contract, and a record of every payment it earns.
            </p>
            <Link href="#register" className={buttonClass("primary", "lg", "mt-2")}>Register interest</Link>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white">
        <Container className="flex flex-col gap-12 py-20 lg:py-28">
          <SectionTitle eyebrow="What protects you" title="We carry the driver risk. You see every shilling." className="max-w-[680px]" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {protections.map((p) => (
              <div key={p.title} className="flex flex-col gap-2.5 border-t-2 border-forest pt-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="flex flex-wrap items-center gap-14 py-20 lg:py-28">
        <div className="flex flex-[1_1_380px] flex-col gap-4">
          <SectionTitle eyebrow="Co-invest" title="Fund a whole car, or share one." />
          <p className="text-lg leading-relaxed text-ink-soft">
            There is no minimum. Your share of the vehicle is your contribution divided by its funding amount, fixed once the vehicle is fully funded.
          </p>
        </div>
        <figure className="flex flex-[1_1_440px] flex-col gap-5 rounded-[28px] border border-line bg-white p-8">
          <figcaption className="flex justify-between text-sm text-muted">
            <span>Example vehicle</span>
            <span>Funding KES 200,000</span>
          </figcaption>
          <div className="flex h-14 overflow-hidden rounded-[14px] font-semibold" aria-hidden>
            <div className="flex flex-[3] items-center bg-forest px-4 text-white">75%</div>
            <div className="flex flex-1 items-center bg-volt px-4 text-night">25%</div>
          </div>
          <ul className="grid gap-3 text-[15px] sm:grid-cols-2">
            <li className="flex items-center gap-2.5"><span className="size-3 rounded-[3px] bg-forest" />Investor 1 · KES 150,000 (75%)</li>
            <li className="flex items-center gap-2.5"><span className="size-3 rounded-[3px] bg-volt" />Investor 2 · KES 50,000 (25%)</li>
          </ul>
        </figure>
      </Container>

      <section aria-label="Terms at a glance" className="bg-night text-white">
        <Container className="grid grid-cols-2 gap-6 py-14 lg:grid-cols-4">
          {terms.map((t) => (
            <div key={t.label} className="flex flex-col gap-1.5 border-l border-white/15 pl-5">
              <span className="display text-[40px] leading-none text-volt">{t.value}</span>
              <span className="text-on-night">{t.label}</span>
            </div>
          ))}
        </Container>
      </section>

      <section id="register" aria-labelledby="register-title">
        <Container className="flex flex-wrap gap-14 py-20 lg:py-28">
          <div className="flex flex-[1_1_320px] flex-col gap-4">
            <Eyebrow>Register interest</Eyebrow>
            <h2 id="register-title" className="display text-[34px] leading-[1.02] sm:text-5xl">Let&apos;s talk it through.</h2>
            <p className="text-lg leading-relaxed text-ink-soft">
              Tell us when suits you. Our team calls to explain current vehicles, terms and how your agreement works. No commitment.
            </p>
            {site.appUrl && (
              <p className="text-ink-soft">
                Already investing? <a href={site.appUrl} className="font-semibold text-forest underline">Log in to your portal</a>
              </p>
            )}
          </div>
          <div className="min-w-0 flex-[1.3_1_520px]">
            <InvestorForm />
          </div>
        </Container>
      </section>

      <Container className="flex flex-wrap gap-14 pb-20 lg:pb-28">
        <div className="flex-[1_1_300px]">
          <SectionTitle title="Investor questions." />
        </div>
        <div className="flex-[2_1_520px]">
          <FaqList faqs={investorFaqs} schema />
        </div>
      </Container>
    </>
  );
}

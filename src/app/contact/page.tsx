import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, WhatsApp or email Joe Wa EV in Nairobi.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with our team", href: whatsappLink("Hi Joe Wa EV, I have a question."), external: true },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export default function ContactPage() {
  return (
    <Container className="flex flex-col gap-14 pt-16 pb-20 sm:pt-20 lg:pb-28">
      <div className="flex flex-col gap-5">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="display text-[52px] leading-[0.95] sm:text-[80px]">Talk to a person.</h1>
        <p className="max-w-[600px] text-lg leading-relaxed text-ink-soft">
          WhatsApp is the fastest way to reach us. Already driving and need to pay? Pay by M-Pesa to paybill {site.paybill}.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {channels.map(({ icon: Icon, label, value, href, external }) => (
          <a
            key={label}
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-7 transition-transform hover:-translate-y-0.5"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-tint">
              <Icon className="size-6 text-forest" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="text-sm text-muted">{label}</span>
            <span className="text-lg font-semibold break-words">{value}</span>
          </a>
        ))}
      </div>

      <div className="flex flex-wrap gap-6 text-ink-soft">
        <span className="flex items-center gap-2"><MapPin className="size-5 text-forest" aria-hidden />{site.address}</span>
        <span className="flex items-center gap-2"><Clock className="size-5 text-forest" aria-hidden />{site.hours}</span>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Link href="/lease-to-own#apply" className="group flex items-center justify-between gap-4 rounded-3xl bg-night p-8 text-white">
          <span><span className="block text-sm text-on-night">Want to own your car?</span><span className="display text-3xl">Lease to own</span></span>
          <ArrowRight className="size-6 text-volt transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
        <Link href="/lease-a-vehicle#apply" className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-white p-8">
          <span><span className="block text-sm text-muted">Want to drive?</span><span className="display text-3xl">Apply to drive</span></span>
          <ArrowRight className="size-6 text-forest transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
        <Link href="/invest#register" className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-white p-8">
          <span><span className="block text-sm text-muted">Want to invest?</span><span className="display text-3xl">Register interest</span></span>
          <ArrowRight className="size-6 text-forest transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </Container>
  );
}

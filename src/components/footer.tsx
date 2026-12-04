import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonClass, Container, Logo } from "@/components/ui";
import { site } from "@/lib/site";

type FooterLink = { href: string | null; label: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Drive",
    links: [
      { href: "/lease-a-vehicle", label: "Lease a vehicle" },
      { href: "/lease-a-vehicle#plans", label: "Plans" },
      { href: "/lease-to-own", label: "Lease to own" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Invest",
    links: [
      { href: "/invest", label: "How investing works" },
      { href: "/invest#register", label: "Register interest" },
      { href: site.appUrl, label: "Investor log in" },
      { href: "/about", label: "About us" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: `mailto:${site.email}`, label: site.email },
      { href: site.phoneHref, label: site.phone },
      { href: site.whatsapp, label: "Chat on WhatsApp", external: true },
      { href: null, label: site.address },
      { href: null, label: site.hours },
    ],
  },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

const linkClass = "text-on-night transition-colors hover:text-white";

function FooterItem({ link }: { link: FooterLink }) {
  if (!link.href) return <span className="text-on-night">{link.label}</span>;
  if (link.external || !link.href.startsWith("/")) {
    return (
      <a href={link.href} className={linkClass} {...(link.external && { target: "_blank", rel: "noopener" })}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <Container className="pt-16 pb-24 lg:pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex max-w-[360px] flex-col items-start gap-5">
            <Logo height={72} />
            <p className="leading-relaxed text-on-night">Electric cars for Nairobi&apos;s ride-hailing drivers, funded by Kenyan investors.</p>
            <Link href="/lease-a-vehicle#apply" className={buttonClass("primary", "md", "mt-1")}>
              Apply to drive
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:contents">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className={col.title === "Contact" ? "col-span-2 sm:col-span-1" : undefined}>
                <h2 className="mb-5 text-xs font-semibold tracking-[0.16em] uppercase">{col.title}</h2>
                <ul className="flex flex-col gap-3">
                  {col.links
                    .filter((l) => l.href !== null || col.title === "Contact")
                    .map((l) => (
                      <li key={l.label}>
                        <FooterItem link={l} />
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div aria-hidden className="@container mt-16 border-y border-white/10 py-10 sm:py-14 select-none">
          <p className="display flex items-baseline justify-center leading-[0.8] whitespace-nowrap text-[25cqw] text-white/[0.07] uppercase">
            Joe Wa EV
            <span className="ml-[0.04em] inline-block size-[0.17em] rounded-[0.03em] bg-volt" />
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-sm text-on-night-soft lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <span>© {new Date().getFullYear()} Joe Wa EV. All rights reserved.</span>
            <span>Your data is handled under the Kenya Data Protection Act, 2019.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="underline underline-offset-4 hover:text-white">
                {l.label}
              </Link>
            ))}
            <span>
              Built by{" "}
              <a
                href="https://www.chesogori.com/?utm_source=joewaev&utm_medium=referral&utm_campaign=footer_credit"
                target="_blank"
                rel="noopener"
                className="font-medium text-on-night underline-offset-4 hover:text-white hover:underline"
              >
                Chesogori Studio
              </a>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

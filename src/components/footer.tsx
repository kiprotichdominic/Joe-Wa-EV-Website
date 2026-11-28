import Link from "next/link";

import { Container, Logo } from "@/components/ui";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Lease a vehicle",
    links: [
      { href: "/lease-a-vehicle#plans", label: "Plans" },
      { href: "/lease-a-vehicle#apply", label: "Apply" },
      { href: site.appUrl, label: "Driver app" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Invest",
    links: [
      { href: "/invest", label: "How it works" },
      { href: "/invest#register", label: "Register interest" },
      { href: site.appUrl, label: "Investor log in" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <Container className="flex flex-col gap-14 pt-16 pb-24 lg:pb-10">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="flex max-w-[340px] flex-[1_1_280px] flex-col gap-4">
            <Logo height={84} />
            <p className="leading-relaxed text-on-night">
              Electric cars for Nairobi&apos;s ride-hailing drivers, funded by Kenyan investors.
            </p>
            <p className="leading-loose text-on-night">
              {site.address}
              <br />
              <a href={site.phoneHref} className="hover:text-white">{site.phone}</a> ·{" "}
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col">
              <h2 className="mb-2 font-semibold">{col.title}</h2>
              {col.links.filter((l): l is { href: string; label: string } => !!l.href).map((l) => (
                <Link key={l.label} href={l.href} className="leading-[2.1] text-on-night hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}

          <div className="flex flex-[0_1_280px] flex-col gap-2.5 rounded-[20px] border border-white/15 bg-white/5 p-6">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-volt uppercase">Already driving? Pay here</span>
            <div className="flex justify-between gap-3">
              <span className="text-on-night">Paybill</span>
              <strong className="tabular">{site.paybill}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-on-night">Account</span>
              <strong>{site.accountPrefix}RegNo</strong>
            </div>
            {site.appUrl && (
              <a href={site.appUrl} className="font-semibold text-volt hover:underline">
                Or pay in the driver app
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-sm text-on-night-soft">
          <span>© {new Date().getFullYear()} Joe Wa EV</span>
          <span>Your data is handled under the Kenya Data Protection Act, 2019.</span>
          <span>
            Built by{" "}
            <a href="https://chesogori.com/" target="_blank" rel="noopener" className="font-medium text-on-night underline-offset-4 hover:text-white hover:underline">
              Chesogori Studio
            </a>
          </span>
        </div>
      </Container>
    </footer>
  );
}

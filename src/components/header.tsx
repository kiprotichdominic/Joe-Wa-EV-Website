"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Container, Logo, buttonClass } from "@/components/ui";
import { nav } from "@/lib/site";

function NavBadge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-volt px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wide text-night uppercase">{children}</span>;
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isInvest = pathname.startsWith("/invest");
  const cta = isInvest ? { href: "/invest#register", label: "Register interest" } : { href: "/lease-a-vehicle#apply", label: "Apply to drive" };

  return (
    <header className="sticky top-0 z-40 border-b border-night-line bg-night text-white">
      <Container className="flex min-h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Joe Wa EV home" className="shrink-0">
          <Logo height={48} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-1.5 text-[15px] font-medium transition-colors hover:text-volt ${active ? "text-volt" : "text-white/90"}`}
              >
                {item.label}
                {item.badge && <NavBadge>{item.badge}</NavBadge>}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link href={cta.href} className={buttonClass("primary")}>
            {cta.label}
          </Link>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-xl border border-white/20 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-night-line lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex min-h-12 items-center gap-2 text-lg font-medium hover:text-volt">
                {item.label}
                {item.badge && <NavBadge>{item.badge}</NavBadge>}
              </Link>
            ))}
            <Link href={cta.href} className={buttonClass("primary", "lg", "mt-3")}>
              {cta.label}
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}

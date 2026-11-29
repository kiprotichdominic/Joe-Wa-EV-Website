import Link from "next/link";

import { Container } from "@/components/ui";
import { legal, legalComplete, site } from "@/lib/site";

// Shared layout for /privacy and /terms.
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Container className="max-w-[720px] py-16 sm:py-20">
      <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-ink-soft [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
        {!legalComplete && (
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Draft for Joe Wa EV&apos;s review: not yet final. The yellow &quot;to be confirmed&quot; items are answered in the{" "}
            <Link href="/launch-questions" className="font-semibold underline">questions before launch</Link>.
          </p>
        )}
        <h1 className="display text-5xl text-ink">{title}</h1>
        <p className="text-sm text-muted">Last updated: {legal.updated}</p>
        {children}
      </div>
    </Container>
  );
}

// A company fact, or a visible marker while it is unconfirmed.
export function Fact({ value }: { value: string | number | null }) {
  if (value !== null) return <>{value}</>;
  return <span className="rounded bg-amber-100 px-1.5 text-amber-900">to be confirmed</span>;
}

export function ContactLines() {
  return (
    <p>
      <Fact value={legal.name} />
      <br />
      <Fact value={legal.registeredAddress} />
      <br />
      Email: <a href={`mailto:${site.email}`} className="font-semibold text-forest underline">{site.email}</a>
      <br />
      Phone: <a href={site.phoneHref} className="font-semibold text-forest underline">{site.phone}</a>
    </p>
  );
}

import type { Metadata } from "next";

import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Joe Wa EV uses your details.",
  alternates: { canonical: "/privacy" },
};

// Same text as the dashboard's /privacy (version 2026-11-draft, see lib/leads.ts).
// DRAFT: to be reviewed and approved by Joe Wa EV before go-live (SPEC Q8, Q10).
export default function PrivacyPage() {
  return (
    <Container className="max-w-[720px] py-16 sm:py-20">
      <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-ink-soft">
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">Draft for Joe Wa EV&apos;s review: not yet the final notice.</p>
        <h1 className="display text-5xl text-ink">Privacy notice</h1>
        <p>
          Joe Wa EV collects only the details needed to contact you about leasing or investing: your name, phone, email (investors), ID number, area and
          answers about your plan.
        </p>
        <p>
          We use them only to call you about your enquiry. We do not sell or share them. If you do not become a driver or investor, we delete them 12 months
          after you send the form.
        </p>
        <p>You can ask us to show, correct or delete your details at any time, as the Kenya Data Protection Act 2019 allows.</p>
        <p>
          To make a request, email <a href={`mailto:${site.email}`} className="font-semibold text-forest underline">{site.email}</a> or call{" "}
          <a href={site.phoneHref} className="font-semibold text-forest underline">{site.phone}</a>.
        </p>
      </div>
    </Container>
  );
}

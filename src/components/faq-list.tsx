import { Plus } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import type { Faq } from "@/lib/content";

// Native <details> needs no JavaScript and works with keyboards and screen readers.
export function FaqList({ faqs, schema = false }: { faqs: Faq[]; schema?: boolean }) {
  return (
    <div className="border-b border-line">
      {faqs.map((f, i) => (
        <details key={f.q} className="group border-t border-line" open={i === 0}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="size-6 shrink-0 text-forest transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-[640px] pb-6 text-[17px] leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </div>
  );
}

import { readFileSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui";
import { legalComplete } from "@/lib/site";

// Review page for Joe Wa EV: renders docs/launch-questions.md, the single source.
// Hidden from search and the sitemap, and gone (404) once the legal facts are filled in.
export const metadata: Metadata = {
  title: "Questions before launch",
  robots: { index: false, follow: false },
};

// Just enough Markdown for that file: headings, paragraphs, lists, "> Answer:" lines, rules, **bold** and _italic_.
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="text-ink">{part.slice(2, -2)}</strong>;
    if (part.startsWith("_") && part.endsWith("_") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function render(md: string) {
  const blocks = md.trim().split(/\n\s*\n/);
  return blocks.map((block, i) => {
    const lines = block.split("\n");
    const first = lines[0];
    if (first.startsWith("# ")) return <h1 key={i} className="display text-5xl text-ink">{first.slice(2)}</h1>;
    if (first.startsWith("## ")) return <h2 key={i} className="mt-8 border-t border-line pt-8 text-2xl font-semibold text-ink">{first.slice(3)}</h2>;
    if (first.trim() === "---") return <hr key={i} className="border-line" />;
    if (first.startsWith("> ")) {
      return (
        <p key={i} className="rounded-xl border border-dashed border-line bg-white px-4 py-3 text-sm text-muted">
          {first.slice(2)}
        </p>
      );
    }
    if (lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={i} className="flex list-disc flex-col gap-2 pl-6">
          {lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}
        </ul>
      );
    }
    // A bold first line followed by text is a question with its explanation.
    const [head, ...rest] = lines;
    const isQuestion = head.startsWith("**") && head.endsWith("**");
    return (
      <div key={i} className="flex flex-col gap-1.5">
        <p className={isQuestion ? "text-lg" : undefined}>{inline(head)}</p>
        {rest.length > 0 && (
          <>
            {rest.filter((l) => l.startsWith("- ")).length === rest.length ? (
              <ul className="flex list-disc flex-col gap-2 pl-6">
                {rest.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}
              </ul>
            ) : (
              <p>{inline(rest.join(" "))}</p>
            )}
          </>
        )}
      </div>
    );
  });
}

export default function LaunchQuestionsPage() {
  if (legalComplete) notFound();
  // A missing file must not fail the whole build: the page just 404s.
  let md: string;
  try {
    md = readFileSync(path.join(process.cwd(), "docs/launch-questions.md"), "utf8");
  } catch {
    notFound();
  }
  return (
    <Container className="max-w-[760px] py-16 sm:py-20">
      <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-ink-soft">{render(md)}</div>
    </Container>
  );
}

import Link from "next/link";

import { Container, buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-6 py-24">
      <span className="display text-[120px] leading-none text-forest">404</span>
      <h1 className="display text-5xl">This road doesn&apos;t go anywhere.</h1>
      <p className="text-lg text-ink-soft">The page you&apos;re looking for has moved or never existed.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("primary")}>Back to home</Link>
        <Link href="/drive" className={buttonClass("outline")}>See driver plans</Link>
      </div>
    </Container>
  );
}

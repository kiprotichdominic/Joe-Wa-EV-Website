import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

import { Container, buttonClass } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { type Step } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

// Hero visual: two Joe Wa EV videos, the second set lower.
// Phones get one, as two would be too narrow to watch.
export type HeroVideo = { preview: string; full: string; poster: string; label: string; name: string };

const homeVideos: [HeroVideo, HeroVideo] = [
  { preview: "/hero-preview.mp4", full: "/joe_wa_ev_video.mp4", poster: "/hero-poster.jpg", label: "Joe Wa EV introduces its electric cars", name: "hero" },
  { preview: "/fleet-preview.mp4", full: "/joe_wa_ev_video_3.mp4", poster: "/fleet-poster.jpg", label: "A walk along the Joe Wa EV fleet", name: "hero-fleet" },
];

const cardShadow = "shadow-[0_24px_48px_-20px_rgba(17,24,20,0.45)] sm:w-[230px] lg:w-[220px] xl:w-[260px]";

export function HeroVisual({ videos = homeVideos }: { videos?: [HeroVideo, HeroVideo] }) {
  const [first, second] = videos;
  return (
    <div className="flex items-start justify-center gap-4 sm:gap-6">
      <VideoCard {...first} cta="Watch" className={`w-[260px] ${cardShadow}`} />
      <VideoCard {...second} cta="Watch" className={`mt-16 hidden sm:block ${cardShadow}`} />
    </div>
  );
}

export function StepGrid({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex min-h-[220px] flex-col gap-4 rounded-3xl border border-line bg-white p-7">
          <span className="display text-[44px] leading-none text-forest">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="leading-relaxed text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  whatsappText,
}: {
  title: string;
  body: string;
  primary: { href: string; label: string };
  whatsappText: string;
}) {
  return (
    <Container className="pb-20 lg:pb-28">
      <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[32px] bg-night px-7 py-14 sm:px-14 sm:py-[72px]">
        <Zap className="absolute -top-20 right-[20%] size-[360px] text-volt/[0.08]" fill="currentColor" strokeWidth={0} aria-hidden />
        <div className="relative flex flex-col gap-3">
          <h2 className="display text-[44px] leading-none text-white sm:text-[60px]">{title}</h2>
          <p className="text-lg text-on-night">{body}</p>
        </div>
        <div className="relative grid w-full gap-3 sm:flex sm:w-auto sm:flex-wrap">
          <Link href={primary.href} className={buttonClass("primary", "lg")}>
            {primary.label}
            <ArrowRight className="size-[18px]" aria-hidden />
          </Link>
          <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-light", "lg")}>
            <WhatsAppIcon className="size-5" strokeWidth={1.75} aria-hidden />
            WhatsApp us
          </a>
        </div>
      </div>
    </Container>
  );
}

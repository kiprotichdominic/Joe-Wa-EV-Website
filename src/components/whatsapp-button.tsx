"use client";

import { usePathname } from "next/navigation";

import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { track } from "@/lib/track";
import { whatsappLink } from "@/lib/site";

const messages: Record<string, string> = {
  "/invest": "Hi Joe Wa EV, I'd like to know more about investing in an EV.",
  "/lease-a-vehicle": "Hi Joe Wa EV, I'd like to drive one of your EVs.",
  "/lease-to-own": "Hi Joe Wa EV, I saw your lease-to-own offer and I'd like to drive.",
};

export function WhatsAppButton() {
  const pathname = usePathname();
  const text = messages[pathname] ?? "Hi Joe Wa EV, I have a question.";
  // On the Drive and lease-to-own pages the phone gets a sticky Apply bar, so the button sits above it.
  const lift = pathname === "/lease-a-vehicle" || pathname === "/lease-to-own" ? "bottom-24 lg:bottom-6" : "bottom-6";

  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => track("whatsapp_click", { page: pathname })}
      className={`fixed right-4 z-30 flex size-14 items-center justify-center rounded-full bg-volt text-night shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 sm:right-6 ${lift}`}
    >
      <WhatsAppIcon className="size-7" strokeWidth={1.75} aria-hidden />
    </a>
  );
}

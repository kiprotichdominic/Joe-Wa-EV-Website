"use client";

import { Play } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { track } from "@/lib/track";

type Props = {
  preview: string; // short, silent loop (a few hundred KB)
  full: string; // the full video with sound, loaded only on tap
  poster: string;
  label: string; // what the video is, for the play button and screen readers
  name: string; // analytics id
  cta?: string; // play button text; keep it short on narrow cards
  className?: string;
};

// Plays a light silent loop until someone taps, then swaps in the full video
// with sound and controls. No autoplay for reduced motion or data saver.
// Only one video plays with sound at a time: starting one pauses the others.
const SOUND_EVENT = "videocard:sound";
export function VideoCard({ preview, full, poster, label, name, cta = "Watch with sound", className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const id = useId();

  // Once this video has sound, tell the others whenever it (re)starts,
  // and pause it whenever another one starts.
  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;
    const announce = () => window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: id }));
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) video.pause();
    };
    video.addEventListener("play", announce);
    window.addEventListener(SOUND_EVENT, onOther);
    return () => {
      video.removeEventListener("play", announce);
      window.removeEventListener(SOUND_EVENT, onOther);
    };
  }, [playing, id]);

  useEffect(() => {
    const video = ref.current;
    if (!video || playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!reduced && !saveData) video.play().catch(() => {});
  }, [playing]);

  function start() {
    const video = ref.current;
    if (!video) return;
    setPlaying(true);
    video.src = full;
    video.muted = false;
    video.loop = false;
    video.controls = true;
    video.play().catch(() => {});
    window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: id }));
    track("video_play", { video: name });
  }

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[28px] bg-night ${className}`}>
      <video
        ref={ref}
        src={preview}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="size-full object-cover"
      />
      {!playing && (
        <button
          type="button"
          onClick={start}
          className="absolute inset-x-3 bottom-3 flex min-h-12 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-volt px-5 font-semibold text-night shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors hover:bg-volt-hover"
        >
          <Play className="size-5" fill="currentColor" aria-hidden />
          <span>
            {cta}<span className="sr-only">{cta.includes("sound") ? "" : " with sound"}: {label}</span>
          </span>
        </button>
      )}
    </div>
  );
}

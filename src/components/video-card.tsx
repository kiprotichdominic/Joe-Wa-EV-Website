"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { track } from "@/lib/track";

type Props = {
  preview: string; // short, silent loop (a few hundred KB)
  full: string; // the full video with sound, loaded only on tap
  poster: string;
  label: string; // what the video is, for the play button and screen readers
  name: string; // analytics id
  className?: string;
};

// Plays a light silent loop until someone taps, then swaps in the full video
// with sound and controls. No autoplay for reduced motion or data saver.
export function VideoCard({ preview, full, poster, label, name, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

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
          className="absolute inset-x-4 bottom-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-volt px-5 font-semibold text-night shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors hover:bg-volt-hover"
        >
          <Play className="size-5" fill="currentColor" aria-hidden />
          <span>
            Watch with sound<span className="sr-only">: {label}</span>
          </span>
        </button>
      )}
    </div>
  );
}

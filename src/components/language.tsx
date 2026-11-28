"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

import type { Lang } from "@/components/drive/driver-form-copy";
import { track } from "@/lib/track";

const LANG_KEY = "jwe-lang";

type LanguageState = { lang: Lang; setLang: (next: Lang) => void; ready: boolean };

const LanguageContext = createContext<LanguageState>({ lang: "en", setLang: () => {}, ready: false });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  // Read ?lang= (QR flyers) or the saved choice after mount so pages stay static.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch {}
    setLangState(fromUrl === "sw" || fromUrl === "en" ? fromUrl : saved === "sw" ? "sw" : "en");
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "sw" ? "sw" : "en-KE";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
    track("language", { lang: next, path: window.location.pathname });
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang, ready }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  return (
    <div role="group" aria-label="Language / Lugha" className={`flex shrink-0 rounded-full border border-white/20 bg-white/5 p-1 ${className}`}>
      {(["en", "sw"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`min-h-9 rounded-full px-3.5 text-sm font-semibold transition-colors ${lang === l ? "bg-volt text-night" : "text-white/80 hover:text-white"}`}
        >
          {l === "en" ? "EN" : "SW"}
          <span className="sr-only">{l === "en" ? " English" : " Kiswahili"}</span>
        </button>
      ))}
    </div>
  );
}

"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type { Lang } from "@/components/drive/driver-form-copy";

type LanguageState = { lang: Lang; ready: boolean };

const LanguageContext = createContext<LanguageState>({ lang: "en", ready: false });

// No visible switcher: Swahili is only reached through ?lang=sw links (e.g. QR flyers).
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LanguageState>({ lang: "en", ready: false });

  // Read ?lang= after mount so pages stay static.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    setState({ lang: fromUrl === "sw" ? "sw" : "en", ready: true });
  }, []);

  useEffect(() => {
    document.documentElement.lang = state.lang === "sw" ? "sw" : "en-KE";
  }, [state.lang]);

  return <LanguageContext.Provider value={state}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

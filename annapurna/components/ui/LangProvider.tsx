"use client";

import { createContext, useContext } from "react";
import { getDictionary, type Dictionary, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>("ne");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): { lang: Lang; t: Dictionary } {
  const lang = useContext(LangContext);
  return { lang, t: getDictionary(lang) };
}

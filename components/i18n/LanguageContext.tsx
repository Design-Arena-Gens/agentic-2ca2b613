"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations, type Lang } from "./translations";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof (typeof translations)["fr"]) => string;
  dir: "ltr" | "rtl";
};

const LanguageCtx = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("dinim3ak.lang") as Lang | null) : null;
    if (saved === "fr" || saved === "ar") setLang(saved);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("dinim3ak.lang", lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, [lang]);

  const value = useMemo<Ctx>(() => {
    return {
      lang,
      setLang,
      t: (key) => translations[lang][key] ?? String(key),
      dir: lang === "ar" ? "rtl" : "ltr"
    };
  }, [lang]);

  return <LanguageCtx.Provider value={value}>{children}</LanguageCtx.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageCtx);
  if (!ctx) throw new Error("LanguageProvider missing");
  return ctx;
}


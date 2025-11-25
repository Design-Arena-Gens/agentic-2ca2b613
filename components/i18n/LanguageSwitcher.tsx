"use client";
import { useLanguage } from "./LanguageContext";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-1">
      <button
        className={`px-2 py-1 rounded ${lang === "fr" ? "bg-primary-600 text-white" : "border"}`}
        onClick={() => setLang("fr")}
        aria-label="Fran?ais"
      >
        FR
      </button>
      <button
        className={`px-2 py-1 rounded ${lang === "ar" ? "bg-primary-600 text-white" : "border"}`}
        onClick={() => setLang("ar")}
        aria-label="???????"
      >
        AR
      </button>
    </div>
  );
}


"use client";
import { useLanguage } from "./LanguageContext";

export function useTranslations() {
  const { t } = useLanguage();
  return t;
}


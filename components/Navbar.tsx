"use client";
import Link from "next/link";
import { CarFront } from "lucide-react";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useTranslations } from "@/components/i18n/useTranslations";

export function Navbar() {
  const t = useTranslations();
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <CarFront className="text-primary-600" />
          <span>Dinim3ak</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link className="text-sm hover:underline" href="/rider/request">
            {t("nav.request")}
          </Link>
          <Link className="text-sm hover:underline" href="/driver/board">
            {t("nav.driver")}
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}


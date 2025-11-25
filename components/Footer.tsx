"use client";
import Link from "next/link";
import { useTranslations } from "@/components/i18n/useTranslations";

export function Footer() {
  const t = useTranslations();
  return (
    <footer className="border-t border-slate-200">
      <div className="container mx-auto px-4 py-8 text-sm text-slate-600 flex flex-col md:flex-row gap-3 items-center justify-between">
        <p>? {new Date().getFullYear()} Dinim3ak</p>
        <nav className="flex gap-4">
          <Link href="/rider/request" className="hover:underline">
            {t("nav.request")}
          </Link>
          <Link href="/driver/board" className="hover:underline">
            {t("nav.driver")}
          </Link>
        </nav>
      </div>
    </footer>
  );
}


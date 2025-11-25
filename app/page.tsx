"use client";
import Link from "next/link";
import { ButtonLink } from "@/components/primitives/ButtonLink";
import { Car, HandCoins, Shield, Sparkles } from "lucide-react";
import { useTranslations } from "@/components/i18n/useTranslations";

export default function HomePage() {
  const t = useTranslations();
  return (
    <div className="relative">
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Dinim3ak
              <span className="text-primary-600"> ? VTC Alg?rie</span>
            </h1>
            <p className="mt-4 text-lg text-slate-700">
              {t("hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/rider/request" variant="primary">
                {t("cta.requestRide")}
              </ButtonLink>
              <ButtonLink href="/driver/board" variant="ghost">
                {t("cta.driverBoard")}
              </ButtonLink>
            </div>
            <div className="mt-6 text-sm text-slate-500">
              {t("hero.disclaimer")}
            </div>
          </div>
          <div className="relative rounded-2xl bg-gradient-to-br from-primary-50 to-emerald-50 p-8 border border-slate-200">
            <div className="grid grid-cols-2 gap-6">
              <Feature
                icon={<HandCoins className="text-primary-600" />}
                title={t("feature.negotiate.title")}
                desc={t("feature.negotiate.desc")}
              />
              <Feature
                icon={<Car className="text-primary-600" />}
                title={t("feature.fast.title")}
                desc={t("feature.fast.desc")}
              />
              <Feature
                icon={<Shield className="text-primary-600" />}
                title={t("feature.safe.title")}
                desc={t("feature.safe.desc")}
              />
              <Feature
                icon={<Sparkles className="text-primary-600" />}
                title={t("feature.simple.title")}
                desc={t("feature.simple.desc")}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <h2 className="text-2xl font-semibold">{t("how.title")}</h2>
          <ol className="mt-6 grid md:grid-cols-3 gap-6 text-slate-700">
            <li className="p-5 rounded-lg bg-white border">
              <p className="font-medium">1. {t("how.step1")}</p>
            </li>
            <li className="p-5 rounded-lg bg-white border">
              <p className="font-medium">2. {t("how.step2")}</p>
            </li>
            <li className="p-5 rounded-lg bg-white border">
              <p className="font-medium">3. {t("how.step3")}</p>
            </li>
          </ol>
          <div className="mt-8">
            <Link
              className="text-primary-700 hover:underline font-medium"
              href="/rider/request"
            >
              {t("how.getStarted")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Feature({
  icon,
  title,
  desc
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="h-10 w-10 rounded-lg bg-white border flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-slate-600">{desc}</p>
      </div>
    </div>
  );
}


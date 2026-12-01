"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      <div className="relative lg:min-h-[46rem] overflow-hidden">
        <div className="hidden lg:block absolute inset-0">
          <Image
            src="/remy-hero.png"
            alt={t("home.heroAlt")}
            fill
            priority
            className="object-contain object-right"
          />
        </div>

        <section className="relative z-10 w-full py-10 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-xl xl:max-w-[38rem]">
              <h1 className="max-[380px]:text-2xl text-3xl sm:text-4xl xl:text-[2.5rem] font-bold text-black leading-tight">
                {t("home.title")}
              </h1>

              <div className="mt-6">
                <p className="font-semibold text-xl md:text-2xl text-black">Remy Bate Mbu</p>

                <p className="mt-3 font-semibold text-lg md:text-xl bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                  {t("home.role")}
                </p>

                <div className="mt-5 space-y-4 text-black text-lg md:text-xl font-medium leading-relaxed">
                  <p>{t("home.line1")}</p>
                  <p>{t("home.location")}</p>
                </div>
              </div>

              <div className="flex gap-4 pt-8 flex-wrap">
                <Link
                  href="/projects"
                  className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg transition"
                >
                  {t("home.viewProjects")}
                </Link>

                <Link
                  href="/contact"
                  className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg transition"
                >
                  {t("home.contactMe")}
                </Link>
              </div>
            </div>

            <div className="mt-8 flex justify-center lg:hidden">
              <Image
                src="/remy-hero.png"
                alt={t("home.heroAlt")}
                width={350}
                height={400}
                className="object-contain w-full max-w-sm h-auto"
              />
            </div>
          </div>
        </section>
      </div>

      <section className="relative z-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-14 md:pb-20">
          <div className="max-w-3xl space-y-4 text-gray-800 text-base md:text-lg leading-8">
            <p>{t("home.skills")}</p>
            <p>{t("home.tools")}</p>
            <p>{t("home.approach")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

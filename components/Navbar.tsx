"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const navItems = [
  { href: "/", labelKey: "nav.landing" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/projects", labelKey: "nav.projects" },
  { href: "/resume", labelKey: "nav.resume" },
  { href: "/contact", labelKey: "nav.contact" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() ?? "";
  const { locale, setLocale, t } = useLanguage();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    const current =
      pathname.length > 1 && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;

    if (href === "/") {
      return current === "/";
    }

    return current === href || current.startsWith(`${href}/`);
  };

  const LangToggle = ({ className = "" }: { className?: string }) => (
    <div
      className={`flex rounded-lg border border-gray-200 overflow-hidden shadow-sm ${className}`}
      role="group"
      aria-label={t("nav.langGroup")}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        title={t("nav.langTitleEn")}
        aria-pressed={locale === "en"}
        className={`flex-1 lg:flex-initial px-2.5 py-2 min-w-[2.5rem] text-sm font-semibold transition ${
          locale === "en"
            ? "bg-violet-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        {t("nav.langEnglish")}
      </button>
      <button
        type="button"
        onClick={() => setLocale("de")}
        title={t("nav.langTitleDe")}
        aria-pressed={locale === "de"}
        className={`flex-1 lg:flex-initial px-2.5 py-2 min-w-[2.5rem] text-sm font-semibold transition border-l border-gray-200 ${
          locale === "de"
            ? "bg-violet-600 text-white"
            : "bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        {t("nav.langGerman")}
      </button>
    </div>
  );

  return (
    <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-black"
            onClick={closeMenu}
          >
            Remy<span className="text-violet-600">Dev</span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`pb-1 font-medium transition-all duration-200 border-b-2 ${
                    active
                      ? "text-purple-600 border-purple-600"
                      : "text-gray-700 border-transparent hover:text-purple-600 hover:border-purple-600"
                  }`}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-lg font-semibold transition"
              >
                {t("nav.hireMe")}
              </Link>
              <LangToggle />
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={t("nav.toggleMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 rounded-lg border border-gray-300 bg-white shadow-sm"
          >
            <span
              className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-gray-800 my-1 transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div id="mobile-navigation" className="lg:hidden pb-4">
            <nav
              className="flex flex-col gap-1 bg-white rounded-xl border border-gray-200 shadow-md p-4"
              aria-label="Main navigation"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`block py-2 pl-3 font-medium transition-all duration-200 border-l-4 ${
                      active
                        ? "text-purple-600 border-purple-600 bg-purple-50"
                        : "text-gray-700 border-transparent hover:text-purple-600 hover:border-purple-600"
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                );
              })}

              <div className="mt-2 flex flex-col gap-3">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-3 rounded-lg font-semibold text-center transition"
                >
                  {t("nav.hireMe")}
                </Link>
                <LangToggle className="w-full" />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

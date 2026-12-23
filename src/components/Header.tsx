"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { homeSection, ROUTES } from "@/config/routes";
import { LOCALES } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/LocaleProvider";
import { useTheme } from "@/theme/theme";
import { buttonPrimary, ICON_STROKE, Logo } from "./ui";

export const SECTION_IDS = {
  features: "fitur",
  howItWorks: "cara-kerja",
  audience: "untuk-siapa",
  pricing: "harga",
  demo: "contoh-laporan",
  faq: "faq",
} as const;

function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div role="group" aria-label={t.nav.languageLabel} className="flex rounded-full bg-surface p-1 shadow-soft">
      {LOCALES.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={`min-h-11 min-w-11 rounded-full px-3 text-base font-semibold transition ${
              active ? "bg-accent text-on-accent" : "text-muted hover:text-text"
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();
  const isDark = theme === "dark";
  const Icon = isDark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.nav.themeToLight : t.nav.themeToDark}
      className="inline-flex size-12 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-text"
    >
      <Icon aria-hidden="true" size={22} strokeWidth={ICON_STROKE} />
    </button>
  );
}

export function Header() {
  const { t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: homeSection(SECTION_IDS.features), label: t.nav.features },
    { href: homeSection(SECTION_IDS.howItWorks), label: t.nav.howItWorks },
    { href: homeSection(SECTION_IDS.audience), label: t.nav.audience },
    { href: homeSection(SECTION_IDS.pricing), label: t.nav.pricing },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-on-accent"
      >
        {t.nav.skipToContent}
      </a>
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <a href={ROUTES.home} className="mr-auto inline-flex min-h-12 items-center" aria-label="CareLog">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-12 items-center rounded-full px-4 text-base font-medium text-muted transition hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <LanguageToggle />
        <ThemeToggle />
        <div className="hidden md:block">
          <a href={homeSection(SECTION_IDS.pricing)} className={buttonPrimary}>
            {t.nav.cta}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="inline-flex size-12 items-center justify-center rounded-full text-text lg:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" size={24} strokeWidth={ICON_STROKE} />
          ) : (
            <Menu aria-hidden="true" size={24} strokeWidth={ICON_STROKE} />
          )}
        </button>
      </nav>

      {menuOpen ? (
        <div id="mobile-menu" className="mx-4 mb-4 rounded-card bg-surface p-4 shadow-soft lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="flex min-h-14 items-center rounded-entry px-4 text-base font-medium text-text hover:bg-accent-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex px-1 md:hidden">
            <div className="grow md:hidden">
              <a href={homeSection(SECTION_IDS.pricing)} onClick={close} className={`${buttonPrimary} w-full`}>
                {t.nav.cta}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

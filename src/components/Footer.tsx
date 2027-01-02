"use client";

import Link from "next/link";
import { PLACEHOLDERS } from "@/config/placeholders";
import { SUPPORT_EMAIL } from "@/config/site";
import { homeSection, ROUTES } from "@/config/routes";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { Logo } from "./ui";

const linkClass = "inline-flex min-h-11 items-center text-base text-muted transition hover:text-accent";

export function Footer({ year }: { year: number }) {
  const { t } = useLocale();

  const productLinks = [
    { href: homeSection(SECTION_IDS.features), label: t.nav.features },
    { href: homeSection(SECTION_IDS.howItWorks), label: t.nav.howItWorks },
    { href: homeSection(SECTION_IDS.audience), label: t.nav.audience },
    { href: homeSection(SECTION_IDS.pricing), label: t.nav.pricing },
  ];
  const legalLinks = [
    { href: ROUTES.privacy, label: t.footer.privacy },
    { href: ROUTES.terms, label: t.footer.terms },
  ];

  return (
    <footer className="bg-bg-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[2fr_1fr_1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-base text-muted">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.footer.product}>
          <h2 className="text-base font-semibold">{t.footer.product}</h2>
          <ul className="mt-2">
            {productLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold">{t.footer.company}</h2>
          <address className="mt-3 flex flex-col gap-2 text-base text-muted not-italic">
            <span>{PLACEHOLDERS.companyName}</span>
            <span>{PLACEHOLDERS.companyAddress}</span>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className={`${linkClass} w-fit underline decoration-1 underline-offset-4`}
            >
              {SUPPORT_EMAIL}
            </a>
          </address>
        </div>
        <nav aria-label={t.footer.legal}>
          <h2 className="text-base font-semibold">{t.footer.legal}</h2>
          <ul className="mt-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl border-t border-border px-4 py-6 sm:px-6">
        <p className="text-base text-muted">{t.footer.rights(year)}</p>
      </div>
    </footer>
  );
}

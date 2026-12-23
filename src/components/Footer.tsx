"use client";

import { PLACEHOLDERS } from "@/config/placeholders";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { Logo } from "./ui";

const linkClass = "inline-flex min-h-11 items-center text-base text-muted transition hover:text-accent";

export function Footer({ year }: { year: number }) {
  const { t } = useLocale();

  const productLinks = [
    { href: `#${SECTION_IDS.features}`, label: t.nav.features },
    { href: `#${SECTION_IDS.howItWorks}`, label: t.nav.howItWorks },
    { href: `#${SECTION_IDS.audience}`, label: t.nav.audience },
    { href: `#${SECTION_IDS.pricing}`, label: t.nav.pricing },
  ];
  // Legal pages are not written yet; listed as "soon" instead of linking to a 404.
  const legalItems = [t.footer.privacy, t.footer.terms];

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
            <span>{PLACEHOLDERS.supportEmail}</span>
          </address>
        </div>
        <div>
          <h2 className="text-base font-semibold">{t.footer.legal}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {legalItems.map((label) => (
              <li key={label} className="text-base text-muted">
                {label} · {t.footer.soon}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-border px-4 py-6 sm:px-6">
        <p className="text-base text-muted">{t.footer.rights(year)}</p>
      </div>
    </footer>
  );
}

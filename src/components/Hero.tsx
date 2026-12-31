"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Entry } from "./Entry";
import { SECTION_IDS } from "./Header";
import { buttonPrimary, buttonSecondary, ICON_STROKE, SampleLabel } from "./ui";

const HERO_ENTRY_COUNT = 3;

/** The finished daily report a parent reads: the product's outcome, shown first. */
function SampleReport() {
  const { t } = useLocale();
  // The three latest entries are enough to show the report; the demo below has the full day.
  const entries = t.seedEntries.slice(0, HERO_ENTRY_COUNT);

  return (
    <figure className="min-w-0">
      <figcaption className="mb-3">
        <SampleLabel>{t.hero.sampleLabel}</SampleLabel>
      </figcaption>
      <div className="overflow-hidden rounded-summary border border-border bg-surface shadow-[0_24px_60px_-24px_rgb(52_72_59/0.28)]">
        <div className="flex items-center gap-4 bg-hl-soft px-4 py-4 sm:px-6">
          <span
            aria-hidden="true"
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-surface font-heading text-lg font-bold text-hl-ink ring-3 ring-hl ring-offset-2 ring-offset-hl-soft"
          >
            {t.demo.recipientName.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-lg font-bold text-hl-ink">{t.demo.recipientName}</p>
            <p className="text-base text-hl-ink">{t.demo.recipientMeta}</p>
          </div>
          <p className="text-right text-base text-hl-ink">
            {t.demo.today}
            <br />
            <span className="font-semibold">{t.demo.totalEntries(t.seedEntries.length)}</span>
          </p>
        </div>

        <div className="p-4 sm:p-6">
          <ol className="flex flex-col gap-2">
            {entries.map((entry) => (
              <li key={`${entry.time}-${entry.category}`}>
                <Entry entry={entry} categoryLabel={t.categories[entry.category]} roleLabel={t.roles[entry.role]} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}

export function Hero() {
  const { t } = useLocale();
  return (
    <section id="top" aria-labelledby="hero-title" className="band-base">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:items-center lg:gap-16 lg:pt-14 lg:pb-24">
        <div>
          <h1
            id="hero-title"
            className="text-[34px] leading-[1.1] font-bold tracking-tight text-balance sm:text-[46px] lg:text-[48px] lg:leading-[1.05] xl:text-[58px]"
          >
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-lg text-base text-pretty text-muted sm:text-lg">{t.hero.lead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={`#${SECTION_IDS.pricing}`} className={buttonPrimary}>
              {t.hero.primaryCta}
              <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
            </a>
            <a href={`#${SECTION_IDS.demo}`} className={buttonSecondary}>
              {t.hero.secondaryCta}
            </a>
          </div>
          <p className="mt-4 text-base text-muted">{t.hero.terms}</p>
        </div>

        <SampleReport />
      </div>
    </section>
  );
}

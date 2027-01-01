"use client";

import { ArrowRight } from "lucide-react";
import type { CategoryKey } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/LocaleProvider";
import { CATEGORY_STYLES } from "./categories";
import { Entry } from "./Entry";
import { SECTION_IDS } from "./Header";
import { buttonSecondary, buttonWarm, ICON_STROKE, SampleLabel } from "./ui";

const HERO_ENTRY_COUNT = 3;

/** Decorative chips floating around the phone; the report itself carries the real content. */
const FLOATING_CHIPS: { category: CategoryKey; position: string }[] = [
  { category: "meal", position: "-left-20 top-28 -rotate-6" },
  { category: "medication", position: "-right-16 top-[52%] rotate-6" },
  { category: "sleep", position: "-left-16 -bottom-4 rotate-3" },
];

function FloatingChips() {
  const { t } = useLocale();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {FLOATING_CHIPS.map(({ category, position }) => {
        const { icon: Icon, tint, ink } = CATEGORY_STYLES[category];
        return (
          <span
            key={category}
            className={`absolute inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-base font-semibold shadow-[0_12px_30px_-12px_rgb(0_0_0/0.45)] ${position}`}
            style={{ backgroundColor: tint, color: ink }}
          >
            <Icon size={20} strokeWidth={ICON_STROKE} />
            {t.categories[category]}
          </span>
        );
      })}
    </div>
  );
}

/** The finished daily report a parent reads: the product's outcome, shown first. */
function SampleReport() {
  const { t } = useLocale();
  // The three latest entries are enough to show the report; the demo below has the full day.
  const entries = t.seedEntries.slice(0, HERO_ENTRY_COUNT);

  return (
    <figure className="relative mx-auto w-full max-w-[420px] min-w-0 sm:px-10 lg:max-w-none">
      <figcaption className="mb-3 text-center">
        <SampleLabel>{t.hero.sampleLabel}</SampleLabel>
      </figcaption>
      <div className="relative motion-safe:lg:rotate-3">
        <FloatingChips />
        <div className="surface-reset rounded-[44px] bg-[#1c2620] p-2.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] dark:bg-[#0b0e0c]">
          <div className="overflow-hidden rounded-[36px] bg-surface">
            <div aria-hidden="true" className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-border" />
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
        </div>
      </div>
    </figure>
  );
}

export function Hero() {
  const { t } = useLocale();
  return (
    <section id="top" aria-labelledby="hero-title" className="band-forest overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:items-center lg:gap-16 lg:pt-20 lg:pb-28">
        <div>
          <h1
            id="hero-title"
            className="text-[34px] leading-[1.1] font-bold tracking-tight text-balance sm:text-[46px] lg:text-[48px] lg:leading-[1.05] xl:text-[58px]"
          >
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-lg text-base text-pretty text-muted sm:text-lg">{t.hero.lead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={`#${SECTION_IDS.pricing}`} className={buttonWarm}>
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

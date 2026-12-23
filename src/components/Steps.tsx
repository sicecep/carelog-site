"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { buttonPrimary, cardBase, ICON_STROKE, Section, SectionHeading } from "./ui";

/** Forest band: the page's one strong colour moment, leading into sign-up. */
export function Steps() {
  const { t } = useLocale();
  const s = t.steps;
  return (
    <Section labelledBy="steps-title" tone="forest">
      <SectionHeading id="steps-title" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {s.items.map((item, i) => (
          <li key={item.title} className={`${cardBase} p-6`}>
            <span
              aria-hidden="true"
              className="inline-flex size-10 items-center justify-center rounded-full bg-accent font-heading text-lg font-bold text-on-accent"
            >
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold sm:text-xl">{item.title}</h3>
            <p className="mt-1 text-base text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex justify-center">
        <a href={`#${SECTION_IDS.pricing}`} className={buttonPrimary}>
          {s.cta}
          <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
        </a>
      </div>
    </Section>
  );
}

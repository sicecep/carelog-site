"use client";

import { Briefcase, Check, HandHeart, HeartHandshake } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { ICON_STROKE, IconTile, Section, SectionHeading, cardBase } from "./ui";

const AUDIENCE_VISUALS = [
  { icon: Briefcase, tint: "var(--lavender-soft)", ink: "var(--lavender-ink)" },
  { icon: HandHeart, tint: "var(--hl-soft)", ink: "var(--hl-ink)" },
  { icon: HeartHandshake, tint: "var(--accent-soft)", ink: "var(--ink-meal)" },
];

export function Audience() {
  const { t } = useLocale();
  return (
    <Section id={SECTION_IDS.audience} labelledBy="audience-title" tone="surface">
      <SectionHeading id="audience-title" eyebrow={t.audience.eyebrow} title={t.audience.title} lead={t.audience.lead} />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {t.audience.items.map((item, i) => {
          const visual = AUDIENCE_VISUALS[i];
          return (
            <li key={item.title} className={`${cardBase} flex flex-col p-6`}>
              <IconTile icon={visual.icon} tint={visual.tint} ink={visual.ink} />
              <h3 className="mt-5 text-lg font-semibold sm:text-xl">{item.title}</h3>
              <p className="mt-2 text-base text-muted">{item.body}</p>
              <ul className="mt-5 flex flex-col gap-2">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-base">
                    <Check aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

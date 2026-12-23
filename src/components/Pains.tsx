"use client";

import { ArrowRight, Bandage, Brain, CircleCheck, CircleX, PersonStanding } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { cardBase, ICON_STROKE, IconTile, Section, SectionHeading } from "./ui";

export function Pains() {
  const { t } = useLocale();
  const p = t.pains;

  const incidents = [
    { icon: PersonStanding, label: p.incidents.fall, tint: "var(--tint-health)", ink: "var(--ink-health)" },
    { icon: Bandage, label: p.incidents.injury, tint: "var(--tint-activity)", ink: "var(--ink-activity)" },
    { icon: Brain, label: p.incidents.behavior, tint: "var(--tint-sleep)", ink: "var(--ink-sleep)" },
  ];

  return (
    <Section id={SECTION_IDS.features} labelledBy="pains-title">
      <SectionHeading id="pains-title" eyebrow={p.eyebrow} title={p.title} lead={p.lead} />

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {p.items.map((item) => (
          <li key={item.pain} className={`${cardBase} p-5 sm:p-6`}>
            <p className="flex items-start gap-3 text-base font-semibold sm:text-lg">
              <CircleX aria-hidden="true" size={22} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-hl-ink" />
              {item.pain}
            </p>
            <p className="mt-3 ml-[34px] inline-flex items-center gap-2 text-base font-semibold text-accent">
              <ArrowRight aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
              {p.via}
            </p>
            <p className="mt-2 flex items-start gap-3 text-base text-muted">
              <CircleCheck aria-hidden="true" size={22} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-accent" />
              {item.fix}
            </p>
          </li>
        ))}
      </ul>

      <div className={`${cardBase} mt-4 grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center`}>
        <div>
          <h3 className="text-lg font-semibold sm:text-xl">{p.incidentsTitle}</h3>
          <p className="mt-2 text-base text-muted">{p.incidentsBody}</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {incidents.map(({ icon, label, tint, ink }) => (
            <li key={label} className="flex items-center gap-3 rounded-entry bg-bg py-2 pr-4 pl-2">
              <IconTile icon={icon} tint={tint} ink={ink} size="sm" />
              <span className="text-base font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

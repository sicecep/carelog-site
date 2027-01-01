"use client";

import { Bandage, Brain, PersonStanding, TriangleAlert } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { ICON_STROKE, IconTile, SampleLabel, Section, SectionHeading } from "./ui";

const INCIDENT_TINT = { tint: "var(--tint-health)", ink: "var(--ink-health)" };

/** One incident record up close: the reader sees exactly which fields are captured. */
export function Incident() {
  const { t } = useLocale();
  const c = t.incident;
  const types = [
    { icon: PersonStanding, label: c.incidents.fall, ...INCIDENT_TINT },
    { icon: Bandage, label: c.incidents.injury, tint: "var(--tint-activity)", ink: "var(--ink-activity)" },
    { icon: Brain, label: c.incidents.behavior, tint: "var(--tint-sleep)", ink: "var(--ink-sleep)" },
  ];

  return (
    <Section labelledBy="incident-title" tone="health">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="incident-title" title={c.title} lead={c.lead} />
          <h3 className="mt-8 text-base font-semibold">{c.typesLabel}</h3>
          <ul className="mt-3 flex flex-wrap gap-3">
            {types.map(({ icon, label, tint, ink }) => (
              <li key={label} className="flex items-center gap-3 rounded-entry bg-surface py-2 pr-4 pl-2">
                <IconTile icon={icon} tint={tint} ink={ink} size="sm" />
                <span className="text-base font-semibold">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="min-w-0">
          <figcaption className="mb-3">
            <SampleLabel>{c.sampleLabel}</SampleLabel>
          </figcaption>
          <div className="rounded-summary border border-border bg-surface p-6 shadow-soft sm:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <IconTile icon={PersonStanding} {...INCIDENT_TINT} />
              <p className="font-heading text-[30px] leading-none font-bold sm:text-[44px]">{c.kind}</p>
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-base font-semibold"
                style={{ backgroundColor: INCIDENT_TINT.tint, color: INCIDENT_TINT.ink }}
              >
                <TriangleAlert aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
                {c.kindLabel}
              </span>
            </div>

            <dl className="mt-8 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-x-10">
              <dt className="text-base text-muted">{c.fields.when}</dt>
              <dd className="-mt-5 font-heading text-[26px] font-bold tabular-nums sm:mt-0 sm:text-[32px]">
                {c.day}, {c.time}
              </dd>
              <dt className="text-base text-muted">{c.fields.who}</dt>
              <dd className="-mt-5 text-lg font-semibold sm:mt-0">
                <span
                  className="rounded-full px-3 py-1"
                  style={{ backgroundColor: "var(--hl-soft)", color: "var(--hl-ink)" }}
                >
                  {c.by} · {t.roles.caregiver}
                </span>
              </dd>
              <dt className="text-base text-muted">{c.fields.what}</dt>
              <dd className="-mt-5 max-w-prose text-lg sm:mt-0">{c.note}</dd>
            </dl>
          </div>
        </figure>
      </div>
    </Section>
  );
}

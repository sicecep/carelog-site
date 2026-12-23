"use client";

import { Check, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORY_KEYS, type CategoryKey } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/LocaleProvider";
import { CATEGORY_STYLES, ROLE_STYLES } from "./categories";
import { SECTION_IDS } from "./Header";
import { cardBase, ICON_STROKE, IconTile, Section, SectionHeading } from "./ui";

const MAX_RECENT_ENTRIES = 5;

export function LogDemo() {
  const { t } = useLocale();
  // Categories the visitor tapped in this session; each adds one entry to today's log.
  const [selected, setSelected] = useState<CategoryKey[]>([]);

  const counts = useMemo(() => {
    const result = Object.fromEntries(CATEGORY_KEYS.map((key) => [key, 0])) as Record<CategoryKey, number>;
    for (const entry of t.seedEntries) result[entry.category] += 1;
    for (const key of selected) result[key] += 1;
    return result;
  }, [t.seedEntries, selected]);

  const total = CATEGORY_KEYS.reduce((sum, key) => sum + counts[key], 0);
  const loggedCategories = CATEGORY_KEYS.filter((key) => counts[key] > 0);

  const toggle = (key: CategoryKey) =>
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [key, ...prev]));

  const recent = [
    ...selected.map((category) => ({
      id: `new-${category}`,
      time: t.demo.justNow,
      category,
      note: t.demo.logged,
      by: t.demo.you,
      role: "owner" as const,
    })),
    ...t.seedEntries.map((entry, i) => ({ id: `seed-${i}`, ...entry })),
  ].slice(0, MAX_RECENT_ENTRIES);

  return (
    <Section id={SECTION_IDS.demo} labelledBy="demo-title" tone="soft">
      <SectionHeading id="demo-title" eyebrow={t.demo.eyebrow} title={t.demo.title} lead={t.demo.lead} />

      <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Quick-log grid */}
        <div className={`${cardBase} min-w-0 p-4 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-x-3">
            <h3 className="text-lg font-semibold sm:text-xl">{t.demo.gridLabel}</h3>
            <button
              type="button"
              onClick={() => setSelected([])}
              disabled={selected.length === 0}
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-base font-medium text-accent transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-transparent"
            >
              <RotateCcw aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
              {t.demo.reset}
            </button>
          </div>
          <p className="mt-1 text-base text-muted">{t.demo.tapHint}</p>

          <ul className="mt-5 grid grid-cols-3 gap-3">
            {CATEGORY_KEYS.map((key) => {
              const { icon: Icon, tint, ink } = CATEGORY_STYLES[key];
              const label = t.categories[key];
              const active = selected.includes(key);
              return (
                <li key={key}>
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-label={t.demo.tileLabel(label, counts[key])}
                    onClick={() => toggle(key)}
                    style={{
                      // Signal 1: full tint when selected; a lighter wash of it otherwise
                      // (text contrast only increases, so AA holds in both states).
                      backgroundColor: active ? tint : `color-mix(in srgb, ${tint} 45%, var(--surface))`,
                      color: ink,
                      // Signal 2: ring in the category ink when selected.
                      boxShadow: active ? `inset 0 0 0 3px ${ink}` : undefined,
                    }}
                    className="relative flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-entry p-2 text-center transition active:scale-[0.97]"
                  >
                    {active ? (
                      // Signal 3: checkmark badge.
                      <span
                        aria-hidden="true"
                        className="absolute top-2 right-2 inline-flex size-6 items-center justify-center rounded-full"
                        style={{ backgroundColor: ink, color: tint }}
                      >
                        <Check size={16} strokeWidth={2.5} />
                      </span>
                    ) : null}
                    <Icon aria-hidden="true" size={28} strokeWidth={ICON_STROKE} />
                    <span className="text-base leading-tight font-semibold">{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Daily summary */}
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex items-center gap-4 rounded-recipient bg-hl-soft p-4 sm:p-5">
            <span
              aria-hidden="true"
              className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-surface font-heading text-xl font-bold text-hl-ink ring-3 ring-hl ring-offset-2 ring-offset-hl-soft"
            >
              {t.demo.recipientName.charAt(0)}
            </span>
            <div>
              <p className="font-heading text-lg font-bold text-hl-ink">{t.demo.recipientName}</p>
              <p className="text-base text-hl-ink">{t.demo.recipientMeta}</p>
            </div>
          </div>

          <div className={`${cardBase} rounded-summary p-4 sm:p-6`} aria-live="polite">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-lg font-semibold sm:text-xl">{t.demo.summaryTitle}</h3>
              <p className="text-base text-muted">
                {t.demo.today} · {t.demo.totalEntries(total)}
              </p>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2">
              {loggedCategories.map((key) => {
                const { icon: Icon, tint, ink } = CATEGORY_STYLES[key];
                return (
                  <li
                    key={key}
                    className="inline-flex min-h-11 items-center gap-2 rounded-input px-3 text-base font-semibold"
                    style={{ backgroundColor: tint, color: ink }}
                  >
                    <Icon aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
                    {t.demo.countLabel(counts[key], t.categories[key])}
                  </li>
                );
              })}
            </ul>

            <h4 className="mt-6 text-base font-semibold text-muted">{t.demo.recentTitle}</h4>
            <ol className="mt-3 flex flex-col gap-2">
              {recent.map((entry) => {
                const style = CATEGORY_STYLES[entry.category];
                const role = ROLE_STYLES[entry.role];
                return (
                  <li key={entry.id} className="flex items-center gap-3 rounded-entry bg-bg p-3">
                    <IconTile icon={style.icon} tint={style.tint} ink={style.ink} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-semibold">
                        {t.categories[entry.category]}
                        <span className="font-normal text-muted"> · {entry.note}</span>
                      </p>
                      <p className="flex flex-wrap items-center gap-x-2 text-base text-muted">
                        <span>{entry.time}</span>
                        <span
                          className="rounded-full px-2 font-medium"
                          style={{ backgroundColor: role.tint, color: role.ink }}
                        >
                          {entry.by} · {t.roles[entry.role]}
                        </span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}

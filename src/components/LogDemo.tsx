"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORY_KEYS, type CategoryKey } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/LocaleProvider";
import { CATEGORY_STYLES } from "./categories";
import { Entry } from "./Entry";
import { SECTION_IDS } from "./Header";
import { cardBase, ICON_STROKE, Section, SectionHeading } from "./ui";

const MAX_RECENT_ENTRIES = 5;
const PICKER_ID = "demo-quick-options";

/** An entry the visitor logged in this session; the note is the option they picked. */
interface DemoEntry {
  id: number;
  category: CategoryKey;
  optionIndex: number;
}

export function LogDemo() {
  const { t } = useLocale();
  const [logged, setLogged] = useState<DemoEntry[]>([]);
  // The category whose quick options are open, as in the app after tapping a tile.
  const [picking, setPicking] = useState<CategoryKey | null>(null);
  const nextId = useRef(0);
  const pickerHeading = useRef<HTMLHeadingElement>(null);
  const tiles = useRef<Partial<Record<CategoryKey, HTMLButtonElement | null>>>({});

  // Move focus to the options so keyboard and screen-reader users land on the next step.
  useEffect(() => {
    if (picking) pickerHeading.current?.focus();
  }, [picking]);

  const counts = useMemo(() => {
    const result = Object.fromEntries(CATEGORY_KEYS.map((key) => [key, 0])) as Record<CategoryKey, number>;
    for (const entry of t.seedEntries) result[entry.category] += 1;
    for (const entry of logged) result[entry.category] += 1;
    return result;
  }, [t.seedEntries, logged]);

  const total = CATEGORY_KEYS.reduce((sum, key) => sum + counts[key], 0);
  const loggedCategories = CATEGORY_KEYS.filter((key) => counts[key] > 0);
  const loggedNow = new Set(logged.map((entry) => entry.category));

  // Closing the options returns focus to the tile that opened them.
  const close = (category: CategoryKey) => {
    setPicking(null);
    tiles.current[category]?.focus();
  };

  const save = (category: CategoryKey, optionIndex: number) => {
    setLogged((prev) => [{ id: nextId.current++, category, optionIndex }, ...prev]);
    close(category);
  };

  const reset = () => {
    setLogged([]);
    setPicking(null);
  };

  const recent = [
    ...logged.map((entry) => ({
      id: `new-${entry.id}`,
      time: t.demo.justNow,
      category: entry.category,
      note: t.demo.options[entry.category][entry.optionIndex],
      by: t.demo.you,
      role: "owner" as const,
    })),
    ...t.seedEntries.map((entry, i) => ({ id: `seed-${i}`, ...entry })),
  ].slice(0, MAX_RECENT_ENTRIES);

  return (
    <Section id={SECTION_IDS.demo} labelledBy="demo-title" tone="meal">
      <SectionHeading id="demo-title" title={t.demo.title} lead={t.demo.lead} />

      <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Quick-log grid */}
        <div className={`${cardBase} min-w-0 p-4 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-x-3">
            <h3 className="text-lg font-semibold sm:text-xl">{t.demo.gridLabel}</h3>
            <button
              type="button"
              onClick={reset}
              disabled={logged.length === 0 && picking === null}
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
              const open = picking === key;
              const done = loggedNow.has(key);
              return (
                <li key={key}>
                  <button
                    ref={(node) => {
                      tiles.current[key] = node;
                    }}
                    type="button"
                    aria-expanded={open}
                    aria-controls={open ? PICKER_ID : undefined}
                    aria-label={t.demo.tileLabel(label, counts[key])}
                    onClick={() => setPicking(open ? null : key)}
                    style={{
                      // Full tint while open or once logged; a lighter wash of it otherwise
                      // (text contrast only increases, so AA holds in both states).
                      backgroundColor: open || done ? tint : `color-mix(in srgb, ${tint} 45%, var(--surface))`,
                      color: ink,
                      // Ring in the category ink while its options are open.
                      boxShadow: open ? `inset 0 0 0 3px ${ink}` : undefined,
                    }}
                    className="relative flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-entry p-2 text-center transition active:scale-[0.97]"
                  >
                    {done ? (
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

          {picking ? (
            <QuickOptions
              category={picking}
              headingRef={pickerHeading}
              onPick={(optionIndex) => save(picking, optionIndex)}
              onCancel={() => close(picking)}
            />
          ) : null}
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
                    className="enter inline-flex min-h-11 items-center gap-2 rounded-input px-3 text-base font-semibold"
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
              {recent.map((entry) => (
                <li key={entry.id} className="enter">
                  <Entry entry={entry} categoryLabel={t.categories[entry.category]} roleLabel={t.roles[entry.role]} />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** The options sheet the app shows after a category tap; one more tap saves the entry. */
function QuickOptions({
  category,
  headingRef,
  onPick,
  onCancel,
}: {
  category: CategoryKey;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onPick: (optionIndex: number) => void;
  onCancel: () => void;
}) {
  const { t } = useLocale();
  const { icon: Icon, tint, ink } = CATEGORY_STYLES[category];
  return (
    <div id={PICKER_ID} className="enter mt-4 rounded-entry p-4" style={{ backgroundColor: tint, color: ink }}>
      <div className="flex items-center justify-between gap-3">
        <h4 ref={headingRef} tabIndex={-1} className="flex items-center gap-2 text-lg font-semibold">
          <Icon aria-hidden="true" size={22} strokeWidth={ICON_STROKE} />
          {t.demo.pickTitle(t.categories[category])}
        </h4>
        <button
          type="button"
          onClick={onCancel}
          aria-label={t.demo.cancel}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full transition hover:bg-surface/60"
        >
          <X aria-hidden="true" size={22} strokeWidth={ICON_STROKE} />
        </button>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {t.demo.options[category].map((option, i) => (
          <li key={option}>
            <button
              type="button"
              onClick={() => onPick(i)}
              className="inline-flex min-h-14 w-full items-center justify-center rounded-input bg-surface px-3 py-2 text-center text-base leading-tight font-semibold transition active:scale-[0.97]"
              style={{ color: ink }}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

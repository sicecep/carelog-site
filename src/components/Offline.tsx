"use client";

import { CircleCheck, Clock, DatabaseBackup, Lock, RotateCcw, ShieldCheck, Wifi, WifiOff, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Entry } from "./Entry";
import { ICON_STROKE, IconTile, SampleLabel, Section, SectionHeading } from "./ui";

const PRIVACY_ICONS: LucideIcon[] = [ShieldCheck, Lock, DatabaseBackup];

const LEAD_TILE_STYLE = { backgroundColor: "var(--ink-sleep)", color: "var(--tint-sleep)" };

type SignalState = "online" | "offline" | "synced";

/** Lets the reader drop the signal and watch entries wait, then sync. */
function SignalDemo() {
  const { t } = useLocale();
  const o = t.offline;
  const [signal, setSignal] = useState<SignalState>("online");
  const offline = signal === "offline";
  const StatusIcon = offline ? WifiOff : Wifi;

  return (
    <div className="min-w-0">
      <SampleLabel>{o.sampleLabel}</SampleLabel>
      <div className="mt-3 rounded-summary border border-border bg-surface p-4 shadow-soft sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-base font-semibold" aria-live="polite">
            <StatusIcon aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
            {offline ? o.statusOffline : o.statusOnline}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {signal === "synced" ? (
              <button
                type="button"
                onClick={() => setSignal("online")}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-base font-medium text-accent transition-colors hover:bg-accent-soft"
              >
                <RotateCcw aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
                {t.demo.reset}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSignal(offline ? "synced" : "offline")}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-accent px-5 text-base font-semibold text-accent transition-colors hover:bg-accent-soft"
              >
                {offline ? o.goOnline : o.goOffline}
              </button>
            )}
          </div>
        </div>

        <ol className="mt-5 flex flex-col gap-2">
          {o.entries.map((entry) => (
            <li key={entry.time}>
              <Entry
                entry={entry}
                categoryLabel={t.categories[entry.category]}
                trailing={
                  signal === "online" ? null : (
                    <span
                      key={signal}
                      className={`enter inline-flex shrink-0 items-center gap-1.5 text-base font-medium ${
                        offline ? "text-hl-ink" : "text-accent"
                      }`}
                    >
                      {offline ? (
                        <Clock aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
                      ) : (
                        <CircleCheck aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
                      )}
                      <span className="hidden sm:inline">{offline ? o.pending : o.synced}</span>
                      <span className="sr-only sm:hidden">{offline ? o.pending : o.synced}</span>
                    </span>
                  )
                }
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Offline() {
  const { t } = useLocale();
  const o = t.offline;
  return (
    <Section labelledBy="offline-title" tone="sleep">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <SectionHeading id="offline-title" title={o.title} lead={o.lead} />
        <SignalDemo />
      </div>

      <h3 className="mt-16 text-[22px] font-bold tracking-tight sm:text-[26px]">{o.privacyTitle}</h3>
      {/*
        Bento: the first point leads as a tall, solid lavender tile (ink and tint swapped,
        which keeps ≥ 7:1 in both themes); the other two stack beside it.
      */}
      <dl className="mt-6 grid gap-4 md:grid-cols-2">
        {o.items.map((item, i) => {
          const Icon = PRIVACY_ICONS[i];
          const lead = i === 0;
          return (
            <div
              key={item.title}
              className={`flex flex-col rounded-card p-6 shadow-soft sm:p-8 ${lead ? "md:row-span-2 md:justify-between" : "bg-card"}`}
              style={lead ? LEAD_TILE_STYLE : undefined}
            >
              <dt
                className={`flex flex-col ${lead ? "gap-10 font-heading text-[24px] font-bold tracking-tight sm:text-[30px]" : "gap-4 text-lg font-semibold"}`}
              >
                <IconTile icon={Icon} tint="var(--tint-sleep)" ink="var(--ink-sleep)" size={lead ? "md" : "sm"} />
                {item.title}
              </dt>
              <dd className={`mt-2 ${lead ? "text-base sm:text-lg" : "text-base text-muted"}`}>{item.body}</dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}

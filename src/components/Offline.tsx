"use client";

import { CircleCheck, Clock, DatabaseBackup, Lock, RotateCcw, ShieldCheck, Wifi, WifiOff, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Entry } from "./Entry";
import { ICON_STROKE, SampleLabel, Section, SectionHeading } from "./ui";

const PRIVACY_ICONS: LucideIcon[] = [ShieldCheck, Lock, DatabaseBackup];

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
    <Section labelledBy="offline-title" tone="lavender">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <SectionHeading id="offline-title" title={o.title} lead={o.lead} />
        <SignalDemo />
      </div>

      <h3 className="mt-16 text-[22px] font-bold tracking-tight sm:text-[26px]">{o.privacyTitle}</h3>
      <dl className="mt-6 grid gap-8 md:grid-cols-3">
        {o.items.map((item, i) => {
          const Icon = PRIVACY_ICONS[i];
          return (
            <div key={item.title}>
              <dt className="flex items-center gap-2 text-lg font-semibold">
                <Icon aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="shrink-0 text-lavender-ink" />
                {item.title}
              </dt>
              <dd className="mt-1 text-base text-muted">{item.body}</dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}

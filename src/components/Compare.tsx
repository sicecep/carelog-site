"use client";

import { CircleCheck, CircleHelp } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Entry } from "./Entry";
import { SECTION_IDS } from "./Header";
import { ICON_STROKE, SampleLabel, Section, SectionHeading } from "./ui";

/** Ring shared by the matching chat bubble and log entry, so the eye links the two views. */
const MATCH_RING = "ring-2 ring-hl-ink ring-offset-2 ring-offset-card";
/** On phones only the last few messages show, so the question and its logged answer stay close. */
const PHONE_CHAT_MESSAGES = 3;

function ChatView() {
  const { t } = useLocale();
  const c = t.compare;
  return (
    <figure className="flex min-w-0 flex-col rounded-summary border border-border bg-card">
      <figcaption className="border-b border-border px-5 py-4">
        <p className="font-semibold">{c.chatTitle}</p>
        <p className="text-base text-muted">{c.chatMembers}</p>
      </figcaption>
      <ol className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        {c.chat.map((message, i) => (
          <li
            key={`${message.time}-${message.from}`}
            className={`${i < c.chat.length - PHONE_CHAT_MESSAGES ? "max-md:hidden" : ""} max-w-[85%] rounded-entry px-4 py-2 text-base ${
              message.mine ? "self-end bg-accent-soft" : "self-start bg-bg"
            } ${message.match ? MATCH_RING : ""}`}
          >
            {message.mine ? null : <span className="block font-semibold">{message.from}</span>}
            <span className="inline-flex flex-wrap items-center gap-x-2">
              {message.match ? (
                <CircleHelp aria-hidden="true" size={18} strokeWidth={ICON_STROKE} className="shrink-0 text-hl-ink" />
              ) : null}
              {message.text}
              <span className="text-muted tabular-nums">{message.time}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function LogView() {
  const { t } = useLocale();
  const c = t.compare;
  return (
    <figure className="flex min-w-0 flex-col rounded-summary border border-border bg-card">
      <figcaption className="border-b border-border px-5 py-4">
        <p className="font-semibold">{c.logTitle}</p>
        <p className="text-base text-muted">
          {t.demo.recipientName} · {t.demo.totalEntries(t.seedEntries.length)}
        </p>
      </figcaption>
      <ol className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        {t.seedEntries.map((entry) => {
          const match = entry.category === "medication";
          return (
            <li key={`${entry.time}-${entry.category}`} className={match ? "max-md:order-first" : undefined}>
              <Entry
                entry={entry}
                categoryLabel={t.categories[entry.category]}
                roleLabel={t.roles[entry.role]}
                className={`bg-bg ${match ? MATCH_RING : ""}`}
              />
              {match ? (
                <p className="mt-2 flex items-center gap-2 px-1 text-base font-semibold text-hl-ink">
                  <CircleCheck aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
                  {c.matchNote}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

export function Compare() {
  const { t } = useLocale();
  const c = t.compare;
  return (
    <Section id={SECTION_IDS.features} labelledBy="compare-title" tone="activity">
      <SectionHeading id="compare-title" title={c.title} lead={c.lead} />

      <div className="mt-10">
        <SampleLabel>{c.sampleLabel}</SampleLabel>
        <div className="mt-3 grid gap-5 md:grid-cols-2">
          <ChatView />
          <LogView />
        </div>
      </div>

      <dl className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {c.items.map((item) => (
          <div key={item.pain}>
            <dt className="text-lg font-semibold">{item.pain}</dt>
            <dd className="mt-1 text-base text-muted">{item.fix}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

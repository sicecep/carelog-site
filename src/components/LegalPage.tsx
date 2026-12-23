"use client";

import { ArrowLeft, ArrowRight, Check, FileText } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { legalDocs, legalUi, type LegalBlock, type LegalDocKey } from "@/i18n/legal";
import { useLocale } from "@/i18n/LocaleProvider";
import { cardBase, ICON_STROKE } from "./ui";

const OTHER_DOC: Record<LegalDocKey, { key: LegalDocKey; href: string }> = {
  privacy: { key: "terms", href: ROUTES.terms },
  terms: { key: "privacy", href: ROUTES.privacy },
};

const bodyText = "text-[17px] leading-[1.75] sm:text-lg";

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p className={bodyText}>{block}</p>;
  return (
    <ul className="flex flex-col gap-3">
      {block.list.map((item) => (
        <li key={item} className={`flex gap-3 ${bodyText}`}>
          <span aria-hidden="true" className="mt-[0.7em] size-2 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function LegalPage({ doc }: { doc: LegalDocKey }) {
  const { locale } = useLocale();
  const d = legalDocs[doc][locale];
  const ui = legalUi[locale];
  const other = OTHER_DOC[doc];

  return (
    <article className="mx-auto max-w-3xl px-4 pt-6 pb-16 sm:px-6 lg:pt-10 lg:pb-24">
      <Link
        href={ROUTES.home}
        className="inline-flex min-h-12 items-center gap-2 rounded-full text-base font-semibold text-accent hover:underline"
      >
        <ArrowLeft aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
        {ui.backHome}
      </Link>

      <header className="mt-6">
        <h1 className="text-[30px] font-bold tracking-tight sm:text-[40px]">{d.title}</h1>
        <p className="mt-2 text-base text-muted">{d.updated}</p>
        <p className="mt-4 rounded-input bg-lavender-soft px-4 py-3 text-base text-lavender-ink">{ui.draftNotice}</p>
        <p className={`mt-6 text-muted ${bodyText}`}>{d.intro}</p>
      </header>

      <section aria-labelledby="summary-title" className="mt-8 rounded-summary bg-accent-soft p-6 sm:p-8">
        <h2 id="summary-title" className="text-xl font-bold sm:text-2xl">
          {d.summaryTitle}
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {d.summary.map((point) => (
            <li key={point} className={`flex gap-3 ${bodyText}`}>
              <Check aria-hidden="true" size={22} strokeWidth={2} className="mt-1 shrink-0 text-accent" />
              {point}
            </li>
          ))}
        </ul>
      </section>

      <nav aria-labelledby="toc-title" className={`${cardBase} mt-8 p-6`}>
        <h2 id="toc-title" className="text-lg font-semibold">
          {d.tocTitle}
        </h2>
        <ol className="mt-3 grid gap-1 sm:grid-cols-2">
          {d.sections.map((section, i) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex min-h-11 items-center gap-3 rounded-entry px-2 text-base text-accent hover:bg-accent-soft"
              >
                <span className="w-6 text-muted tabular-nums">{i + 1}.</span>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-12 flex flex-col gap-12">
        {d.sections.map((section, i) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`} className="flex items-baseline gap-3 text-[22px] font-bold sm:text-[26px]">
              <span className="text-hl-ink tabular-nums">{i + 1}.</span>
              {section.title}
            </h2>
            <div className="mt-4 flex flex-col gap-4">
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Link
        href={other.href}
        className={`${cardBase} mt-16 flex min-h-14 items-center gap-4 p-5 transition hover:ring-2 hover:ring-accent`}
      >
        <FileText aria-hidden="true" size={24} strokeWidth={ICON_STROKE} className="shrink-0 text-accent" />
        <span className="grow text-lg font-semibold">{legalDocs[other.key][locale].title}</span>
        <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="text-accent" />
      </Link>
    </article>
  );
}

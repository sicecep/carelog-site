"use client";

import { ChevronDown } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { ICON_STROKE, Section, SectionHeading } from "./ui";

export function Faq() {
  const { t } = useLocale();
  return (
    <Section id={SECTION_IDS.faq} labelledBy="faq-title">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading id="faq-title" title={t.faq.title} />
        <div className="flex flex-col gap-3">
          {t.faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-card border border-border bg-card shadow-soft"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-card px-5 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  aria-hidden="true"
                  size={22}
                  strokeWidth={ICON_STROKE}
                  className="shrink-0 text-muted transition group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 text-base text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

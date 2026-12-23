"use client";

import { Check, CircleUserRound, House, UserRound, UsersRound } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { cardBase, ICON_STROKE, ImageSlot, Section, SectionHeading } from "./ui";

const TAB_ICONS = [House, UserRound, UsersRound, CircleUserRound];
const ROW_IMAGES = ["onboarding-02-log.webp", "onboarding-03-trust.webp"];
/** Tab names as they appear in the app's bottom navigation (Indonesian UI). */
const APP_TAB_NAMES = ["Beranda", "Terawat", "Tim", "Akun"];

export function AppFlow() {
  const { t, locale } = useLocale();
  const f = t.flow;

  return (
    <Section id={SECTION_IDS.howItWorks} labelledBy="flow-title">
      <SectionHeading id="flow-title" eyebrow={f.eyebrow} title={f.title} lead={f.lead} />

      <ol className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {f.tabs.map((tab, i) => {
          const Icon = TAB_ICONS[i];
          return (
            <li key={tab.title} className={`${cardBase} flex items-center gap-4 p-4`}>
              <span
                aria-hidden="true"
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-on-accent"
              >
                <Icon size={24} strokeWidth={ICON_STROKE} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">
                  {tab.title}
                  {locale !== "id" ? (
                    <span lang="id" className="font-normal text-muted">
                      {" "}
                      · {APP_TAB_NAMES[i]}
                    </span>
                  ) : null}
                </h3>
                <p className="text-base text-muted">{tab.body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-14 flex flex-col gap-14 lg:gap-20">
        {f.rows.map((row, i) => {
          const imageFirst = i % 2 === 1;
          return (
            <div key={row.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div className={imageFirst ? "md:order-2" : undefined}>
                <p className="text-base font-semibold text-hl-ink">{row.eyebrow}</p>
                <h3 className="mt-2 text-[22px] font-bold sm:text-[26px]">{row.title}</h3>
                <p className="mt-3 text-base text-muted sm:text-lg">{row.body}</p>
                <ul className="mt-5 flex flex-col gap-2">
                  {row.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-base">
                      <Check aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <ImageSlot file={ROW_IMAGES[i]} alt={row.imageAlt} label={t.imagePlaceholder} />
            </div>
          );
        })}
      </div>
    </Section>
  );
}

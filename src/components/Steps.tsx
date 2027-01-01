"use client";

import { ArrowRight, CircleUserRound, House, UserRound, UsersRound } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { buttonPrimary, ICON_STROKE, Section, SectionHeading } from "./ui";

const SCREEN_ICONS = [House, UserRound, UsersRound, CircleUserRound];
/** Tab names as they appear in the app's bottom navigation (Indonesian UI). */
const APP_TAB_NAMES = ["Beranda", "Terawat", "Tim", "Akun"];

/** Forest band: the page's one strong colour moment, leading into sign-up. */
export function Steps() {
  const { t, locale } = useLocale();
  const s = t.steps;
  return (
    <Section id={SECTION_IDS.howItWorks} labelledBy="steps-title" tone="forest">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading id="steps-title" title={s.title} lead={s.lead} />
          <a href={`#${SECTION_IDS.pricing}`} className={`${buttonPrimary} mt-8`}>
            {s.cta}
            <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
          </a>
        </div>

        <ol className="flex flex-col gap-3">
          {s.items.map((item, i) => (
            <li key={item.title} className="flex items-center gap-6 rounded-card border border-border bg-card p-5 sm:p-6">
              <span
                aria-hidden="true"
                className="w-12 shrink-0 text-center font-heading text-[56px] leading-none font-bold text-hl tabular-nums sm:w-16 sm:text-[72px]"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold sm:text-xl">{item.title}</h3>
                <p className="mt-1 text-base text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <h3 className="mt-16 text-lg font-semibold">{s.screensTitle}</h3>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
        {s.screens.map((screen, i) => {
          const Icon = SCREEN_ICONS[i];
          return (
            <li key={screen.title} className="flex items-center gap-3">
              <Icon aria-hidden="true" size={24} strokeWidth={ICON_STROKE} className="shrink-0" />
              <div>
                <p className="font-semibold">
                  {screen.title}
                  {locale !== "id" ? (
                    <span lang="id" className="font-normal text-muted">
                      {" "}
                      · {APP_TAB_NAMES[i]}
                    </span>
                  ) : null}
                </p>
                <p className="text-base text-muted">{screen.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

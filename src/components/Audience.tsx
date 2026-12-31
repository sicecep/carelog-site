"use client";

import { Check } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { ICON_STROKE, ImageSlot, Section, SectionHeading } from "./ui";

/** One illustration per audience, in the same order as `audience.items`. */
const AUDIENCE_IMAGES = ["onboarding-01-connect.webp", "onboarding-02-log.webp", "onboarding-03-trust.webp"];

export function Audience() {
  const { t } = useLocale();
  return (
    <Section id={SECTION_IDS.audience} labelledBy="audience-title" tone="soft">
      <SectionHeading id="audience-title" title={t.audience.title} lead={t.audience.lead} />
      <ul className="mt-12 flex flex-col gap-14 lg:gap-20">
        {t.audience.items.map((item, i) => {
          const imageFirst = i % 2 === 1;
          return (
            <li key={item.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={imageFirst ? "md:order-2" : undefined}>
                <h3 className="text-[24px] font-bold tracking-tight sm:text-[30px]">{item.title}</h3>
                <p className="mt-3 max-w-md text-base text-muted sm:text-lg">{item.body}</p>
                <ul className="mt-5 flex flex-col gap-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-base">
                      <Check aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <ImageSlot file={AUDIENCE_IMAGES[i]} alt={item.imageAlt} label={t.imagePlaceholder} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

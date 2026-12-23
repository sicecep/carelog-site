"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { buttonPrimary, ICON_STROKE } from "./ui";

export function FinalCta() {
  const { t } = useLocale();
  return (
    <section aria-labelledby="final-cta-title" className="band-base">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="rounded-recipient bg-hl-soft px-6 py-12 text-center sm:px-12">
          <h2 id="final-cta-title" className="text-[22px] font-bold sm:text-[28px] lg:text-[32px]">
            {t.finalCta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted sm:text-lg">{t.finalCta.lead}</p>
          <a href={`#${SECTION_IDS.pricing}`} className={`${buttonPrimary} mt-8`}>
            {t.finalCta.cta}
            <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
          </a>
        </div>
      </div>
    </section>
  );
}

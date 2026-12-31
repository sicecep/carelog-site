"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { buttonPrimary, ICON_STROKE } from "./ui";

export function FinalCta() {
  const { t } = useLocale();
  return (
    <section aria-labelledby="final-cta-title" className="band-terracotta">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:py-24">
        <h2 id="final-cta-title" className="text-[26px] font-bold tracking-tight text-balance sm:text-[34px] lg:text-[40px]">
          {t.finalCta.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg">{t.finalCta.lead}</p>
        <a href={`#${SECTION_IDS.pricing}`} className={`${buttonPrimary} mt-8`}>
          {t.finalCta.cta}
          <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
        </a>
      </div>
    </section>
  );
}

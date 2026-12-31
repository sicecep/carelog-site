"use client";

import { Check } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECTION_IDS } from "./Header";
import { ICON_STROKE, Section, SectionHeading, buttonPrimary, cardBase } from "./ui";

const buttonOutline =
  "inline-flex min-h-14 items-center justify-center rounded-full border-2 border-accent px-7 text-base font-semibold text-accent transition hover:bg-accent-soft";

export function Pricing() {
  const { t } = useLocale();
  return (
    <Section id={SECTION_IDS.pricing} labelledBy="pricing-title" tone="surface">
      <SectionHeading id="pricing-title" title={t.pricing.title} lead={t.pricing.lead} />
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {t.pricing.plans.map((plan, i) => {
          const featured = i === 0;
          return (
            <li key={plan.name} className={`${cardBase} flex flex-col p-6 sm:p-8 ${featured ? "ring-2 ring-accent" : ""}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                {plan.badge ? (
                  <span className="rounded-full bg-lavender-soft px-3 py-1 text-base font-semibold text-lavender-ink">
                    {plan.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-heading text-[28px] font-bold sm:text-[32px]">{plan.price}</span>
                {plan.period ? <span className="text-base text-muted">/ {plan.period}</span> : null}
              </p>
              <p className="mt-2 text-base text-muted">{plan.body}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-base">
                    <Check aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#top" className={`mt-8 ${featured ? buttonPrimary : buttonOutline}`}>
                {plan.cta}
              </a>
            </li>
          );
        })}
      </ul>

      <dl className="mt-10 grid gap-6 md:grid-cols-3">
        {t.pricing.terms.map((term) => (
          <div key={term.title}>
            <dt className="text-base font-semibold">{term.title}</dt>
            <dd className="text-base text-muted">{term.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

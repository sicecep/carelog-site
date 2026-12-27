"use client";

import { ArrowRight, CircleCheck, Languages, Lock, ShieldCheck, WifiOff, type LucideIcon } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { CATEGORY_STYLES } from "./categories";
import { SECTION_IDS } from "./Header";
import { buttonPrimary, buttonSecondary, ICON_STROKE, IconTile, ImageSlot } from "./ui";

const TRUST_ICONS: LucideIcon[] = [WifiOff, Lock, ShieldCheck, Languages];

function FloatingBadge({ category, title, body, className }: {
  category: "medication" | "meal";
  title: string;
  body: string;
  className: string;
}) {
  const style = CATEGORY_STYLES[category];
  return (
    <div
      aria-hidden="true"
      className={`absolute flex items-center gap-3 rounded-input bg-surface px-3 py-2 shadow-[0_8px_24px_rgb(52_72_59/0.14)] ${className}`}
    >
      <IconTile icon={style.icon} tint={style.tint} ink={style.ink} size="sm" />
      <div className="leading-tight">
        <p className="text-base font-semibold">{title}</p>
        <p className="text-base text-muted">{body}</p>
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useLocale();
  return (
    <section id="top" aria-labelledby="hero-title" className="band-base">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:pt-16 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-hl-soft px-4 py-2 text-base font-medium text-hl-ink">
              <span aria-hidden="true" className="size-2 rounded-full bg-hl" />
              {t.hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-[30px] font-bold tracking-tight sm:text-[40px] lg:text-[52px] lg:leading-[1.1]"
            >
              {t.hero.titleLead}{" "}
              <span className="text-accent underline decoration-hl decoration-4 underline-offset-[0.2em]">
                {t.hero.titleHighlight}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">{t.hero.lead}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={`#${SECTION_IDS.pricing}`} className={buttonPrimary}>
                {t.hero.primaryCta}
                <ArrowRight aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
              </a>
              <a href={`#${SECTION_IDS.demo}`} className={buttonSecondary}>
                {t.hero.secondaryCta}
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {t.hero.checks.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-base text-muted">
                  <CircleCheck aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative py-6 sm:px-4">
            <ImageSlot file="onboarding-01-connect.webp" alt={t.hero.imageAlt} label={t.imagePlaceholder} preload />
            <FloatingBadge
              category="medication"
              title={t.hero.floatMedication.title}
              body={t.hero.floatMedication.body}
              className="top-0 left-0 sm:-left-2"
            />
            <FloatingBadge
              category="meal"
              title={t.hero.floatMeal.title}
              body={t.hero.floatMeal.body}
              className="right-0 bottom-0 sm:-right-2"
            />
          </div>
        </div>

        <ul aria-label={t.trustStrip.label} className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.trustStrip.items.map((item, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li
                key={item}
                className="flex min-h-14 items-center gap-3 rounded-input border border-border bg-surface px-4 py-3 text-base font-medium"
              >
                <Icon aria-hidden="true" size={20} strokeWidth={ICON_STROKE} className="shrink-0 text-accent" />
                {item}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

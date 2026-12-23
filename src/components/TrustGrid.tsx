"use client";

import {
  BadgeCheck,
  ClipboardList,
  DatabaseBackup,
  Download,
  Headset,
  Lock,
  ShieldCheck,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { cardBase, ICON_STROKE, IconTile, Section, SectionHeading, type BandTone } from "./ui";

interface Visual {
  icon: LucideIcon;
  tint: string;
  ink: string;
}

const PRIVACY_VISUALS: Visual[] = [
  { icon: ClipboardList, tint: "var(--lavender-soft)", ink: "var(--lavender-ink)" },
  { icon: Lock, tint: "var(--tint-meal)", ink: "var(--ink-meal)" },
  { icon: WifiOff, tint: "var(--tint-diaper)", ink: "var(--ink-diaper)" },
  { icon: DatabaseBackup, tint: "var(--tint-learning)", ink: "var(--ink-learning)" },
];

const COMMITMENT_VISUALS: Visual[] = [BadgeCheck, Download, Headset].map((icon) => ({
  icon,
  tint: "var(--accent-soft)",
  ink: "var(--ink-meal)",
}));

function TrustGrid({
  id,
  tone,
  eyebrowIcon,
  copy,
  visuals,
}: {
  id: string;
  tone: BandTone;
  eyebrowIcon?: LucideIcon;
  copy: { eyebrow: string; title: string; lead: string; items: { title: string; body: string }[] };
  visuals: Visual[];
}) {
  const EyebrowIcon = eyebrowIcon;
  const eyebrow = EyebrowIcon ? (
    <span className="inline-flex items-center gap-2">
      <EyebrowIcon aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
      {copy.eyebrow}
    </span>
  ) : (
    copy.eyebrow
  );

  return (
    <Section labelledBy={id} tone={tone}>
      <SectionHeading id={id} eyebrow={eyebrow} title={copy.title} lead={copy.lead} />
      <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${copy.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {copy.items.map((item, i) => {
          const v = visuals[i];
          return (
            <li key={item.title} className={`${cardBase} p-5`}>
              <IconTile icon={v.icon} tint={v.tint} ink={v.ink} />
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-base text-muted">{item.body}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Privacy() {
  const { t } = useLocale();
  return (
    <TrustGrid
      id="privacy-title"
      tone="lavender"
      eyebrowIcon={ShieldCheck}
      copy={t.privacy}
      visuals={PRIVACY_VISUALS}
    />
  );
}

export function Commitments() {
  const { t } = useLocale();
  return <TrustGrid id="commitments-title" tone="base" copy={t.commitments} visuals={COMMITMENT_VISUALS} />;
}

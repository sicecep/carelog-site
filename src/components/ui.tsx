import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { IMAGE_BASE_PATH, READY_IMAGES } from "@/config/images";

/** Shared pill button styles; min-h-14 = 56px touch target. */
export const buttonPrimary =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-on-accent shadow-soft transition-[filter,transform] duration-150 ease-out hover:brightness-110 motion-safe:active:scale-[0.97]";

/** Terracotta pill for the hero, where the forest band needs a warm contrast. */
export const buttonWarm =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-hl px-7 text-base font-semibold text-on-hl shadow-soft transition-[filter,transform] duration-150 ease-out hover:brightness-105 motion-safe:active:scale-[0.97]";

export const buttonSecondary =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold text-accent underline-offset-4 hover:underline";

/** Card fill comes from `--card`, which each section band sets so cards always stand out. */
export const cardBase = "rounded-card border border-border bg-card shadow-soft";

export type BandTone =
  | "base"
  | "surface"
  | "soft"
  | "lavender"
  | "forest"
  | "terracotta"
  | "meal"
  | "activity"
  | "health"
  | "sleep";

const BAND_CLASS: Record<BandTone, string> = {
  base: "band-base",
  surface: "band-surface",
  soft: "band-soft",
  lavender: "band-lavender",
  forest: "band-forest",
  terracotta: "band-terracotta",
  meal: "band-meal",
  activity: "band-activity",
  health: "band-health",
  sleep: "band-sleep",
};

/** Full-width section band with a centred content column. */
export function Section({
  id,
  labelledBy,
  tone = "base",
  width = "max-w-6xl",
  children,
}: {
  id?: string;
  labelledBy: string;
  tone?: BandTone;
  width?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={BAND_CLASS[tone]}>
      <div className={`mx-auto ${width} px-4 py-16 sm:px-6 lg:py-24`}>{children}</div>
    </section>
  );
}

export const ICON_STROKE = 1.75;

export function Logo() {
  return (
    <span className="inline-flex items-baseline font-heading text-[22px] font-bold tracking-tight text-accent">
      CareLog
      <span aria-hidden="true" className="ml-0.5 inline-block size-2 rounded-full bg-hl" />
    </span>
  );
}

/** Section title and optional lead, left-aligned by default to keep the page reading down one edge. */
export function SectionHeading({
  id,
  title,
  lead,
  align = "start",
}: {
  id: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <h2 id={id} className="text-[26px] font-bold tracking-tight text-balance sm:text-[34px] lg:text-[40px] lg:leading-[1.15]">
        {title}
      </h2>
      {lead ? <p className="mt-3 text-base text-pretty text-muted sm:text-lg">{lead}</p> : null}
    </div>
  );
}

/** Small caption marking illustrative content as a sample, not real user data. */
export function SampleLabel({ children }: { children: ReactNode }) {
  return <p className="text-base font-medium text-muted">{children}</p>;
}

/** Pastel tile holding a category icon; always render a text label next to it. */
export function IconTile({
  icon: Icon,
  tint,
  ink,
  size = "md",
}: {
  icon: LucideIcon;
  tint: string;
  ink: string;
  size?: "sm" | "md";
}) {
  const style: CSSProperties = { backgroundColor: tint, color: ink };
  const box = size === "sm" ? "size-10 rounded-xl" : "size-12 rounded-2xl";
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center ${box}`} style={style}>
      <Icon size={size === "sm" ? 20 : 24} strokeWidth={ICON_STROKE} />
    </span>
  );
}

/** Slots render at most ~half the 1152px content width on desktop. */
const IMAGE_SLOT_SIZES = "(min-width: 768px) 50vw, 100vw";

/**
 * Illustration slot. Renders the image from /public/images when the file is
 * listed in READY_IMAGES; otherwise shows a labelled placeholder.
 */
export function ImageSlot({
  file,
  alt,
  label,
  aspect = "aspect-[4/3]",
  preload = false,
  children,
}: {
  file: string;
  alt: string;
  label: string;
  aspect?: string;
  /** Set for above-the-fold images (e.g. the hero). */
  preload?: boolean;
  children?: ReactNode;
}) {
  if (READY_IMAGES.has(file)) {
    return (
      <div className={`relative ${aspect} w-full overflow-hidden rounded-recipient bg-accent-soft`}>
        <Image src={`${IMAGE_BASE_PATH}/${file}`} alt={alt} fill sizes={IMAGE_SLOT_SIZES} preload={preload} className="object-cover dark:brightness-90" />
        {children}
      </div>
    );
  }

  return (
    <figure
      role="img"
      aria-label={alt}
      data-image-slot={file}
      className={`relative flex ${aspect} w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-recipient bg-accent-soft p-6 text-center`}
    >
      <ImageIcon aria-hidden="true" size={32} strokeWidth={ICON_STROKE} className="text-accent" />
      <span className="text-base font-medium text-accent">{label}</span>
      <code className="rounded-full bg-surface px-3 py-1 text-base text-muted">{file}</code>
      {children}
    </figure>
  );
}

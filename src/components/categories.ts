import {
  Baby,
  Blocks,
  BookOpen,
  HeartPulse,
  Moon,
  NotebookPen,
  Pill,
  Smile,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { CategoryKey, Role } from "@/i18n/dictionary";

interface CategoryStyle {
  icon: LucideIcon;
  tint: string;
  ink: string;
}

const tokens = (key: CategoryKey) => ({ tint: `var(--tint-${key})`, ink: `var(--ink-${key})` });

export const CATEGORY_STYLES: Record<CategoryKey, CategoryStyle> = {
  meal: { icon: Utensils, ...tokens("meal") },
  medication: { icon: Pill, ...tokens("medication") },
  activity: { icon: Blocks, ...tokens("activity") },
  sleep: { icon: Moon, ...tokens("sleep") },
  diaper: { icon: Baby, ...tokens("diaper") },
  mood: { icon: Smile, ...tokens("mood") },
  health: { icon: HeartPulse, ...tokens("health") },
  learning: { icon: BookOpen, ...tokens("learning") },
  notes: { icon: NotebookPen, ...tokens("notes") },
};

/** Contributor colours: each role is recognisable at a glance in the log. */
export const ROLE_STYLES: Record<Role, { tint: string; ink: string }> = {
  owner: { tint: "var(--lavender-soft)", ink: "var(--lavender-ink)" },
  caregiver: { tint: "var(--hl-soft)", ink: "var(--hl-ink)" },
  family: { tint: "var(--accent-soft)", ink: "var(--ink-meal)" },
};

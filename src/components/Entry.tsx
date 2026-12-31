import type { CategoryKey, Role } from "@/i18n/dictionary";
import { CATEGORY_STYLES, ROLE_STYLES } from "./categories";
import { IconTile } from "./ui";

export interface EntryData {
  time: string;
  category: CategoryKey;
  note: string;
  by?: string;
  role?: Role;
}

/** One line of the daily log: category tile, note, time and who logged it. */
export function Entry({
  entry,
  categoryLabel,
  roleLabel,
  trailing,
  className = "bg-bg",
}: {
  entry: EntryData;
  categoryLabel: string;
  roleLabel?: string;
  /** Optional status shown at the end of the row (e.g. sync state). */
  trailing?: React.ReactNode;
  className?: string;
}) {
  const style = CATEGORY_STYLES[entry.category];
  const role = entry.role ? ROLE_STYLES[entry.role] : null;
  return (
    <div className={`flex flex-wrap items-center gap-3 rounded-entry p-3 ${className}`}>
      <IconTile icon={style.icon} tint={style.tint} ink={style.ink} size="sm" />
      <div className="min-w-0 grow basis-[160px]">
        <p className="text-base font-semibold break-words">
          {categoryLabel}
          <span className="font-normal text-muted"> · {entry.note}</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-2 text-base text-muted">
          <span className="tabular-nums">{entry.time}</span>
          {role && entry.by ? (
            <span className="max-w-full rounded-full px-2 font-medium break-words" style={{ backgroundColor: role.tint, color: role.ink }}>
              {entry.by}
              {roleLabel ? ` · ${roleLabel}` : null}
            </span>
          ) : null}
        </p>
      </div>
      {trailing}
    </div>
  );
}

# Carelog.id — marketing site

Single-page Next.js 16 (App Router) + Tailwind CSS v4 site for CareLog. Bilingual (Bahasa Indonesia default, English), light/dark.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

- `src/app/globals.css` — Brand v2 tokens as CSS custom properties (light + `.dark`), exposed to Tailwind via `@theme inline` (`bg-surface`, `text-muted`, `rounded-card`, …). Category tints are `--tint-<key>` / `--ink-<key>`.
- `src/i18n/dictionary.ts` — all copy for `id` and `en`. Locale persists in `localStorage` (`carelog-locale`).
- `src/theme/theme.ts` — theme toggle; an inline head script applies the stored theme before paint.
- `src/components/` — one component per section.

## Illustrations

`ImageSlot` (`src/components/ui.tsx`) renders slots for
`onboarding-01-connect.webp`, `onboarding-02-log.webp`, `onboarding-03-trust.webp`.
To add one: export it at 1200×900 WebP into `public/images/`, then list the file name in
`READY_IMAGES` (`src/config/images.ts`). Unlisted files keep the placeholder.

The hero illustration's vector source is `design/illustrations/onboarding-01-connect.svg`. Re-export it with:

```bash
rsvg-convert -w 1200 -h 900 design/illustrations/onboarding-01-connect.svg -o /tmp/hero.png
cwebp -q 85 /tmp/hero.png -o public/images/onboarding-01-connect.webp
```

## Section bands

The page is cream (`band-base`) with tinted moments set via `<Section tone="…">`: `soft` (live demo), `surface` (audience, pricing), `forest` (3 steps), `lavender` (privacy). Bands re-scope tokens (`--card`, `--text`, `--muted`, `--accent`), so components inside need no band-specific styles.

## Placeholders — replace before launch

- `src/config/placeholders.ts` — company name, address, support email (footer), backup frequency. These render on the page in `[brackets]`.
- Copy claims to verify (see the `PLACEHOLDER` comment in `src/i18n/dictionary.ts`): offline logging, photo privacy, export/delete, no contract.
- Legal pages (`/kebijakan-privasi`, `/syarat-ketentuan`, copy in `src/i18n/legal.ts`) are plain-language **drafts** and show a draft notice; they need legal review (incl. UU PDP No. 27/2022). Fill `legalEffectiveDate` and `deletionPeriodDays` in the placeholders file.

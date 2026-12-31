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

The illustrations' vector sources live in `design/illustrations/`. Re-export them with:

```bash
for f in design/illustrations/*.svg; do
  n=$(basename "$f" .svg)
  rsvg-convert -w 1200 -h 900 "$f" -o "/tmp/$n.png" && cwebp -q 85 "/tmp/$n.png" -o "public/images/$n.webp"
done
```

## Section bands

The page is one cream ground (`band-base`); sections are separated by space, not background changes. Two colour moments are set via `<Section tone="…">` or the band class: `forest` (3 steps) and `terracotta` (closing call to action). `surface`, `soft` and `lavender` remain available but are unused on the home page. Bands re-scope tokens (`--card`, `--text`, `--muted`, `--accent`), so components inside need no band-specific styles.

## Placeholders — replace before launch

- `src/config/placeholders.ts`: company name, address and support email (footer and legal pages), and the legal effective date. They render on the page in `[brackets]`.
- Legal pages (`/kebijakan-privasi`, `/syarat-ketentuan`, copy in `src/i18n/legal.ts`) are plain-language **drafts** and show a draft notice until legal review (incl. UU PDP No. 27/2022) signs them off. Remove `legalUi.draftNotice` once approved.

Confirmed facts (backup frequency, 30-day deletion, site URL) live in `src/config/site.ts`.

## SEO and sharing

- `src/app/sitemap.ts` and `src/app/robots.ts` generate `/sitemap.xml` and `/robots.txt` from `SITE_URL` and `ROUTES`. Add new pages to the sitemap.
- `public/images/og-image.png` (1200×630) is the link preview for WhatsApp and social media, set on every page via `pageMetadata()` in `src/config/metadata.ts`. Its source is `design/og/og-image.html`: serve the repo root (e.g. `python3 -m http.server`), open the file at a 1200×630 viewport, and screenshot it.
- Visitor stats use Vercel Web Analytics (`<Analytics />` in `src/app/layout.tsx`): cookie-free and aggregate only, as stated in the privacy policy. It only collects data when deployed on Vercel with **Analytics** enabled in the project dashboard.

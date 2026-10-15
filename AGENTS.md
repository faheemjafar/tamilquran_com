<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# tamilquran.com

Public reading site for the Faheem Tamil translation of the Quran by Faheem
Jafar (பஹீம் ஜாபர்). It is read-only: the translation is authored in the
sibling repo `faheems-quran-tamil-translation`, which upserts
`tamil_faheem.json` into MySQL on every push; this site reads that database.

## Setup

- `npm i` (Node 20+), copy `.env.example` to `.env.local` and set
  `DATABASE_URL=mysql://user:pass@host:3306/tamilquran` and
  `NEXT_PUBLIC_SITE_URL` (used for share links and metadata).
- `npm run dev` (http://localhost:3000). Checks: `npx tsc --noEmit -p .`,
  `npm run lint`, `npm run build`.

## Data

- MySQL table `faheem_translation(sura, aya, text, created_at, updated_at)`,
  PK `(sura, aya)`. Only translated verses exist as rows; a missing row means
  "not yet translated".
- MySQL table `sura_names(id, arabic, english, tamil, meaning, place)`, 114
  rows, maintained in the translation repo. Read via `getSuras()` /
  `getSuraMeta(id)` in `src/lib/db.ts` (cached 1 h, tag `suras`).
- `src/lib/db.ts`: pooled `mysql2` connection and the translation queries
  (`getProgress`, `getSuraTranslation`, `getVerseTranslation`). These are
  uncached and all pages set `export const dynamic = "force-dynamic"`, so a DB
  change is visible on the next request without a rebuild.
- `src/data/arabic_uthmani.json` (Tanzil, read-only) via `src/lib/arabic.ts`.
  Tanzil prefixes the Bismillah to verse 1 of every sura except 1 and 9;
  `getArabicAya` strips it and the page shows it as a heading instead.
- `src/lib/suras.ts`: only the `SuraMeta` type, `SURA_COUNT` (114), `SURA_IDS`,
  `isSuraId` and `PLACE_TA`. Verse counts come from the Arabic data.

## Sura status

Derived in `getProgress` from row counts: `completed` (all verses present),
`ongoing` (some), `pending` (none). Pending suras render as disabled cards
with "விரைவில், இன்ஷா அல்லாஹ்"; on an ongoing sura the untranslated verses show
the Arabic with an in-progress note.

## Routes

`/` (hero, progress, sura grid), `/sura/[id]` (reader with font-size controls,
share/copy per verse, prev/next), `/sura/[id]/[aya]` (single verse with OG
metadata, used by the share links), `/about`, `/sitemap.xml`.

## Style

Tamil UI text throughout, plain modern register with Islamic phrasing where
natural (இன்ஷா அல்லாஹ், அல்ஹம்துலில்லாஹ்). No em or en dashes. Theme tokens
live in `src/app/globals.css` (light and `.dark`); Tailwind 4 with the
`@theme inline` colours `bg`, `elev`, `soft`, `fg`, `muted`, `line`, `accent`,
`accent-soft`, `accent-fg`, `gold`, `gold-soft`. Fonts: Noto Sans Tamil (UI),
Noto Serif Tamil (verse text), Al Qalam (Arabic, `src/fonts/AlQalam.ttf`).

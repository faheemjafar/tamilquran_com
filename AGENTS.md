<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# tamilquran.com

Public reading site for the Faheem Tamil translation of the Quran by Faheem
Jafar (பஹீம் ஜாபர்). It is read-only: the translation is authored in the
sibling repo `faheems-quran-tamil-translation`, which upserts
`tamil_faheem.json` into PostgreSQL on every push; this site reads that database.

## Setup

- `npm i` (Node 22+, pinned via `engines.node` in `package.json`, which Nixpacks uses to pick the Node version), copy `.env.example` to `.env.local` and set
  `DATABASE_URL=postgresql://user:pass@host:5432/tamilquran` and
  `NEXT_PUBLIC_SITE_URL` (used for share links and metadata). Optional:
  `NEXT_PUBLIC_REPORT_FORM_URL` (Google Form `viewform` URL for the
  per-verse "report an error" link) and `NEXT_PUBLIC_REPORT_FORM_VERSE_ENTRY`
  (the form's `entry.<id>` field to pre-fill with `sura:aya`); both default
  to the live form in `src/lib/site.ts`.
- `npm run dev` (http://localhost:3000). Checks: `npx tsc --noEmit -p .`,
  `npm run lint`, `npm run build`.

## Data

- PostgreSQL table `faheem_translation(sura, aya, text, created_at, updated_at)`,
  PK `(sura, aya)`. Only translated verses exist as rows; a missing row means
  "not yet translated".
- PostgreSQL table `sura_names(id, arabic, english, tamil, meaning, place)`, 114
  rows, maintained in the translation repo. Read via `getSuras()` /
  `getSuraMeta(id)` in `src/lib/db.ts` (cached 1 h, tag `suras`).
- `src/lib/db.ts`: pooled `pg` connection (`$1` placeholders; quote camelCase aliases) and the translation queries
  (`getProgress`, `getSuraTranslation`, `getVerseTranslation`,
  `getTranslatedVerses`). These are uncached across requests (React `cache()`
  only dedupes within one request) and all pages set `export const dynamic = "force-dynamic"`, so a DB
  change is visible on the next request without a rebuild.
- `src/data/arabic_hafs.json` (read-only) via `src/lib/arabic.ts`: the KFGQPC
  Uthmanic Hafs text, v18, converted from the Complex's `hafsData_v18.json`
  to `{ sura: { <n>: { aya: { <n>: text } } } }` with the trailing ayah number
  stripped (6236 verses, 114 suras, Kufan numbering). The Bismillah is not
  part of verse 1 in this text; the page shows it as a heading via
  `hasBismillahHeading`. Must be paired with the matching font (see Style).
- `src/lib/suras.ts`: only the `SuraMeta` type, `SURA_COUNT` (114), `isSuraId` and
  `PLACE_TA`. Verse counts come from the Arabic data.

## Sura status

Derived in `getProgress` from row counts: `completed` (all verses present),
`ongoing` (some), `pending` (none). Visitors skim rather than read, so the home
page leads with the started suras ("இப்போது வாசிக்கலாம்") and lists pending ones
as compact rows with an "அரபு மட்டும்" badge in a collapsible `<details>` (closed
by default). They link to their Arabic-only sura page (still `noindex`), where
`PendingBar` replaces the reading toolbar with a sticky notice linking to the
sura on Quran.com (Jan Trust Foundation Tamil translation, id 50). Every untranslated verse shows a one-line
in-progress note (`Verse` `pendingNote`).

## Routes

`/` (hero, progress, sura grid), `/sura/[id]` (reader with font-size controls,
share/copy per verse, prev/next), `/sura/[id]/[aya]` (single verse with OG
metadata, used by the share links), `/about`, `/sitemap.xml` (home, about,
started suras and every translated verse), `/robots.txt`. `src/app/error.tsx`
is the fallback when the database is unreachable.

`/feed.xml` is an RSS feed of the 30 most recently added verses (by
`created_at`). `/manifest.webmanifest` uses the static `public/icon-192.png`
and `public/icon-512.png` (`public/logo.webp` on the `#faf7f0` background, generated with `sharp`).
`next.config.ts` sets basic security headers for every route (no CSP).
Hosted on Vercel, which builds on push; there is no separate CI workflow.
It can also be deployed with the `Dockerfile` (Dokploy, build type
Dockerfile): `output: "standalone"` in `next.config.ts`, final image runs
`node server.js` on port 3000 (about 110 MB RAM). `DATABASE_URL` is a runtime
env var; `NEXT_PUBLIC_*` values are inlined at build time, so pass them as
build args. `src/fonts/AlQalam.ttf` and `public/icon-512.png` (the logo) are read via `fs` by `og.tsx`, so they are
added to the trace with `outputFileTracingIncludes`.
Analytics: Microsoft Clarity (`@microsoft/clarity`, project `zqof0lcirr`),
initialised by `<ClarityAnalytics />` in the root layout, production builds only.

## Reader state

Everything per-visitor lives in `localStorage` via `src/lib/clientStore.ts`:
`theme`, `verseScale`, `arabicScale2` and `lastRead` (`{ sura, aya, name }`, written by
`ReadingTracker` on the sura page, shown on the home page by
`ContinueReading`). `VerseActions` does not receive the verse text as props;
it reads it from the `data-verse-arabic` / `data-verse-tamil` elements of its
enclosing `<article>`, so keep those attributes on `Verse`.

`readMode` (`both` / `ta` / `ar`) is also stored there and mirrored to
`<html data-read>`; CSS in `globals.css` hides `[data-arabic-line]` or
`[data-tamil-line]` accordingly. Untranslated verses (`article[data-no-tamil]`)
keep their Arabic even in `ta` mode, and the `ta` option is disabled on
untranslated single-verse pages. The font-size steppers sit in an "Aa"
popover (`FontSize` in `ReadingSettings`) and move in 10% steps of the default
size; the default is the minimum (smaller stored values are ignored). In `ar` mode the sura page's `[data-mushaf]`
verse list also flows as continuous text (verse headers and actions hidden).
`ReadingTracker` only saves `lastRead` after 15 s on a sura, or at once when
the saved position is already in that sura.

## Verse features

- Audio: `src/lib/audio.ts` holds one shared `Audio` element and streams
  the chosen reciter from `everyayah.com` (`<folder>/SSSAAA.mp3`; aya 0 means
  the Bismillah, played from `001001.mp3`). `RECITERS` lists the folders
  (default Saad Al-Ghamdi); the choice is stored in `localStorage` as
  `reciter`. After a verse ends it continues with
  the next `article[data-sura][id=aya-N]` on the page, so a sura page plays
  through and a single-verse page stops; with repeat on (not persisted) it
  replays the same verse. The next verse is downloaded with `fetch` while the
  current one plays and handed to the player as a blob URL, so the hand-over
  needs no network. A second, looping `Audio` element plays generated silence
  for as long as recitation is playing: it holds the phone's media session
  (and so the lock-screen controls and the page itself) across the short gap
  between verses, which a locked phone otherwise uses to suspend the page. Lock-screen controls come from the Media Session API, and a load
  failure sets `error` on the state instead of stopping. The playing verse gets
  `data-playing` and `<html>` gets `data-audio` (adds bottom padding for the
  player). `AudioBar` (in the root layout) is the mini player, with the
  reciter picker and repeat toggle, and stops playback on navigation.
- Share as image: `src/lib/verseImage.ts` draws the card on a canvas in the
  browser, which shapes Tamil and Arabic correctly (unlike `next/og`).
- Bracketed words: `TamilText` wraps each `(...)` part of the translation
  (the translator's additions) in `span.gloss`, dimmed by `.verse .gloss` in
  `globals.css`; the image card dims them the same way. Copied text is
  unchanged.
- Verse of the day: `src/data/daily_verses.json` is a curated list of verse
  keys in Quran order (Quran.com's `data/ayah_of_the_day.json` picks plus
  reviewed themed picks; rulings, narrative fragments and warnings about
  disbelievers were left out). `getDailyVerse(date)` picks one at random per
  day (hash of the Asia/Kolkata date) among the ones already translated; with
  none translated it falls back to a short translated verse. Shown on the home
  page by `DailyVerse`. Edit the JSON to change the list.

## SEO

Every page sets `alternates.canonical`. Pending suras and untranslated verses
are `noindex, follow` and stay out of the sitemap. Open Graph images come from
`ogCard()` in `src/lib/og.tsx` (site card, and `Quran <sura>:<aya>` for verse
pages). They are Latin-only on purpose: `next/og` (Satori) does not shape
Tamil and crashes on the KFGQPC Arabic, so never put verse text in them.

## Style

Tamil UI text throughout, plain modern register with Islamic phrasing where
natural (இன்ஷா அல்லாஹ், அல்ஹம்துலில்லாஹ்). No em or en dashes. Theme tokens
live in `src/app/globals.css` (light and `.dark`); Tailwind 4 with the
`@theme inline` colours (the root font size grows at 1536 px and 1920 px, so
size things in rem, not px; home, header and footer are `max-w-6xl`, the
verse column `max-w-3xl`) `bg`, `elev`, `soft`, `fg`, `muted`, `line`, `accent`,
`accent-soft`, `accent-fg`, `gold`, `gold-soft`, `gold-ink` (gold dark enough for small text; use it instead of `gold` for text). The theme follows `prefers-color-scheme` until the visitor picks one. A global `:focus-visible` outline is set in `globals.css`. Fonts: Noto Sans Tamil (UI),
Mukta Malar (verse text, `.verse` / `--font-verse`), KFGQPC Uthmanic Hafs
v18 (Arabic, `src/fonts/UthmanicHafs18.ttf`, free to use/distribute, no
modification). The font and `arabic_hafs.json` are a matched pair from the
same KFGQPC release: the Complex's encoding differs from Tanzil's (sukun is
U+06E1, silent-letter mark is U+0652, no tatweel under dagger alif), so do not
mix this font with Tanzil text or vice versa. Decorative sura names (home
page cards and rows, sura page heading, single-verse header) use Quran.com's `sura_names` ligature font
(`src/fonts/SuraNames.woff2`, from `verses.quran.foundation/fonts/quran/surah-names/v1/`)
via `SuraNameArt`: the zero-padded sura number (`004`) renders as the
calligraphic name, with the plain Arabic name as `sr-only` text. Al Qalam
(`src/fonts/AlQalam.ttf`) is only used by the Open Graph cards. The site
logo is `public/logo.webp` (header); `src/app/icon.png` and
`src/app/apple-icon.png` are resized from it. Each Arabic verse is followed by its Arabic-Indic number from
`ayaMarker()` in `src/lib/arabic.ts`, which the font draws inside the ayah
ornament; it is display-only and not part of copied text.

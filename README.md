# tamilquran.com

Reading site for the Faheem Tamil translation of the Quran by Faheem Jafar
(பஹீம் ஜாபர்). Arabic (KFGQPC Uthmanic Hafs text and font) alongside the Tamil, with per-verse
share links, adjustable font sizes, light/dark theme and live translation
progress.

The translation itself is authored in `faheems-quran-tamil-translation` and
synced to a MySQL database; this site only reads from that database.

## Run

```bash
npm i
cp .env.example .env.local   # set DATABASE_URL and NEXT_PUBLIC_SITE_URL
npm run dev
```

See `AGENTS.md` for the data model and project conventions.

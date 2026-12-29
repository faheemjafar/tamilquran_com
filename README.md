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

## License

The source code is open source under the [MIT License](LICENSE). You are free to
use, change and share it, as long as you keep the copyright notice crediting
Faheem Jafar.

The Tamil translation is not covered by the MIT License. It is
© Faheem Jafar, licensed under
[CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/): you may share it
with credit, but not publish altered versions.

The Arabic Quran text, fonts and recitations belong to their respective owners
and remain under their own terms.

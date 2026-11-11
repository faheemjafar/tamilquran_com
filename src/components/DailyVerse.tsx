import Link from "next/link";
import { ayaMarker, getArabicAya } from "@/lib/arabic";
import type { VerseRow } from "@/lib/db";

export function DailyVerse({ verse, suraName }: { verse: VerseRow; suraName: string }) {
  return (
    <section
      aria-label="இன்றைய வசனம்"
      className="rounded-xl border border-line bg-elev px-4 py-3 shadow-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="text-sm font-semibold">இன்றைய வசனம்</h2>
        <Link
          href={`/sura/${verse.sura}/${verse.aya}`}
          className="text-xs font-medium tabular-nums text-accent hover:underline"
        >
          {suraName} {verse.sura}:{verse.aya}
        </Link>
      </div>
      <p className="arabic mt-1 !text-2xl text-arabic-fg" lang="ar" dir="rtl">
        {getArabicAya(verse.sura, verse.aya)}&nbsp;<span className="text-accent" aria-hidden>{ayaMarker(verse.aya)}</span>
      </p>
      <p className="verse mt-1 !text-base text-verse-fg" lang="ta">
        {verse.text}
      </p>
    </section>
  );
}

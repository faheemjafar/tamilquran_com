import Link from "next/link";
import { ayaMarker, getArabicAya } from "@/lib/arabic";
import type { VerseRow } from "@/lib/db";
import { TamilText } from "./TamilText";

export function DailyVerse({ verse, suraName }: { verse: VerseRow; suraName: string }) {
  return (
    <section
      aria-label="இன்றைய வசனம்"
      className="pattern rounded-2xl border border-gold/30 bg-gold-soft/50 px-5 py-6 text-center sm:px-10 sm:py-8"
    >
      <h2 className="flex items-center justify-center gap-3 text-xs font-semibold tracking-wide text-gold-ink">
        <span aria-hidden className="h-px w-10 bg-gold/50" />
        இன்றைய வசனம்
        <span aria-hidden className="h-px w-10 bg-gold/50" />
      </h2>
      <p className="arabic mt-3 !text-center !text-3xl text-arabic-fg" lang="ar" dir="rtl">
        {getArabicAya(verse.sura, verse.aya)}&nbsp;<span className="text-accent" aria-hidden>{ayaMarker(verse.aya)}</span>
      </p>
      <p className="verse mx-auto mt-3 max-w-3xl text-pretty !text-lg text-verse-fg" lang="ta">
        <TamilText text={verse.text} />
      </p>
      <Link
        href={`/sura/${verse.sura}/${verse.aya}`}
        className="mt-3 inline-block text-sm font-medium tabular-nums text-accent hover:underline"
      >
        {suraName} {verse.sura}:{verse.aya}
      </Link>
    </section>
  );
}

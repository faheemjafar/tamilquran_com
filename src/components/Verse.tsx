import Link from "next/link";
import { ayaMarker, SAJDAH_MARK } from "@/lib/arabic";
import { TamilText } from "./TamilText";
import { VerseActions } from "./VerseActions";

type Props = {
  sura: number;
  aya: number;
  suraName: string;
  arabic: string;
  tamil: string | null;
  linkNumber?: boolean;
  pendingNote?: boolean;
};

export function Verse({ sura, aya, suraName, arabic, tamil, linkNumber = true, pendingNote = false }: Props) {
  const pending = tamil === null;
  const badge = (
    <span className="shrink-0 text-sm font-medium tabular-nums text-accent">
      {sura}:{aya}
    </span>
  );
  return (
    <article
      id={`aya-${aya}`}
      data-sura={sura}
      data-no-tamil={pending ? "" : undefined}
      className="scroll-mt-28 rounded-xl px-1 py-5 transition-colors sm:px-5"
      aria-labelledby={`aya-${aya}-label`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <span id={`aya-${aya}-label`} className="sr-only">
          {suraName} வசனம் {aya}
        </span>
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          {linkNumber ? (
            <Link href={`/sura/${sura}/${aya}`} title={`வசனம் ${sura}:${aya}`} className="rounded hover:underline">
              {badge}
            </Link>
          ) : (
            badge
          )}
          {arabic.includes(SAJDAH_MARK) && (
            <span
              title="ஸஜ்தா திலாவத் (ஓதலின் ஸஜ்தா) வசனம்"
              className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent"
            >
              ஸஜ்தா வசனம்
            </span>
          )}
        </div>
        <VerseActions sura={sura} aya={aya} suraName={suraName} />
      </div>
      <p className="arabic mt-2 text-arabic-fg" lang="ar" dir="rtl" data-arabic-line>
        <span data-verse-arabic>{arabic}</span>&nbsp;<span className="text-accent" aria-hidden>{ayaMarker(aya)}</span>
      </p>
      {pending ? (
        pendingNote && (
          <p className="mt-4 flex items-center gap-2 text-sm italic text-muted" lang="ta" data-tamil-line>
            <span aria-hidden className="size-1.5 rounded-full bg-gold" />
            இந்த வசனத்தின் மொழிபெயர்ப்பு விரைவில் வெளியிடப்படும், இன்ஷா அல்லாஹ்.
          </p>
        )
      ) : (
        <p className="verse mt-4 text-verse-fg" lang="ta" data-verse-tamil data-tamil-line>
          <TamilText text={tamil} />
        </p>
      )}
    </article>
  );
}

import Link from "next/link";
import { ayaMarker } from "@/lib/arabic";
import { VerseActions } from "./VerseActions";

type Props = {
  sura: number;
  aya: number;
  suraName: string;
  arabic: string;
  tamil: string | null;
  linkNumber?: boolean;
};

export function Verse({ sura, aya, suraName, arabic, tamil, linkNumber = true }: Props) {
  const pending = tamil === null;
  const badge = (
    <span
      className={`shrink-0 text-sm font-medium tabular-nums ${pending ? "text-muted" : "text-accent"}`}
    >
      {sura}:{aya}
    </span>
  );
  return (
    <article
      id={`aya-${aya}`}
      data-sura={sura}
      className={`scroll-mt-28 rounded-xl px-1 py-5 transition-colors sm:px-5 ${pending ? "opacity-80" : ""}`}
      aria-labelledby={`aya-${aya}-label`}
    >
      <div className="flex items-center justify-between gap-3">
        <span id={`aya-${aya}-label`} className="sr-only">
          {suraName} வசனம் {aya}
        </span>
        {linkNumber ? (
          <Link href={`/sura/${sura}/${aya}`} title={`வசனம் ${sura}:${aya}`} className="rounded hover:underline">
            {badge}
          </Link>
        ) : (
          badge
        )}
        <VerseActions sura={sura} aya={aya} suraName={suraName} />
      </div>
      <p className="arabic mt-2 text-arabic-fg" lang="ar" dir="rtl" data-arabic-line>
        <span data-verse-arabic>{arabic}</span>&nbsp;<span className="text-accent" aria-hidden>{ayaMarker(aya)}</span>
      </p>
      {pending ? (
        <p className="mt-4 flex items-center gap-2 text-sm italic text-muted" lang="ta" data-tamil-line>
          <span aria-hidden className="size-1.5 rounded-full bg-gold" />
          இந்த வசனத்தின் மொழிபெயர்ப்பு விரைவில் வெளியிடப்படும், இன்ஷா அல்லாஹ்.
        </p>
      ) : (
        <p className="verse mt-4 text-verse-fg" lang="ta" data-verse-tamil data-tamil-line>
          {tamil}
        </p>
      )}
    </article>
  );
}

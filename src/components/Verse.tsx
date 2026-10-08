import Link from "next/link";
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
      className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${
        pending ? "bg-soft text-muted" : "bg-accent-soft text-accent"
      }`}
    >
      {aya}
    </span>
  );
  return (
    <article
      id={`aya-${aya}`}
      className={`scroll-mt-28 rounded-xl px-1 py-5 sm:px-5 ${pending ? "opacity-80" : ""}`}
      aria-labelledby={`aya-${aya}-label`}
    >
      <div className="flex items-center justify-between gap-3">
        <span id={`aya-${aya}-label`} className="sr-only">
          {suraName} வசனம் {aya}
        </span>
        {linkNumber ? (
          <Link href={`/sura/${sura}/${aya}`} title={`வசனம் ${sura}:${aya}`} className="rounded-full">
            {badge}
          </Link>
        ) : (
          badge
        )}
        <VerseActions sura={sura} aya={aya} suraName={suraName} arabic={arabic} tamil={tamil} />
      </div>
      <p className="arabic mt-3" lang="ar" dir="rtl">
        {arabic}
      </p>
      {pending ? (
        <p className="mt-3 flex items-center gap-2 text-sm italic text-muted" lang="ta">
          <span aria-hidden className="size-1.5 rounded-full bg-gold" />
          இந்த வசனத்தின் மொழிபெயர்ப்பு விரைவில் வெளியிடப்படும், இன்ஷா அல்லாஹ்.
        </p>
      ) : (
        <p className="verse mt-3" lang="ta">
          {tamil}
        </p>
      )}
    </article>
  );
}

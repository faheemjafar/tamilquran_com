import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingSettings } from "@/components/ReadingSettings";
import { SuraNameArt } from "@/components/SuraNameArt";
import { Verse } from "@/components/Verse";
import { getArabicAya, getAyaCount } from "@/lib/arabic";
import { getSuraMeta, getVerseTranslation } from "@/lib/db";
import { SITE_NAME } from "@/lib/site";
import { SURA_COUNT } from "@/lib/suras";

export const dynamic = "force-dynamic";

type Params = { id: string; aya: string };

async function resolve(params: Promise<Params>) {
  const p = await params;
  const sura = Number(p.id), aya = Number(p.aya);
  const meta = await getSuraMeta(sura);
  if (!meta || !Number.isInteger(aya) || aya < 1 || aya > getAyaCount(sura)) return null;
  return { sura, aya, meta };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const tamil = await getVerseTranslation(r.sura, r.aya);
  const title = `${r.meta.ta} ${r.sura}:${r.aya}`;
  const text = tamil ?? getArabicAya(r.sura, r.aya);
  const description = text.length > 160 ? `${text.slice(0, 157).trimEnd()}...` : text;
  const summary = `ஸூரா ${r.meta.ta}, வசனம் ${r.aya}`;
  return {
    title,
    description,
    alternates: { canonical: `/sura/${r.sura}/${r.aya}` },
    robots: tamil === null ? { index: false, follow: true } : undefined,
    openGraph: { title: `${title} | ${SITE_NAME}`, description: summary, type: "article", siteName: SITE_NAME, locale: "ta_IN" },
    twitter: { card: "summary", title, description: summary },
  };
}

export default async function VersePage({ params }: { params: Promise<Params> }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { sura, aya, meta } = r;
  const tamil = await getVerseTranslation(sura, aya);
  const total = getAyaCount(sura);
  const prev =
    aya > 1 ? { sura, aya: aya - 1 } : sura > 1 ? { sura: sura - 1, aya: getAyaCount(sura - 1) } : null;
  const next = aya < total ? { sura, aya: aya + 1 } : sura < SURA_COUNT ? { sura: sura + 1, aya: 1 } : null;
  const link = "rounded-lg border border-line bg-elev px-3 py-2 text-sm transition hover:bg-soft sm:py-1.5";

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      <nav className="flex items-center justify-between gap-3 text-sm text-muted">
        <Link href={`/sura/${sura}#aya-${aya}`} className="min-w-0 truncate py-1 hover:text-fg">
          ← {meta.ta} முழுவதும்
        </Link>
        <span className="shrink-0 tabular-nums">
          {sura}:{aya}
        </span>
      </nav>

      <div className="mt-4 border-y border-line py-1.5 sm:py-2">
        <ReadingSettings tamil={tamil !== null} />
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-elev shadow-sm">
        <div className="border-b border-line px-4 py-3 text-center text-sm text-muted sm:px-5">
          ஸூரா {sura}. {meta.ta} <SuraNameArt meta={meta} className="mx-1 align-middle text-2xl text-fg/80" />, வசனம் {aya}
        </div>
        <div className="px-2 sm:px-0">
          <Verse sura={sura} aya={aya} suraName={meta.ta} arabic={getArabicAya(sura, aya)} tamil={tamil} linkNumber={false} pendingNote />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        {prev ? (
          <Link href={`/sura/${prev.sura}/${prev.aya}`} className={link}>
            ← வசனம் {prev.sura === sura ? prev.aya : `${prev.sura}:${prev.aya}`}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/sura/${next.sura}/${next.aya}`} className={link}>
            வசனம் {next.sura === sura ? next.aya : `${next.sura}:${next.aya}`} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}

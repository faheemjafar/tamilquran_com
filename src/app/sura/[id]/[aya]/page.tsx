import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Verse } from "@/components/Verse";
import { getArabicAya, getAyaCount } from "@/lib/arabic";
import { getSuraMeta, getVerseTranslation } from "@/lib/db";
import { SITE_NAME } from "@/lib/site";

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
  const description = tamil ?? getArabicAya(r.sura, r.aya);
  return {
    title,
    description,
    alternates: { canonical: `/sura/${r.sura}/${r.aya}` },
    robots: tamil === null ? { index: false, follow: true } : undefined,
    openGraph: { title: `${title} | ${SITE_NAME}`, description, type: "article", siteName: SITE_NAME, locale: "ta_IN" },
    twitter: { card: "summary", title, description },
  };
}

export default async function VersePage({ params }: { params: Promise<Params> }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { sura, aya, meta } = r;
  const tamil = await getVerseTranslation(sura, aya);
  const total = getAyaCount(sura);
  const link = "rounded-lg border border-line bg-elev px-3 py-2 text-sm transition hover:bg-soft sm:py-1.5";

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <nav className="flex items-center justify-between gap-3 text-sm text-muted">
        <Link href={`/sura/${sura}#aya-${aya}`} className="min-w-0 truncate py-1 hover:text-fg">
          ← {meta.ta} முழுவதும்
        </Link>
        <span className="shrink-0 tabular-nums">
          {sura}:{aya}
        </span>
      </nav>

      <div className="mt-6 rounded-2xl border border-line bg-elev shadow-sm">
        <div className="border-b border-line px-4 py-3 text-center text-sm text-muted sm:px-5">
          ஸூரா {sura}. {meta.ta} <span className="arabic !text-lg" lang="ar">{meta.ar}</span>, வசனம் {aya}
        </div>
        <div className="px-2 sm:px-0">
          <Verse sura={sura} aya={aya} suraName={meta.ta} arabic={getArabicAya(sura, aya)} tamil={tamil} linkNumber={false} />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        {aya > 1 ? (
          <Link href={`/sura/${sura}/${aya - 1}`} className={link}>
            ← வசனம் {aya - 1}
          </Link>
        ) : (
          <span />
        )}
        {aya < total ? (
          <Link href={`/sura/${sura}/${aya + 1}`} className={link}>
            வசனம் {aya + 1} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}

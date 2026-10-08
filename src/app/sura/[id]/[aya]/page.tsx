import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Verse } from "@/components/Verse";
import { getArabicAya, getAyaCount } from "@/lib/arabic";
import { getVerseTranslation } from "@/lib/db";
import { SITE_NAME } from "@/lib/site";
import { getSuraMeta } from "@/lib/suras";

export const revalidate = 60;

type Params = { id: string; aya: string };

async function resolve(params: Promise<Params>) {
  const p = await params;
  const sura = Number(p.id), aya = Number(p.aya);
  const meta = getSuraMeta(sura);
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
    openGraph: { title: `${title} | ${SITE_NAME}`, description, type: "article" },
    twitter: { card: "summary", title, description },
  };
}

export default async function VersePage({ params }: { params: Promise<Params> }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { sura, aya, meta } = r;
  const tamil = await getVerseTranslation(sura, aya);
  const total = getAyaCount(sura);
  const link = "rounded-lg border border-line bg-elev px-3 py-1.5 text-sm transition hover:bg-soft";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <nav className="flex items-center justify-between text-sm text-muted">
        <Link href={`/sura/${sura}#aya-${aya}`} className="hover:text-fg">
          ← {meta.ta} முழுவதும்
        </Link>
        <span>
          {sura}:{aya}
        </span>
      </nav>

      <div className="mt-6 rounded-2xl border border-line bg-elev shadow-sm">
        <div className="border-b border-line px-5 py-3 text-center text-sm text-muted">
          ஸூரா {sura}. {meta.ta} <span className="arabic !text-lg" lang="ar">{meta.ar}</span>, வசனம் {aya}
        </div>
        <Verse sura={sura} aya={aya} suraName={meta.ta} arabic={getArabicAya(sura, aya)} tamil={tamil} linkNumber={false} />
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

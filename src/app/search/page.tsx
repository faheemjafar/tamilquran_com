import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SearchBox } from "@/components/SearchBox";
import { SuraCard } from "@/components/SuraCard";
import { getAyaCount } from "@/lib/arabic";
import { getProgress, getSuras, searchTranslation, SEARCH_LIMIT } from "@/lib/db";
import { isSuraId } from "@/lib/suras";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "தேடல்",
  robots: { index: false, follow: true },
};

function Highlight({ text, q }: { text: string; q: string }) {
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return parts.map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded bg-gold-soft px-0.5 text-fg">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : (raw ?? "")).trim().slice(0, 100);

  const ref = q.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
  if (ref) {
    const sura = Number(ref[1]), aya = Number(ref[2]);
    if (isSuraId(sura) && aya >= 1 && aya <= getAyaCount(sura)) redirect(`/sura/${sura}/${aya}`);
  }

  const [suras, progress, verses] = q
    ? await Promise.all([getSuras(), getProgress(), q.length > 1 ? searchTranslation(q) : []])
    : [[], null, []];
  const lower = q.toLowerCase();
  const suraHits = suras.filter(
    (s) =>
      String(s.id) === q ||
      (q.length > 1 &&
        (s.ta.includes(q) || s.meaning.includes(q) || s.ar.includes(q) || s.en.toLowerCase().includes(lower))),
  );
  const more = verses.length > SEARCH_LIMIT;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      <h1 className="text-xl font-semibold">தேடல்</h1>
      <div className="mt-4">
        <SearchBox defaultValue={q} autoFocus={!q} />
      </div>

      {q && suraHits.length === 0 && verses.length === 0 && (
        <p className="mt-8 text-center text-muted">
          &ldquo;{q}&rdquo; என்பதற்கு எதுவும் கிடைக்கவில்லை. மொழிபெயர்க்கப்பட்ட வசனங்களில் மட்டுமே தேட முடியும்.
        </p>
      )}

      {progress && suraHits.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold text-muted">அத்தியாயங்கள்</h2>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
            {suraHits.map((meta) => (
              <SuraCard key={meta.id} meta={meta} progress={progress.suras[meta.id - 1]} />
            ))}
          </div>
        </section>
      )}

      {verses.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold text-muted">
            வசனங்கள் ({more ? `முதல் ${SEARCH_LIMIT}` : verses.length})
          </h2>
          <ul className="mt-1 divide-y divide-line">
            {verses.slice(0, SEARCH_LIMIT).map((v) => (
              <li key={`${v.sura}:${v.aya}`} className="py-4">
                <Link
                  href={`/sura/${v.sura}/${v.aya}`}
                  className="text-sm font-medium tabular-nums text-accent hover:underline"
                >
                  {suras[v.sura - 1]?.ta} {v.sura}:{v.aya}
                </Link>
                <p className="verse mt-1.5 !text-lg text-verse-fg" lang="ta">
                  <Highlight text={v.text} q={q} />
                </p>
              </li>
            ))}
          </ul>
          {more && (
            <p className="mt-4 text-center text-sm text-muted">
              மேலும் முடிவுகள் உள்ளன; தேடலைச் சற்று விரிவாக்கிப் பாருங்கள்.
            </p>
          )}
        </section>
      )}
    </div>
  );
}

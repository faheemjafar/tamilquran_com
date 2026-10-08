import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingSettings } from "@/components/ReadingSettings";
import { Verse } from "@/components/Verse";
import { BismillahArt } from "@/components/BismillahArt";
import { getArabicAya, getAyaCount, hasBismillahHeading } from "@/lib/arabic";
import { getProgress, getSuraTranslation } from "@/lib/db";
import { getSuraMeta, PLACE_TA, SURA_COUNT, SURAS } from "@/lib/suras";

export const revalidate = 60;

type Params = { id: string };

export function generateStaticParams() {
  return SURAS.map((s) => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const meta = getSuraMeta(Number((await params).id));
  if (!meta) return {};
  return {
    title: `${meta.ta} (${meta.en})`,
    description: `ஸூரா ${meta.ta} (${meta.meaning}) தமிழ் மொழிபெயர்ப்பு, அரபு மூலத்துடன்.`,
  };
}

function SuraNav({ id }: { id: number }) {
  const prev = id > 1 ? SURAS[id - 2] : null;
  const next = id < SURA_COUNT ? SURAS[id] : null;
  const cls =
    "flex min-w-0 items-center gap-2 rounded-lg border border-line bg-elev px-3 py-2 text-sm transition hover:bg-soft";
  return (
    <nav aria-label="அத்தியாய வழிசெலுத்தல்" className="flex items-center justify-between gap-3">
      {prev ? (
        <Link href={`/sura/${prev.id}`} className={cls}>
          <span aria-hidden>←</span>
          <span className="truncate">
            {prev.id}. {prev.ta}
          </span>
        </Link>
      ) : (
        <span />
      )}
      <Link href="/#suras" className="text-sm text-muted hover:text-fg">
        அனைத்தும்
      </Link>
      {next ? (
        <Link href={`/sura/${next.id}`} className={cls}>
          <span className="truncate">
            {next.id}. {next.ta}
          </span>
          <span aria-hidden>→</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export default async function SuraPage({ params }: { params: Promise<Params> }) {
  const id = Number((await params).id);
  const meta = getSuraMeta(id);
  if (!meta) notFound();

  const [translation, progress] = await Promise.all([getSuraTranslation(id), getProgress()]);
  const total = getAyaCount(id);
  const sp = progress.suras[id - 1];
  const done = sp.done;

  const verses = Array.from({ length: total }, (_, i) => {
    const aya = i + 1;
    return { aya, arabic: getArabicAya(id, aya), tamil: translation[aya] ?? null };
  });
  const firstPending = verses.find((v) => v.tamil === null)?.aya ?? null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <SuraNav id={id} />

      <header className="mt-6 rounded-2xl border border-line bg-elev p-6 text-center shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-muted">ஸூரா {id}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{meta.ta}</h1>
        <p className="arabic mt-1 !text-4xl text-accent" lang="ar">
          {meta.ar}
        </p>
        <p className="mt-2 text-sm text-muted">
          {meta.meaning} · {meta.en} · {PLACE_TA[meta.place]}வில் அருளப்பட்டது · {total} வசனங்கள்
        </p>
        {sp.status === "ongoing" && (
          <div className="mx-auto mt-4 max-w-sm">
            <div className="h-1.5 overflow-hidden rounded-full bg-soft">
              <div className="h-full rounded-full bg-accent" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted">
              {done} / {total} வசனங்கள் மொழிபெயர்க்கப்பட்டுள்ளன; மீதமுள்ளவை நடைபெற்று வருகின்றன, இன்ஷா அல்லாஹ்.
            </p>
          </div>
        )}
        {sp.status === "completed" && (
          <p className="mt-3 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
            இந்த அத்தியாயம் முழுமையாக மொழிபெயர்க்கப்பட்டுள்ளது, அல்ஹம்துலில்லாஹ்.
          </p>
        )}
      </header>

      <div className="sticky top-[57px] z-20 -mx-4 mt-6 border-y border-line bg-bg/90 px-4 py-2 backdrop-blur">
        <ReadingSettings />
      </div>

      {hasBismillahHeading(id) && (
        <div className="mt-8">
          <BismillahArt size="md" />
        </div>
      )}

      <div className="mt-4 divide-y divide-line">
        {verses.map((v) => (
          <div key={v.aya}>
            {firstPending === v.aya && firstPending <= total && (
              <div className="my-4 rounded-xl border border-dashed border-gold/50 bg-gold-soft/60 px-4 py-3 text-sm">
                <p className="font-medium">
                  வசனம் {firstPending} முதல் {total} வரை மொழிபெயர்ப்பு நடைபெற்று வருகிறது.
                </p>
                <p className="mt-0.5 text-muted">
                  அரபு மூலம் மட்டும் கீழே உள்ளது; தமிழ் மொழிபெயர்ப்பு ஒவ்வொரு வசனமாகச்
                  சேர்க்கப்படும், இன்ஷா அல்லாஹ்.
                </p>
              </div>
            )}
            <Verse sura={id} aya={v.aya} suraName={meta.ta} arabic={v.arabic} tamil={v.tamil} />
          </div>
        ))}
      </div>

      <p className="arabic mt-10 !text-center !text-2xl text-muted" lang="ar" aria-hidden>
        ۞
      </p>
      <div className="mt-6">
        <SuraNav id={id} />
      </div>
    </div>
  );
}

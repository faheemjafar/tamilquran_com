import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaySuraButton } from "@/components/PlaySuraButton";
import { ReadingSettings } from "@/components/ReadingSettings";
import { ReadingTracker } from "@/components/ReadingTracker";
import { Verse } from "@/components/Verse";
import { BismillahArt } from "@/components/BismillahArt";
import { getArabicAya, getAyaCount, hasBismillahHeading } from "@/lib/arabic";
import { getProgress, getSuraMeta, getSuras, getSuraTranslation, type Progress } from "@/lib/db";
import { PLACE_TA, type SuraMeta } from "@/lib/suras";

export const dynamic = "force-dynamic";

type Params = { id: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const meta = await getSuraMeta(Number((await params).id));
  if (!meta) return {};
  const pending = (await getProgress()).suras[meta.id - 1].status === "pending";
  return {
    title: `${meta.ta} (${meta.en})`,
    description: `ஸூரா ${meta.ta} (${meta.meaning}) தமிழ் மொழிபெயர்ப்பு, அரபு மூலத்துடன்.`,
    alternates: { canonical: `/sura/${meta.id}` },
    robots: pending ? { index: false, follow: true } : undefined,
  };
}

type NavProps = { id: number; progress: Progress; suras: SuraMeta[] };

function NavLink({ id, dir, progress, suras }: NavProps & { dir: "prev" | "next" }) {
  const meta = suras[id - 1];
  const pending = progress.suras[id - 1].status === "pending";
  const arrow = <span aria-hidden>{dir === "prev" ? "←" : "→"}</span>;
  const label = (
    <span className={`min-w-0 leading-snug sm:truncate ${dir === "next" ? "text-right sm:text-left" : ""}`}>
      <span className="hidden sm:inline">{meta.id}. </span>
      {meta.ta}
      {pending && <span className="ml-1.5 hidden text-xs text-muted sm:inline">· விரைவில்</span>}
    </span>
  );
  const cls = `flex min-w-0 flex-1 basis-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm sm:flex-none sm:max-w-[45%] ${
    dir === "next" ? "justify-end" : ""
  }`;
  if (pending)
    return (
      <span
        title="இந்த அத்தியாயத்தின் மொழிபெயர்ப்பு இன்னும் தொடங்கப்படவில்லை"
        className={`${cls} cursor-not-allowed border-dashed border-line bg-bg text-muted`}
      >
        {dir === "prev" && arrow}
        {label}
        {dir === "next" && arrow}
      </span>
    );
  return (
    <Link href={`/sura/${id}`} className={`${cls} border-line bg-elev transition hover:bg-soft`}>
      {dir === "prev" && arrow}
      {label}
      {dir === "next" && arrow}
    </Link>
  );
}

function SuraNav({ id, progress, suras }: NavProps) {
  const gap = <span className="flex-1 basis-0 sm:flex-none" />;
  return (
    <nav aria-label="அத்தியாய வழிசெலுத்தல்" className="flex items-center justify-between gap-3">
      {suras[id - 2] ? <NavLink id={id - 1} dir="prev" progress={progress} suras={suras} /> : gap}
      <Link href="/#suras" className="hidden shrink-0 px-1 py-2 text-sm text-muted hover:text-fg sm:block">
        அனைத்தும்
      </Link>
      {suras[id] ? <NavLink id={id + 1} dir="next" progress={progress} suras={suras} /> : gap}
    </nav>
  );
}

export default async function SuraPage({ params }: { params: Promise<Params> }) {
  const id = Number((await params).id);
  const meta = await getSuraMeta(id);
  if (!meta) notFound();

  const [translation, progress, suras] = await Promise.all([getSuraTranslation(id), getProgress(), getSuras()]);
  const total = getAyaCount(id);
  const sp = progress.suras[id - 1];
  const done = sp.done;

  const verses = Array.from({ length: total }, (_, i) => {
    const aya = i + 1;
    return { aya, arabic: getArabicAya(id, aya), tamil: translation[aya] ?? null };
  });
  const firstPending = verses.find((v) => v.tamil === null)?.aya ?? null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-4 sm:py-6">
      <ReadingTracker sura={id} name={meta.ta} />
      <SuraNav id={id} progress={progress} suras={suras} />

      <header className="mt-4 rounded-2xl border border-line bg-elev p-4 text-center shadow-sm sm:mt-6 sm:p-6">
        <p className="text-xs text-muted">ஸூரா {id}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{meta.ta}</h1>
        <p className="arabic mt-1 !text-center !text-3xl text-accent sm:!text-4xl" lang="ar">
          {meta.ar}
        </p>
        <p className="mt-2 text-lg text-fg sm:text-xl">{meta.meaning}</p>
        <p className="mt-1 text-sm text-muted">
          {meta.en} · {PLACE_TA[meta.place]}வில் அருளப்பட்டது · {total} வசனங்கள்
        </p>
        {sp.status === "ongoing" && (
          <div className="mx-auto mt-4 max-w-sm">
            <div className="h-1.5 overflow-hidden rounded-full bg-soft">
              <div className="h-full rounded-full bg-accent" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted">
              {done} / {total} வசனங்கள் மொழிபெயர்க்கப்பட்டுள்ளன; மீதமுள்ளவற்றின் மொழிபெயர்ப்புப் பணிகள் விரைவில் முடிவடையும், இன்ஷா அல்லாஹ்.
            </p>
          </div>
        )}
        {sp.status === "pending" && (
          <p className="mt-3 inline-block rounded-full bg-soft px-3 py-1 text-xs text-muted">
            இந்த அத்தியாயத்தின் மொழிபெயர்ப்பு விரைவில் தொடங்கப்படும், இன்ஷா அல்லாஹ்.
          </p>
        )}
        {sp.status === "completed" && (
          <p className="mt-3 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
            இந்த அத்தியாயம் முழுமையாக மொழிபெயர்க்கப்பட்டுள்ளது, அல்ஹம்துலில்லாஹ்.
          </p>
        )}
        <div>
          <PlaySuraButton sura={id} name={meta.ta} bismillah={hasBismillahHeading(id)} />
        </div>
      </header>

      <div className="sticky top-[57px] z-20 -mx-4 mt-4 border-y border-line bg-bg/90 px-4 py-1.5 backdrop-blur sm:mt-6 sm:py-2">
        <ReadingSettings />
      </div>

      {hasBismillahHeading(id) && (
        <div className="mt-8">
          <BismillahArt uthmani />
        </div>
      )}

      <div className="mx-auto mt-4 max-w-3xl divide-y divide-line">
        {verses.map((v) => (
          <div key={v.aya}>
            {firstPending === v.aya && (
              <div className="my-4 rounded-xl border border-dashed border-gold/50 bg-gold-soft/60 px-4 py-3 text-sm">
                <p className="font-medium">
                  {firstPending > 1
                    ? `வசனம் ${firstPending - 1} வரை மட்டுமே மொழிபெயர்ப்பு நிறைவுற்றுள்ளது.`
                    : "இந்த அத்தியாயத்தின் மொழிபெயர்ப்பு இன்னும் தொடங்கப்படவில்லை."}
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
        <SuraNav id={id} progress={progress} suras={suras} />
      </div>
    </div>
  );
}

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
  return (
    <Link
      href={`/sura/${id}`}
      title={pending ? "இந்த அத்தியாயத்தின் மொழிபெயர்ப்பு இன்னும் தொடங்கப்படவில்லை; அரபு மூலம் மட்டும்" : undefined}
      className={`${cls} border-line transition hover:bg-soft ${pending ? "border-dashed bg-bg text-muted" : "bg-elev"}`}
    >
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

function PendingBar({ id, progress, suras }: NavProps) {
  const readable = suras.filter((m) => progress.suras[m.id - 1].status !== "pending");
  const btn = "shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition";
  return (
    <div className="sticky top-[calc(3.5rem+1px)] z-20 -mx-4 mt-4 border-y border-gold/40 bg-gold-soft px-4 py-2 sm:mt-6">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <p className="text-sm font-medium text-gold-ink">
          இந்த அத்தியாயத்திற்குத் தமிழ் மொழிபெயர்ப்பு இன்னும் இல்லை; அரபு மூலம் மட்டும்.
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {readable.slice(0, 2).map((m) => (
            <Link key={m.id} href={`/sura/${m.id}`} className={`${btn} bg-accent text-accent-fg hover:opacity-90`}>
              தமிழில்: {m.ta}
            </Link>
          ))}
          {readable.length > 2 && (
            <Link href="/#suras" className={`${btn} border border-accent/40 text-accent hover:bg-accent-soft`}>
              மற்றவை
            </Link>
          )}
          <a
            href={`https://quran.com/${id}?translations=50`}
            target="_blank"
            rel="noreferrer"
            title="Quran.com தளத்தில் ஜான் டிரஸ்ட் தமிழ் மொழிபெயர்ப்புடன்"
            className={`${btn} border border-line bg-elev text-fg hover:bg-soft`}
          >
            Quran.com ↗
          </a>
        </div>
      </div>
    </div>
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

      <header className="mt-4 rounded-2xl border border-line bg-elev px-4 py-3 text-center shadow-sm sm:px-6 sm:py-4">
        <p className="text-xs text-muted">ஸூரா {id}</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{meta.ta}</h1>
        <p className="arabic !text-center !text-3xl !leading-normal text-accent sm:!text-4xl" lang="ar">
          {meta.ar}
        </p>
        <p className="text-lg text-fg sm:text-xl">{meta.meaning}</p>
        <p className="text-sm text-muted">
          {meta.en} · {PLACE_TA[meta.place]}வில் அருளப்பட்டது · {total} வசனங்கள்
        </p>
        {sp.status === "ongoing" && (
          <div className="mx-auto mt-2 max-w-sm">
            <div className="h-1.5 overflow-hidden rounded-full bg-soft">
              <div className="h-full rounded-full bg-accent" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            <p className="mt-1 text-xs text-muted">
              {done} / {total} வசனங்கள் மொழிபெயர்க்கப்பட்டுள்ளன; மீதமுள்ளவற்றின் மொழிபெயர்ப்புப் பணிகள் விரைவில் முடிவடையும், இன்ஷா அல்லாஹ்.
            </p>
          </div>
        )}
        {sp.status === "pending" && (
          <p className="mt-2 inline-block rounded-full bg-soft px-3 py-1 text-xs text-muted">
            இந்த அத்தியாயத்தின் மொழிபெயர்ப்பு விரைவில் தொடங்கப்படும், இன்ஷா அல்லாஹ்.
          </p>
        )}
        {sp.status === "completed" && (
          <p className="mt-2 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
            இந்த அத்தியாயம் முழுமையாக மொழிபெயர்க்கப்பட்டுள்ளது, அல்ஹம்துலில்லாஹ்.
          </p>
        )}
        <div>
          <PlaySuraButton sura={id} name={meta.ta} bismillah={hasBismillahHeading(id)} />
        </div>
      </header>

      {sp.status === "pending" ? (
        <PendingBar id={id} progress={progress} suras={suras} />
      ) : (
        <div className="sticky top-[calc(3.5rem+1px)] z-20 -mx-4 mt-4 border-y border-line bg-bg/90 px-4 py-1.5 backdrop-blur sm:mt-6 sm:py-2">
          <ReadingSettings verses={total} />
        </div>
      )}

      {hasBismillahHeading(id) && (
        <div className="mt-8">
          <BismillahArt uthmani />
        </div>
      )}

      <div data-mushaf className="mx-auto mt-4 max-w-3xl divide-y divide-line">
        {verses.map((v) => (
          <div key={v.aya}>
            {firstPending === v.aya && firstPending > 1 && (
              <div data-mushaf-hide className="my-4 rounded-xl border border-dashed border-gold/50 bg-gold-soft/60 px-4 py-3 text-sm">
                <p className="font-medium">வசனம் {firstPending - 1} வரை மட்டுமே மொழிபெயர்ப்பு நிறைவுற்றுள்ளது.</p>
                <p className="mt-0.5 text-muted">
                  அரபு மூலம் மட்டும் கீழே உள்ளது; தமிழ் மொழிபெயர்ப்பு ஒவ்வொரு வசனமாகச்
                  சேர்க்கப்படும், இன்ஷா அல்லாஹ்.
                </p>
              </div>
            )}
            <Verse sura={id} aya={v.aya} suraName={meta.ta} arabic={v.arabic} tamil={v.tamil} pendingNote />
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

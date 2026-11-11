import type { Metadata } from "next";
import Link from "next/link";
import { ProgressCard } from "@/components/ProgressCard";
import { SuraCard } from "@/components/SuraCard";
import { BismillahArt } from "@/components/BismillahArt";
import { ContinueReading } from "@/components/ContinueReading";
import { DailyVerse } from "@/components/DailyVerse";
import { getDailyVerse, getProgress, getSuras } from "@/lib/db";
import { SITE_NAME, SITE_URL, TRANSLATOR } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

const GRID = "grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3";

export default async function HomePage() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const [progress, SURAS, daily] = await Promise.all([getProgress(), getSuras(), getDailyVerse(today)]);
  const isPending = (id: number) => progress.suras[id - 1].status === "pending";
  const started = SURAS.filter((m) => !isPending(m.id));
  const pending = SURAS.filter((m) => isPending(m.id));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ta",
  };

  return (
    <div className="mx-auto max-w-5xl px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="pattern -mx-4 border-b border-line px-4 py-4 text-center sm:py-5">
        <BismillahArt size="md" />
        <h1 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
          திருக்குர்ஆன், தமிழில்
        </h1>
        <p className="mx-auto mt-1 max-w-3xl text-pretty text-sm text-muted">
          அரபு மூலத்திலிருந்து நேரடியாக எளிய தமிழில் வசனம் வசனமாக மொழிபெயர்க்கப்பட்டு வருகிறது.
        </p>
        <p className="mt-1 text-sm text-muted">
          மொழிபெயர்ப்பாளர்:{" "}
          <Link href="/about" className="font-medium text-fg underline-offset-4 hover:underline">
            {TRANSLATOR.ta}
          </Link>{" "}
          ({TRANSLATOR.en})
        </p>
        <ContinueReading />
      </section>

      <div className="mt-4">
        <ProgressCard progress={progress} />
      </div>

      <section id="suras" className="mt-6 scroll-mt-20">
        <h2 className="mb-3 text-xl font-semibold">அத்தியாயங்கள் (ஸூராக்கள்)</h2>
        <div className={GRID}>
          {started.map((meta) => (
            <SuraCard key={meta.id} meta={meta} progress={progress.suras[meta.id - 1]} />
          ))}
        </div>
      </section>

      {daily && (
        <div className="my-8 sm:my-10">
          <DailyVerse verse={daily} suraName={SURAS[daily.sura - 1]?.ta ?? ""} />
        </div>
      )}

      {pending.length > 0 && (
        <section className={daily ? "" : "mt-6"}>
          <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <h2 className="text-xl font-semibold">வரவிருக்கும் அத்தியாயங்கள்</h2>
            <p className="text-xs text-muted">
              இவற்றின் மொழிபெயர்ப்பு இன்னும் தொடங்கப்படவில்லை; ஒவ்வொன்றாக, இன்ஷா அல்லாஹ், சேர்க்கப்படும்.
            </p>
          </div>
          <div className={GRID}>
            {pending.map((meta) => (
              <SuraCard key={meta.id} meta={meta} progress={progress.suras[meta.id - 1]} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

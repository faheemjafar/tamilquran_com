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
          மொழிபெயர்ப்புப் பணிகள் நடைபெற்று வருகிறது. அல்ஹம்துலில்லாஹ்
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

      {daily && (
        <div className="mt-4">
          <DailyVerse verse={daily} suraName={SURAS[daily.sura - 1]?.ta ?? ""} />
        </div>
      )}

      <section id="suras" className="mt-6 scroll-mt-20">
        <h2 className="mb-3 text-xl font-semibold">அத்தியாயங்கள் (ஸூராக்கள்)</h2>
        <div className={GRID}>
          {started.map((meta) => (
            <SuraCard key={meta.id} meta={meta} progress={progress.suras[meta.id - 1]} />
          ))}
        </div>
      </section>

      {pending.length > 0 && (
        <details open className="group mt-8 rounded-xl border border-line bg-elev shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
            <div>
              <h2 className="font-semibold">
                வரவிருக்கும் அத்தியாயங்கள்{" "}
                <span className="text-sm font-normal tabular-nums text-muted">({pending.length})</span>
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                இவற்றின் மொழிபெயர்ப்பு இன்னும் தொடங்கப்படவில்லை; ஒவ்வொன்றாக, இன்ஷா அல்லாஹ், சேர்க்கப்படும். அதுவரை அரபு மூலத்தை வாசிக்கலாம், கேட்கலாம்.
              </p>
            </div>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="shrink-0 text-muted transition group-open:rotate-180"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-x-6 border-t border-line px-4 py-2 sm:grid-cols-2 lg:grid-cols-3">
            {pending.map((meta) => (
              <li key={meta.id} className="min-w-0">
                <Link
                  href={`/sura/${meta.id}`}
                  className="-mx-2 flex min-w-0 items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-soft"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-soft text-xs font-semibold tabular-nums text-muted">
                    {meta.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="truncate text-sm font-medium">{meta.ta}</h3>
                      <span className="arabic !text-lg !leading-none text-fg/70" lang="ar">
                        {meta.ar}
                      </span>
                    </div>
                    <p className="truncate text-xs text-muted">
                      {meta.meaning} · {progress.suras[meta.id - 1].total} வசனங்கள்
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

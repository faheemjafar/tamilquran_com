import type { Metadata } from "next";
import Link from "next/link";
import { ProgressCard } from "@/components/ProgressCard";
import { SuraCard } from "@/components/SuraCard";
import { BismillahArt } from "@/components/BismillahArt";
import { ContinueReading } from "@/components/ContinueReading";
import { SearchBox } from "@/components/SearchBox";
import { getProgress, getSuras } from "@/lib/db";
import { SITE_NAME, SITE_URL, TRANSLATOR } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

export default async function HomePage() {
  const [progress, SURAS] = await Promise.all([getProgress(), getSuras()]);
  const available = progress.suras.filter((s) => s.status !== "pending");
  const continueFrom = progress.suras.find((s) => s.status === "ongoing") ?? available.at(-1);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ta",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="pattern -mx-4 border-b border-line px-4 py-6 text-center sm:py-10">
        <BismillahArt />
        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          திருக்குர்ஆன், தமிழில்
        </h1>
        <p className="mx-auto mt-2 max-w-3xl text-pretty text-sm text-muted sm:text-base">
          அரபு மூலத்திலிருந்து நேரடியாக எளிய தமிழில் வசனம் வசனமாக மொழிபெயர்க்கப்பட்டு வருகிறது.
        </p>
        <p className="mt-1.5 text-sm text-muted">
          மொழிபெயர்ப்பாளர்:{" "}
          <Link href="/about" className="font-medium text-fg underline-offset-4 hover:underline">
            {TRANSLATOR.ta}
          </Link>{" "}
          ({TRANSLATOR.en})
        </p>
        {continueFrom && (
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
            <ContinueReading />
            <Link
              href={`/sura/${continueFrom.id}`}
              className="rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg shadow-sm transition hover:opacity-90 sm:py-2"
            >
              {SURAS[continueFrom.id - 1]?.ta} வாசிக்க
            </Link>
            <a
              href="#suras"
              className="rounded-full border border-line bg-elev px-4 py-2.5 text-sm font-medium transition hover:bg-soft sm:py-2"
            >
              அனைத்து அத்தியாயங்களும்
            </a>
          </div>
        )}
      </section>

      <div className="mt-6 sm:mt-8">
        <ProgressCard progress={progress} />
      </div>

      <section id="suras" className="mt-8 scroll-mt-20 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-semibold">அத்தியாயங்கள் (ஸூராக்கள்)</h2>
          <p className="text-xs text-muted">
            மொழிபெயர்ப்பு தொடங்கப்படாத அத்தியாயங்கள் மங்கலாகக் காட்டப்படுகின்றன; அவை
            ஒவ்வொன்றாக, இன்ஷா அல்லாஹ், சேர்க்கப்படும்.
          </p>
        </div>
        <div className="mb-4">
          <SearchBox />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SURAS.map((meta) => (
            <SuraCard key={meta.id} meta={meta} progress={progress.suras[meta.id - 1]} />
          ))}
        </div>
      </section>
    </div>
  );
}

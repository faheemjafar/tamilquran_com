import Link from "next/link";
import type { Progress } from "@/lib/db";
import { SURA_COUNT } from "@/lib/suras";

export function ProgressCard({ progress }: { progress: Progress }) {
  const pct = progress.percent;
  const updated = progress.updatedAt
    ? new Intl.DateTimeFormat("ta-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(
        new Date(progress.updatedAt),
      )
    : null;
  const num = "font-semibold tabular-nums text-fg";
  const wide = "lg:flex-auto lg:whitespace-nowrap";
  const left = `${wide} pr-3`;
  const right = `${wide} border-l border-line pl-3 lg:px-4`;
  return (
    <section
      aria-label="மொழிபெயர்ப்பின் முன்னேற்றம்"
      className="rounded-xl border border-line bg-elev px-4 py-3 shadow-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h2 className="text-sm font-semibold">மொழிபெயர்ப்பின் முன்னேற்றம்</h2>
        <span className="text-xs text-muted">{pct.toFixed(1)}% நிறைவு</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-soft"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-gold transition-[width]"
          style={{ width: `${Math.max(pct, 0.5)}%` }}
        />
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-y-1.5 text-xs text-muted lg:flex">
        <span className={`${left} lg:pr-4`}>
          <span className={num}>{progress.doneAyat.toLocaleString("en-IN")}</span> /{" "}
          {progress.totalAyat.toLocaleString("en-IN")} வசனங்கள்
        </span>
        <span className={right}>
          <span className={num}>{progress.completedSuras}</span> / {SURA_COUNT} அத்தியாயங்கள் நிறைவு
        </span>
        {updated && (
          <span className={`${left} lg:border-l lg:border-line lg:px-4`}>
            கடைசி புதுப்பிப்பு:{" "}
            <span className="block whitespace-nowrap text-fg lg:inline">{updated}</span>
          </span>
        )}
        {progress.latest && (
          <span className={right}>
            கடைசியாக மொழிபெயர்த்தது{" "}
            <Link
              href={`/sura/${progress.latest.sura}/${progress.latest.aya}`}
              className="block w-fit font-medium tabular-nums text-accent hover:underline lg:inline"
            >
              {progress.latest.sura}:{progress.latest.aya}
            </Link>
          </span>
        )}
      </div>
    </section>
  );
}

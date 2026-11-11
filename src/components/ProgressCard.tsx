import Link from "next/link";
import type { Progress } from "@/lib/db";
import { SURA_COUNT } from "@/lib/suras";

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-bg/70 px-3 py-2.5 sm:px-4 sm:py-3">
      <div className="text-xl font-semibold tabular-nums text-fg sm:text-2xl">
        {value}
        {sub && <span className="ml-1 text-sm font-normal text-muted/70">{sub}</span>}
      </div>
      <div className="text-[11px] leading-snug text-muted sm:text-xs">{label}</div>
    </div>
  );
}

export function ProgressCard({ progress }: { progress: Progress }) {
  const pct = progress.percent;
  const updated = progress.updatedAt
    ? new Intl.DateTimeFormat("ta-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(
        new Date(progress.updatedAt),
      )
    : null;
  return (
    <section
      aria-label="மொழிபெயர்ப்பின் முன்னேற்றம்"
      className="rounded-2xl border border-line bg-elev p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold">மொழிபெயர்ப்பின் முன்னேற்றம்</h2>
        <span className="text-sm text-muted">{pct.toFixed(1)}% நிறைவு</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-soft"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-gold transition-[width]"
          style={{ width: `${Math.max(pct, 0.5)}%` }}
        />
      </div>
      {updated && (
        <p className="mt-2 text-xs text-muted">
          கடைசி புதுப்பிப்பு: {updated}
          {progress.latest && (
            <>
              {" · "}சமீபத்திய வசனம்{" "}
              <Link
                href={`/sura/${progress.latest.sura}/${progress.latest.aya}`}
                className="font-medium tabular-nums text-accent hover:underline"
              >
                {progress.latest.sura}:{progress.latest.aya}
              </Link>
            </>
          )}
        </p>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
        <Stat
          label="வசனங்கள்"
          value={progress.doneAyat.toLocaleString("en-IN")}
          sub={`/ ${progress.totalAyat.toLocaleString("en-IN")}`}
        />
        <Stat label="நிறைவுற்ற அத்தியாயங்கள்" value={String(progress.completedSuras)} sub={`/ ${SURA_COUNT}`} />
      </div>
    </section>
  );
}

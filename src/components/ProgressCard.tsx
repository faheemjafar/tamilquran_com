import type { Progress } from "@/lib/db";
import { SURA_COUNT } from "@/lib/suras";

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-bg/70 px-4 py-3">
      <div className="text-2xl font-semibold tabular-nums text-fg">{value}</div>
      <div className="text-xs text-muted">
        {label}
        {sub && <span className="ml-1 text-muted/70">{sub}</span>}
      </div>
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
      className="rounded-2xl border border-line bg-elev p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold">மொழிபெயர்ப்பின் முன்னேற்றம்</h2>
        <span className="text-sm text-muted">
          {pct.toFixed(1)}% நிறைவு{updated && <>, கடைசி புதுப்பிப்பு {updated}</>}
        </span>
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
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat
          label="வசனங்கள்"
          value={progress.doneAyat.toLocaleString("en-IN")}
          sub={`/ ${progress.totalAyat.toLocaleString("en-IN")}`}
        />
        <Stat label="நிறைவுற்ற அத்தியாயங்கள்" value={String(progress.completedSuras)} sub={`/ ${SURA_COUNT}`} />
        <Stat label="நடைபெறும் அத்தியாயங்கள்" value={String(progress.ongoingSuras)} />
        <Stat
          label="தொடங்கப்படாதவை"
          value={String(SURA_COUNT - progress.completedSuras - progress.ongoingSuras)}
        />
      </div>
    </section>
  );
}

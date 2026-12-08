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
  const stat = (label: string, value: React.ReactNode) => (
    <div className="flex min-w-0 flex-col">
      <dt className="order-2 mt-0.5 text-xs text-muted">{label}</dt>
      <dd className="order-1 text-sm font-semibold tabular-nums text-fg">{value}</dd>
    </div>
  );
  return (
    <section
      aria-label="மொழிபெயர்ப்பின் முன்னேற்றம்"
      className="rounded-xl bg-soft px-4 py-3"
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
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-gold transition-[width]"
          style={{ width: `${Math.max(pct, 0.5)}%` }}
        />
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-4">
        {stat(
          "வசனங்கள்",
          <>
            {progress.doneAyat.toLocaleString("en-IN")}
            <span className="font-normal text-muted"> / {progress.totalAyat.toLocaleString("en-IN")}</span>
          </>,
        )}
        {stat(
          "நிறைவுற்ற அத்தியாயங்கள்",
          <>
            {progress.completedSuras}
            <span className="font-normal text-muted"> / {SURA_COUNT}</span>
          </>,
        )}
        {updated && stat("கடைசி புதுப்பிப்பு", updated)}
        {progress.latest &&
          stat(
            "கடைசியாக மொழிபெயர்த்தது",
            <Link
              href={`/sura/${progress.latest.sura}/${progress.latest.aya}`}
              className="text-accent hover:underline"
            >
              {progress.latest.sura}:{progress.latest.aya}
            </Link>,
          )}
      </dl>
    </section>
  );
}

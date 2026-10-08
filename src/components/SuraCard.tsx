import Link from "next/link";
import type { SuraProgress } from "@/lib/db";
import { PLACE_TA, type SuraMeta } from "@/lib/suras";

const STATUS_LABEL = {
  completed: "நிறைவுற்றது",
  ongoing: "நடைபெறுகிறது",
  pending: "விரைவில், இன்ஷா அல்லாஹ்",
} as const;

export function SuraCard({ meta, progress }: { meta: SuraMeta; progress: SuraProgress }) {
  const { status } = progress;
  const disabled = status === "pending";
  const body = (
    <>
      <div className="flex items-start gap-3">
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-lg text-sm font-semibold tabular-nums ${
            disabled ? "bg-soft text-muted" : "bg-accent-soft text-accent"
          }`}
        >
          {meta.id}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="truncate font-semibold">{meta.ta}</h3>
            <span className="arabic !text-xl !leading-none text-fg/80" lang="ar">
              {meta.ar}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-muted">
            {meta.meaning} · {meta.en} · {PLACE_TA[meta.place]} · {progress.total} வசனங்கள்
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs">
        {status === "ongoing" && (
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-soft">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${(progress.done / progress.total) * 100}%` }}
            />
          </div>
        )}
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 ${
            status === "completed"
              ? "bg-accent text-accent-fg"
              : status === "ongoing"
                ? "bg-gold-soft text-gold"
                : "bg-soft text-muted"
          }`}
        >
          {status === "ongoing"
            ? `${progress.done} / ${progress.total} ${STATUS_LABEL.ongoing}`
            : STATUS_LABEL[status]}
        </span>
      </div>
    </>
  );

  if (disabled)
    return (
      <div
        aria-disabled
        className="min-w-0 rounded-xl border border-dashed border-line bg-bg p-4 opacity-70"
        title="இந்த அத்தியாயத்தின் மொழிபெயர்ப்பு இன்னும் தொடங்கப்படவில்லை"
      >
        {body}
      </div>
    );

  return (
    <Link
      href={`/sura/${meta.id}`}
      className="block min-w-0 rounded-xl border border-line bg-elev p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {body}
    </Link>
  );
}

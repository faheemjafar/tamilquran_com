import Link from "next/link";
import type { SuraProgress } from "@/lib/db";
import type { SuraMeta } from "@/lib/suras";

export function SuraCard({ meta, progress }: { meta: SuraMeta; progress: SuraProgress }) {
  const ongoing = progress.status === "ongoing";
  const pct = (progress.done / progress.total) * 100;
  const status = ongoing ? `${progress.done} / ${progress.total} நடைபெறுகிறது` : "நிறைவுற்றது";
  return (
    <Link
      href={`/sura/${meta.id}`}
      className="block min-w-0 rounded-xl border border-line bg-elev p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span
          title={status}
          className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums ${ongoing ? "text-accent" : "bg-accent text-accent-fg"}`}
          style={
            ongoing
              ? {
                  background: `radial-gradient(closest-side, var(--accent-soft) 74%, transparent 76%), conic-gradient(var(--accent) ${pct}%, var(--accent-soft) 0)`,
                }
              : undefined
          }
        >
          {meta.id}
          <span className="sr-only"> ({status})</span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="truncate font-semibold">{meta.ta}</h3>
            <span className="arabic !text-xl !leading-none text-fg/80" lang="ar">
              {meta.ar}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted">
            {meta.meaning} ·{" "}
            <span className="whitespace-nowrap">
              {ongoing ? (
                <span className="text-gold-ink">
                  {progress.done} / {progress.total}
                </span>
              ) : (
                progress.total
              )}{" "}
              வசனங்கள்
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}

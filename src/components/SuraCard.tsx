import Link from "next/link";
import type { SuraProgress } from "@/lib/db";
import type { SuraMeta } from "@/lib/suras";

export function SuraCard({ meta, progress }: { meta: SuraMeta; progress: SuraProgress }) {
  const ongoing = progress.status === "ongoing";
  return (
    <Link
      href={`/sura/${meta.id}`}
      className="block min-w-0 rounded-xl border border-line bg-elev p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-sm font-semibold tabular-nums text-accent">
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
            {meta.meaning} · {progress.total} வசனங்கள்
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs">
        {ongoing && (
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-soft">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${(progress.done / progress.total) * 100}%` }}
            />
          </div>
        )}
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 ${ongoing ? "bg-gold-soft text-gold-ink" : "bg-accent text-accent-fg"}`}
        >
          {ongoing ? `${progress.done} / ${progress.total} நடைபெறுகிறது` : "நிறைவுற்றது"}
        </span>
      </div>
    </Link>
  );
}

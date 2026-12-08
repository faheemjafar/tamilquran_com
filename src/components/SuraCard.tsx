import Link from "next/link";
import type { SuraProgress } from "@/lib/db";
import type { SuraMeta } from "@/lib/suras";
import { SuraNameArt } from "./SuraNameArt";

export function SuraCard({ meta, progress }: { meta: SuraMeta; progress: SuraProgress }) {
  const ongoing = progress.status === "ongoing";
  const pct = (progress.done / progress.total) * 100;
  const status = ongoing ? `${progress.done} / ${progress.total} நடைபெறுகிறது` : "நிறைவுற்றது";
  return (
    <Link
      href={`/sura/${meta.id}`}
      className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-lg border border-accent/30 bg-accent-soft/60 px-3 py-3.5 sm:gap-4 sm:px-4 transition hover:border-gold hover:bg-gold-soft"
    >
      <span title={status} className="relative grid size-10 shrink-0 place-items-center sm:size-11">
        <span
          aria-hidden
          className={`absolute inset-1.5 rotate-45 rounded-md transition ${ongoing ? "border-2 border-accent bg-bg group-hover:border-gold" : "bg-accent group-hover:bg-gold"}`}
        />
        <span
          className={`relative text-sm font-semibold tabular-nums ${ongoing ? "text-accent group-hover:text-gold-ink" : "text-accent-fg"}`}
        >
          {meta.id}
        </span>
        <span className="sr-only"> ({status})</span>
      </span>
      <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 [overflow-wrap:break-word]">
        <h3 className="text-pretty text-[0.9375rem] font-semibold leading-snug sm:text-base">{meta.ta}</h3>
        <SuraNameArt meta={meta} className="justify-self-end text-[1.375rem] text-fg/85" />
        <p className="self-start text-xs text-muted transition group-hover:text-gold-ink">{meta.meaning}</p>
        <span className="self-start justify-self-end whitespace-nowrap text-xs text-muted">
          {ongoing ? (
            <span className="tabular-nums text-gold-ink">
              {progress.done} / {progress.total}
            </span>
          ) : (
            <span className="tabular-nums">{progress.total}</span>
          )}
          <span className={ongoing ? "max-sm:sr-only" : undefined}> வசனங்கள்</span>
        </span>
      </div>
      {ongoing && (
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-gold/20">
          <span className="block h-full bg-gold" style={{ width: `${pct}%` }} />
        </span>
      )}
    </Link>
  );
}

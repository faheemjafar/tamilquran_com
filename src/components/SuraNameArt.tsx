import type { SuraMeta } from "@/lib/suras";

export function SuraNameArt({ meta, className = "" }: { meta: SuraMeta; className?: string }) {
  return (
    <span className={className}>
      <span aria-hidden className="sura-name">
        {String(meta.id).padStart(3, "0")}
      </span>
      <span className="sr-only" lang="ar">
        {meta.ar}
      </span>
    </span>
  );
}

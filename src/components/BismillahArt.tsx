import { BISMILLAH } from "@/lib/arabic";

function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 16"
      className={`hidden h-3 w-16 shrink-0 text-gold sm:block sm:w-24 ${flip ? "-scale-x-100" : ""}`}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      <path d="M0 8h86" />
      <path d="M90 8l6-6 6 6-6 6z" fill="currentColor" stroke="none" />
      <path d="M104 8h6" />
      <circle cx="116" cy="8" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BismillahArt({ size = "lg", uthmani = false }: { size?: "lg" | "md"; uthmani?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-4" role="img" aria-label={BISMILLAH}>
      <Ornament />
      <span
        lang="ar"
        dir="rtl"
        aria-hidden
        className={
          uthmani
            ? "arabic min-w-0 !text-center text-accent"
            : `bismillah shrink-0 text-accent ${
                size === "lg" ? "text-[clamp(1.5rem,7vw,3.75rem)]" : "text-[clamp(1.5rem,7vw,3rem)]"
              }`
        }
      >
        {uthmani ? BISMILLAH : "\uFDFD"}
      </span>
      <Ornament flip />
    </div>
  );
}

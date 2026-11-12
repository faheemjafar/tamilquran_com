"use client";

import { notify, useStored, useStoredNumber } from "@/lib/clientStore";

type Cfg = { key: string; prop: string; min: number; max: number; step: number; def: number };

const VERSE: Cfg = { key: "verseScale", prop: "--verse-size", min: 1, max: 2, step: 0.125, def: 1.25 };
const ARABIC: Cfg = { key: "arabicScale2", prop: "--arabic-size", min: 1.5, max: 3.1, step: 0.2, def: 2.1 };

function Stepper({ label, glyph, cfg }: { label: string; glyph: string; cfg: Cfg }) {
  const v = useStoredNumber(cfg.key, cfg.def);
  const set = (next: number) => {
    const clamped = Math.min(cfg.max, Math.max(cfg.min, Math.round(next * 100) / 100));
    document.documentElement.style.setProperty(cfg.prop, `${clamped}rem`);
    localStorage.setItem(cfg.key, String(clamped));
    notify();
  };
  return (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      <span className="hidden text-xs text-muted sm:inline">{label}</span>
      <div className="flex items-center overflow-hidden rounded-md border border-line">
        <button type="button" onClick={() => set(v - cfg.step)} disabled={v <= cfg.min} aria-label={`${label} சிறிதாக்கு`} className="border-r border-line px-2 py-1.5 sm:border-r-0 text-sm hover:bg-soft disabled:opacity-40 disabled:hover:bg-transparent sm:px-2.5 sm:py-1">
          {glyph}-
        </button>
        <span className="hidden min-w-[3.25rem] border-x border-line px-2 text-center text-xs tabular-nums text-muted sm:block">
          {Math.round((v / cfg.def) * 100)}%
        </span>
        <button type="button" onClick={() => set(v + cfg.step)} disabled={v >= cfg.max} aria-label={`${label} பெரிதாக்கு`} className="px-2 py-1.5 text-sm hover:bg-soft disabled:opacity-40 disabled:hover:bg-transparent sm:px-2.5 sm:py-1">
          {glyph}+
        </button>
      </div>
    </div>
  );
}

function ReadMode({ tamil }: { tamil: boolean }) {
  const stored = useStored("readMode") ?? "both";
  const mode = !tamil && stored === "ta" ? "both" : stored;
  const set = (next: string) => {
    document.documentElement.dataset.read = next;
    localStorage.setItem("readMode", next);
    notify();
  };
  return (
    <select
      value={mode}
      onChange={(e) => set(e.target.value)}
      aria-label="வாசிப்பு முறை"
      className="min-w-0 rounded-md border border-line bg-elev px-1.5 py-1.5 text-xs sm:px-2 sm:py-1 sm:text-sm"
    >
      <option value="both">அரபு + தமிழ்</option>
      <option value="ta" disabled={!tamil}>
        தமிழ் மட்டும்
      </option>
      <option value="ar">அரபு மட்டும்</option>
    </select>
  );
}

function JumpToVerse({ verses }: { verses: number }) {
  const jump = (aya: string) => {
    if (window.location.hash === `#aya-${aya}`) document.getElementById(`aya-${aya}`)?.scrollIntoView();
    else window.location.hash = `aya-${aya}`;
  };
  return (
    <select
      value=""
      onChange={(e) => jump(e.target.value)}
      aria-label="வசனத்திற்குச் செல்"
      className="shrink-0 rounded-md border border-line bg-elev px-1.5 py-1.5 text-xs sm:px-2 sm:py-1 sm:text-sm"
    >
      <option value="" disabled>
        வசனம்
      </option>
      {Array.from({ length: verses }, (_, i) => (
        <option key={i + 1} value={i + 1}>
          {i + 1}
        </option>
      ))}
    </select>
  );
}

export function ReadingSettings({ verses, tamil = true }: { verses?: number; tamil?: boolean }) {
  return (
    <div className="flex flex-nowrap items-center justify-between gap-x-1.5 sm:justify-center sm:gap-x-6">
      <ReadMode tamil={tamil} />
      {verses && <JumpToVerse verses={verses} />}
      <Stepper label="அரபு" glyph="ع" cfg={ARABIC} />
      <Stepper label="தமிழ்" glyph="அ" cfg={VERSE} />
    </div>
  );
}

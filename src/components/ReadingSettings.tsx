"use client";

import { notify, useStoredNumber } from "@/lib/clientStore";

type Cfg = { key: string; prop: string; min: number; max: number; step: number; def: number };

const VERSE: Cfg = { key: "verseScale", prop: "--verse-size", min: 1, max: 2, step: 0.125, def: 1.25 };
const ARABIC: Cfg = { key: "arabicScale2", prop: "--arabic-size", min: 1.5, max: 3.1, step: 0.2, def: 2.1 };

function Stepper({ label, cfg }: { label: string; cfg: Cfg }) {
  const v = useStoredNumber(cfg.key, cfg.def);
  const set = (next: number) => {
    const clamped = Math.min(cfg.max, Math.max(cfg.min, Math.round(next * 100) / 100));
    document.documentElement.style.setProperty(cfg.prop, `${clamped}rem`);
    localStorage.setItem(cfg.key, String(clamped));
    notify();
  };
  return (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      <span className="text-xs text-muted">{label}</span>
      <div className="flex items-center overflow-hidden rounded-md border border-line">
        <button type="button" onClick={() => set(v - cfg.step)} disabled={v <= cfg.min} aria-label={`${label} சிறிதாக்கு`} className="px-2 py-1.5 text-sm hover:bg-soft disabled:opacity-40 disabled:hover:bg-transparent sm:px-2.5 sm:py-1">
          A-
        </button>
        <span className="min-w-[2.75rem] border-x border-line px-1.5 text-center text-xs tabular-nums text-muted sm:min-w-[3.25rem] sm:px-2">
          {Math.round((v / cfg.def) * 100)}%
        </span>
        <button type="button" onClick={() => set(v + cfg.step)} disabled={v >= cfg.max} aria-label={`${label} பெரிதாக்கு`} className="px-2 py-1.5 text-sm hover:bg-soft disabled:opacity-40 disabled:hover:bg-transparent sm:px-2.5 sm:py-1">
          A+
        </button>
      </div>
    </div>
  );
}

export function ReadingSettings() {
  return (
    <div className="flex flex-nowrap items-center justify-between gap-x-3 sm:justify-center sm:gap-x-6">
      <Stepper label="அரபு" cfg={ARABIC} />
      <Stepper label="தமிழ்" cfg={VERSE} />
    </div>
  );
}

"use client";

import { notify, useStoredNumber } from "@/lib/clientStore";

type Cfg = { key: string; prop: string; min: number; max: number; step: number; def: number };

const VERSE: Cfg = { key: "fontScale", prop: "--verse-size", min: 0.9, max: 1.6, step: 0.1, def: 1.125 };
const ARABIC: Cfg = { key: "arabicScale", prop: "--arabic-size", min: 1.4, max: 3, step: 0.2, def: 1.9 };

function Stepper({ label, cfg }: { label: string; cfg: Cfg }) {
  const v = useStoredNumber(cfg.key, cfg.def);
  const set = (next: number) => {
    const clamped = Math.min(cfg.max, Math.max(cfg.min, Math.round(next * 100) / 100));
    document.documentElement.style.setProperty(cfg.prop, `${clamped}rem`);
    localStorage.setItem(cfg.key, String(clamped));
    notify();
  };
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted">{label}</span>
      <div className="flex items-center overflow-hidden rounded-md border border-line">
        <button type="button" onClick={() => set(v - cfg.step)} aria-label={`${label} சிறிதாக்கு`} className="px-2.5 py-1 text-sm hover:bg-soft">
          A-
        </button>
        <span className="border-x border-line px-2 text-xs tabular-nums text-muted">
          {Math.round((v / cfg.def) * 100)}%
        </span>
        <button type="button" onClick={() => set(v + cfg.step)} aria-label={`${label} பெரிதாக்கு`} className="px-2.5 py-1 text-sm hover:bg-soft">
          A+
        </button>
      </div>
    </div>
  );
}

export function ReadingSettings() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <Stepper label="அரபு" cfg={ARABIC} />
      <Stepper label="தமிழ்" cfg={VERSE} />
    </div>
  );
}

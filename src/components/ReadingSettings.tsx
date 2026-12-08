"use client";

import { useEffect, useRef, useState } from "react";
import { notify, useStored, useStoredNumber } from "@/lib/clientStore";

type Cfg = { key: string; prop: string; max: number; def: number };

const STEP = 10;
const VERSE: Cfg = { key: "verseScale", prop: "--verse-size", max: 160, def: 1.25 };
const ARABIC: Cfg = { key: "arabicScale2", prop: "--arabic-size", max: 150, def: 2.1 };

function Stepper({ label, glyph, cfg }: { label: string; glyph: string; cfg: Cfg }) {
  const pct = Math.max(100, Math.round(useStoredNumber(cfg.key, cfg.def) / cfg.def * 10) * 10);
  const set = (next: number) => {
    const rem = Math.round(cfg.def * Math.min(cfg.max, Math.max(100, next)) * 100) / 10000;
    document.documentElement.style.setProperty(cfg.prop, `${rem}rem`);
    localStorage.setItem(cfg.key, String(rem));
    notify();
  };
  const btn = "px-3 py-1.5 text-sm hover:bg-soft disabled:opacity-40 disabled:hover:bg-transparent";
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-muted">{label}</span>
      <div className="flex items-center overflow-hidden rounded-md border border-line">
        <button type="button" onClick={() => set(pct - STEP)} disabled={pct <= 100} aria-label={`${label} சிறிதாக்கு`} className={`border-r border-line ${btn}`}>
          {glyph}-
        </button>
        <button type="button" onClick={() => set(pct + STEP)} disabled={pct >= cfg.max} aria-label={`${label} பெரிதாக்கு`} className={btn}>
          {glyph}+
        </button>
      </div>
    </div>
  );
}

function FontSize() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={root} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="எழுத்து அளவு"
        aria-expanded={open}
        aria-controls="font-size"
        className="rounded-md border border-line bg-elev px-2.5 py-1.5 text-xs hover:bg-soft sm:py-1 sm:text-sm"
      >
        Aa
      </button>
      {open && (
        <div id="font-size" className="absolute right-0 top-full z-30 mt-2 w-56 space-y-3 rounded-lg border border-line bg-elev p-3 shadow-md">
          <Stepper label="அரபு" glyph="ع" cfg={ARABIC} />
          <Stepper label="தமிழ்" glyph="அ" cfg={VERSE} />
        </div>
      )}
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
    <div className="flex flex-nowrap items-center justify-center gap-x-3 sm:gap-x-4">
      <ReadMode tamil={tamil} />
      {verses && <JumpToVerse verses={verses} />}
      <FontSize />
    </div>
  );
}

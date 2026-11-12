"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  RECITERS,
  setReciter,
  skipAudio,
  stopAudio,
  toggleAudio,
  toggleRepeat,
  useAudio,
  useReciter,
  useRepeat,
} from "@/lib/audio";

const BTN = "grid size-11 shrink-0 place-items-center rounded-full transition hover:bg-soft";

export function AudioBar() {
  const s = useAudio();
  const reciter = useReciter();
  const repeat = useRepeat();
  const pathname = usePathname();

  useEffect(() => stopAudio, [pathname]);

  if (!s) return null;
  return (
    <div
      role="region"
      aria-label="ஓதல் இயக்கி"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
    >
      <div className="flex max-w-full items-center gap-1 rounded-full border border-line bg-elev py-1.5 pl-5 pr-1.5 shadow-lg">
        <div className="min-w-0 max-w-[9rem] pr-1 leading-tight sm:max-w-[16rem] sm:pr-3">
          <p className="truncate font-medium tabular-nums">
            {s.aya === 0 ? `${s.name} · பிஸ்மில்லாஹ்` : `${s.name} ${s.sura}:${s.aya}`}
          </p>
          {s.error ? (
            <p role="alert" className="truncate text-xs font-medium text-red-700 dark:text-red-400">
              ஓதலை ஏற்ற முடியவில்லை. மீண்டும் முயலுங்கள்.
            </p>
          ) : (
            <select
              value={reciter}
              onChange={(e) => setReciter(e.target.value)}
              aria-label="ஓதுபவர்"
              title="ஓதுபவரை மாற்று"
              className="block w-full min-w-0 cursor-pointer truncate bg-elev text-xs text-muted"
            >
              {RECITERS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <button
          type="button"
          onClick={toggleRepeat}
          aria-pressed={repeat}
          aria-label="இந்த வசனத்தைத் திரும்பத் திரும்ப ஓது"
          title="இந்த வசனத்தைத் திரும்பத் திரும்ப ஓது"
          className={`${BTN} ${repeat ? "bg-accent-soft text-accent" : "text-muted"}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3M11 10.5l1.5-1v5" />
          </svg>
        </button>
        <button type="button" onClick={() => skipAudio(-1)} aria-label="முந்தைய வசனம்" title="முந்தைய வசனம்" className={BTN}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={s.playing ? "இடைநிறுத்து" : "இயக்கு"}
          title={s.playing ? "இடைநிறுத்து" : "இயக்கு"}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-accent-fg transition hover:opacity-90"
        >
          {s.playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          )}
        </button>
        <button type="button" onClick={() => skipAudio(1)} aria-label="அடுத்த வசனம்" title="அடுத்த வசனம்" className={BTN}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
        </button>
        <button type="button" onClick={stopAudio} aria-label="ஓதலை நிறுத்து" title="ஓதலை நிறுத்து" className={`${BTN} text-muted`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  );
}

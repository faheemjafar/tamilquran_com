"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { RECITER, skipAudio, stopAudio, toggleAudio, useAudio } from "@/lib/audio";

const BTN = "grid size-10 place-items-center rounded-full transition hover:bg-soft";

export function AudioBar() {
  const s = useAudio();
  const pathname = usePathname();

  useEffect(() => stopAudio, [pathname]);

  if (!s) return null;
  return (
    <div
      role="region"
      aria-label="ஓதல் இயக்கி"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
    >
      <div className="flex max-w-full items-center gap-1 rounded-full border border-line bg-elev py-1 pl-4 pr-1 shadow-lg">
        <div className="min-w-0 pr-2 leading-tight">
          <p className="truncate text-sm font-medium tabular-nums">
            {s.aya === 0 ? `${s.name} · பிஸ்மில்லாஹ்` : `${s.name} ${s.sura}:${s.aya}`}
          </p>
          <p className="hidden truncate text-[11px] text-muted sm:block">{RECITER}</p>
        </div>
        <button type="button" onClick={() => skipAudio(-1)} aria-label="முந்தைய வசனம்" title="முந்தைய வசனம்" className={BTN}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={s.playing ? "இடைநிறுத்து" : "இயக்கு"}
          title={s.playing ? "இடைநிறுத்து" : "இயக்கு"}
          className="grid size-10 place-items-center rounded-full bg-accent text-accent-fg transition hover:opacity-90"
        >
          {s.playing ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          )}
        </button>
        <button type="button" onClick={() => skipAudio(1)} aria-label="அடுத்த வசனம்" title="அடுத்த வசனம்" className={BTN}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
        </button>
        <button type="button" onClick={stopAudio} aria-label="ஓதலை நிறுத்து" title="ஓதலை நிறுத்து" className={`${BTN} text-muted`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  );
}

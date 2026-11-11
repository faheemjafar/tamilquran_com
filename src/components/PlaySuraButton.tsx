"use client";

import { playVerse, toggleAudio, useSuraAudio } from "@/lib/audio";

export function PlaySuraButton({ sura, name, bismillah }: { sura: number; name: string; bismillah: boolean }) {
  const status = useSuraAudio(sura);
  return (
    <button
      type="button"
      onClick={() => (status ? toggleAudio() : playVerse(sura, bismillah ? 0 : 1, name))}
      className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg shadow-sm transition hover:opacity-90"
    >
      {status === "playing" ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
      )}
      {status === "playing" ? "இடைநிறுத்து" : status === "paused" ? "தொடர்ந்து கேட்க" : "ஓதலைக் கேட்க"}
    </button>
  );
}

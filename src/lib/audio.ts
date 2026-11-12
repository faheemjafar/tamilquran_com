"use client";

import { useSyncExternalStore } from "react";
import { SITE_NAME } from "./site";

export const RECITERS = [
  { id: "Ghamadi_40kbps", name: "சஅத் அல்-காமிதி" },
  { id: "Alafasy_64kbps", name: "மிஷாரி அல்-அஃபாஸி" },
  { id: "Abdul_Basit_Murattal_64kbps", name: "அப்துல் பாஸித் அப்துஸ்ஸமத்" },
  { id: "Husary_64kbps", name: "மஹ்மூத் கலீல் அல்-ஹுஸரி" },
  { id: "Minshawy_Murattal_128kbps", name: "முஹம்மத் ஸித்தீக் அல்-மின்ஷாவி" },
  { id: "Abdurrahmaan_As-Sudais_64kbps", name: "அப்துர்ரஹ்மான் அஸ்-ஸுதைஸ்" },
  { id: "Maher_AlMuaiqly_64kbps", name: "மாஹிர் அல்-முஐகிலி" },
  { id: "Saood_ash-Shuraym_64kbps", name: "ஸஊத் அஷ்-ஷுரைம்" },
];
const RECITER_KEY = "reciter";
const BASE = "https://everyayah.com/data";

export type AudioState = { sura: number; aya: number; name: string; playing: boolean; error: boolean };

let audio: HTMLAudioElement | null = null;
let keeper: HTMLAudioElement | null = null;
let ahead: { url: string; blob: string | null } | null = null;
let playingBlob: string | null = null;
let state: AudioState | null = null;
let repeat = false;
const listeners = new Set<() => void>();

function reciterId() {
  const stored = localStorage.getItem(RECITER_KEY);
  return RECITERS.some((r) => r.id === stored) ? stored! : RECITERS[0].id;
}

const pad = (n: number) => String(n).padStart(3, "0");
const src = (sura: number, aya: number) =>
  `${BASE}/${reciterId()}/${aya === 0 ? "001001" : pad(sura) + pad(aya)}.mp3`;

function verseEl(sura: number, aya: number) {
  return document.querySelector<HTMLElement>(`article[data-sura="${sura}"]#aya-${aya}`);
}

function syncMediaSession(next: AudioState | null) {
  if (!("mediaSession" in navigator)) return;
  const ms = navigator.mediaSession;
  ms.playbackState = next ? (next.playing ? "playing" : "paused") : "none";
  ms.metadata = next
    ? new MediaMetadata({
        title: next.aya === 0 ? `${next.name} · பிஸ்மில்லாஹ்` : `${next.name} ${next.sura}:${next.aya}`,
        artist: RECITERS.find((r) => r.id === reciterId())?.name,
        album: SITE_NAME,
        artwork: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      })
    : null;
}

function silence() {
  const samples = 8000 * 10;
  const wav = new Uint8Array(44 + samples).fill(128);
  const view = new DataView(wav.buffer);
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF");
  view.setUint32(4, 36 + samples, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 8000, true);
  view.setUint32(28, 8000, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  text(36, "data");
  view.setUint32(40, samples, true);
  return URL.createObjectURL(new Blob([wav], { type: "audio/wav" }));
}

function keepAlive(on: boolean) {
  if (!on) return keeper?.pause();
  if (!keeper) {
    keeper = new Audio(silence());
    keeper.loop = true;
  }
  if (keeper.paused) keeper.play().catch(() => {});
}

function syncPosition() {
  if (!audio || !("mediaSession" in navigator) || !Number.isFinite(audio.duration)) return;
  try {
    navigator.mediaSession.setPositionState({
      duration: audio.duration,
      position: Math.min(audio.currentTime, audio.duration),
      playbackRate: 1,
    });
  } catch {}
}

function set(next: AudioState | null) {
  if (state) verseEl(state.sura, state.aya)?.removeAttribute("data-playing");
  state = next;
  if (next) verseEl(next.sura, next.aya)?.setAttribute("data-playing", "");
  document.documentElement.toggleAttribute("data-audio", next !== null);
  keepAlive(next?.playing ?? false);
  syncMediaSession(next);
  listeners.forEach((l) => l());
}

function player() {
  if (!audio) {
    const a = (audio = new Audio());
    a.addEventListener("play", () => state && set({ ...state, playing: true, error: false }));
    a.addEventListener("pause", () => state && !a.ended && set({ ...state, playing: false }));
    a.addEventListener("error", () => state && set({ ...state, playing: false, error: true }));
    for (const type of ["loadedmetadata", "playing", "seeked"]) a.addEventListener(type, syncPosition);
    a.addEventListener("ended", () => {
      if (!state) return;
      if (repeat) {
        a.currentTime = 0;
        a.play().catch(() => {});
      } else if (verseEl(state.sura, state.aya + 1)) playVerse(state.sura, state.aya + 1, state.name, true);
      else stopAudio();
    });
    if ("mediaSession" in navigator) {
      const handlers: [MediaSessionAction, () => void][] = [
        ["play", () => a.paused && toggleAudio()],
        ["pause", () => a.pause()],
        ["previoustrack", () => skipAudio(-1)],
        ["nexttrack", () => skipAudio(1)],
        ["stop", stopAudio],
      ];
      for (const [action, handler] of handlers) {
        try {
          navigator.mediaSession.setActionHandler(action, handler);
        } catch {}
      }
    }
  }
  return audio;
}

function fetchAhead(url: string) {
  if (ahead?.url === url) return;
  if (ahead?.blob) URL.revokeObjectURL(ahead.blob);
  const entry: NonNullable<typeof ahead> = (ahead = { url, blob: null });
  fetch(url)
    .then((r) => (r.ok ? r.blob() : Promise.reject()))
    .then((b) => {
      if (ahead === entry) entry.blob = URL.createObjectURL(b);
    })
    .catch(() => {});
}

export function playVerse(sura: number, aya: number, name: string, scroll = false) {
  const a = player();
  const url = src(sura, aya);
  const ready = ahead?.url === url ? ahead.blob : null;
  if (ready) ahead = null;
  a.src = ready ?? url;
  if (playingBlob) URL.revokeObjectURL(playingBlob);
  playingBlob = ready;
  set({ sura, aya, name, playing: true, error: false });
  a.play().catch(() => state && a.paused && set({ ...state, playing: false }));
  if (scroll) verseEl(sura, aya)?.scrollIntoView({ behavior: "smooth", block: "center" });
  if (verseEl(sura, aya + 1)) fetchAhead(src(sura, aya + 1));
}

export function toggleAudio() {
  if (!audio || !state) return;
  if (state.error) playVerse(state.sura, state.aya, state.name);
  else if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
}

export function skipAudio(delta: 1 | -1) {
  if (state && verseEl(state.sura, state.aya + delta)) playVerse(state.sura, state.aya + delta, state.name, true);
}

export function stopAudio() {
  if (!state) return;
  set(null);
  audio?.pause();
}

export function setReciter(id: string) {
  localStorage.setItem(RECITER_KEY, id);
  if (state) playVerse(state.sura, state.aya, state.name);
  else listeners.forEach((l) => l());
}

export function toggleRepeat() {
  repeat = !repeat;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useAudio() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => null,
  );
}

export function useReciter() {
  return useSyncExternalStore(subscribe, reciterId, () => RECITERS[0].id);
}

export function useRepeat() {
  return useSyncExternalStore(
    subscribe,
    () => repeat,
    () => false,
  );
}

export function useVerseAudio(sura: number, aya: number) {
  return useSyncExternalStore(
    subscribe,
    () => (state?.sura === sura && state.aya === aya ? (state.playing ? "playing" : "paused") : null),
    () => null,
  );
}

export function useSuraAudio(sura: number) {
  return useSyncExternalStore(
    subscribe,
    () => (state?.sura === sura ? (state.playing ? "playing" : "paused") : null),
    () => null,
  );
}

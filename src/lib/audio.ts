"use client";

import { useSyncExternalStore } from "react";

export const RECITER = "சஅத் அல்-காமிதி";
const BASE = "https://everyayah.com/data/Ghamadi_40kbps";

export type AudioState = { sura: number; aya: number; name: string; playing: boolean };

let audio: HTMLAudioElement | null = null;
let state: AudioState | null = null;
const listeners = new Set<() => void>();

const pad = (n: number) => String(n).padStart(3, "0");
const src = (sura: number, aya: number) => `${BASE}/${aya === 0 ? "001001" : pad(sura) + pad(aya)}.mp3`;

function verseEl(sura: number, aya: number) {
  return document.querySelector<HTMLElement>(`article[data-sura="${sura}"]#aya-${aya}`);
}

function set(next: AudioState | null) {
  if (state) verseEl(state.sura, state.aya)?.removeAttribute("data-playing");
  state = next;
  if (next) verseEl(next.sura, next.aya)?.setAttribute("data-playing", "");
  listeners.forEach((l) => l());
}

function player() {
  if (!audio) {
    audio = new Audio();
    audio.addEventListener("play", () => state && set({ ...state, playing: true }));
    audio.addEventListener("pause", () => state && set({ ...state, playing: false }));
    audio.addEventListener("error", () => state && stopAudio());
    audio.addEventListener("ended", () => {
      if (state && verseEl(state.sura, state.aya + 1)) playVerse(state.sura, state.aya + 1, state.name, true);
      else stopAudio();
    });
  }
  return audio;
}

export function playVerse(sura: number, aya: number, name: string, scroll = false) {
  const a = player();
  a.src = src(sura, aya);
  set({ sura, aya, name, playing: true });
  a.play().catch(() => state && a.paused && set({ ...state, playing: false }));
  if (scroll) verseEl(sura, aya)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function toggleAudio() {
  if (!audio || !state) return;
  if (audio.paused) audio.play().catch(() => {});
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

"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

export function notify() {
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useIsDark() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => null,
  );
}

export function useStoredNumber(key: string, def: number) {
  return useSyncExternalStore(
    subscribe,
    () => Number(localStorage.getItem(key)) || def,
    () => def,
  );
}

export const LAST_READ_KEY = "lastRead";
export type LastRead = { sura: number; aya: number; name: string };

export function useStored(key: string) {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null,
  );
}

const BOOKMARKS_KEY = "bookmarks";
let bookmarksRaw: string | null = null;
let bookmarks: string[] = [];

export function getBookmarks(): string[] {
  const raw = localStorage.getItem(BOOKMARKS_KEY);
  if (raw !== bookmarksRaw) {
    bookmarksRaw = raw;
    try {
      const v: unknown = JSON.parse(raw ?? "[]");
      bookmarks = Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
    } catch {
      bookmarks = [];
    }
  }
  return bookmarks;
}

const NO_BOOKMARKS: string[] = [];

export function useBookmarks() {
  return useSyncExternalStore(subscribe, getBookmarks, () => NO_BOOKMARKS);
}

export function useIsBookmarked(ref: string) {
  return useSyncExternalStore(
    subscribe,
    () => getBookmarks().includes(ref),
    () => false,
  );
}

export function toggleBookmark(ref: string) {
  const cur = getBookmarks();
  const next = cur.includes(ref) ? cur.filter((r) => r !== ref) : [...cur, ref];
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  notify();
}

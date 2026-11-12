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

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

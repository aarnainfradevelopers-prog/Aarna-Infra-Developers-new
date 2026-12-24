"use client";

import { useSyncExternalStore } from "react";
import {
  CHRISTMAS_LOGO_EXPIRES_AT,
  isChristmasBrandActive,
} from "@/app/lib/brandConfig";

function subscribeToChristmasExpiry(callback: () => void) {
  const remaining = CHRISTMAS_LOGO_EXPIRES_AT - Date.now();
  if (remaining <= 0) {
    return () => {};
  }
  const timerId = window.setTimeout(callback, remaining);
  return () => window.clearTimeout(timerId);
}

function getChristmasSnapshot() {
  return isChristmasBrandActive();
}

export function useChristmasActive(): boolean {
  return useSyncExternalStore(
    subscribeToChristmasExpiry,
    getChristmasSnapshot,
    getChristmasSnapshot
  );
}

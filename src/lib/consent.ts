"use client";

import { useSyncExternalStore } from "react";

export type ConsentState = "granted" | "denied" | "unset";

const KEY = "nery-consent-analytics";
const EVENT = "nery-consent-change";

function read(): ConsentState {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    return "unset";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** No servidor devolve null (não renderiza nada até hidratar). */
export function useConsent(): ConsentState | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function setConsent(value: ConsentState) {
  try {
    if (value === "unset") window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, value);
  } catch {
    // armazenamento bloqueado: segue sem persistir
  }
  window.dispatchEvent(new Event(EVENT));
}

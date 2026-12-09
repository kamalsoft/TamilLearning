"use client";

import { useEffect } from "react";

// Registers the offline cache in production builds only, so development never serves stale code.
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Offline support is optional; the app works online without it.
    });
  }, []);
  return null;
}

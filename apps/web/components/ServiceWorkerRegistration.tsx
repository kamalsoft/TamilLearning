"use client";

import { useEffect } from "react";
import { asset } from "@/lib/site";

// Registers the offline cache in production builds only, so development never serves stale code.
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(asset("/sw.js")).catch(() => {
      // Offline support is optional; the app works online without it.
    });
  }, []);
  return null;
}

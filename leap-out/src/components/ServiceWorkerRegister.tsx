"use client";

import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    // Native Capacitor WebView already persists localStorage; skip PWA SW there
    if (Capacitor.isNativePlatform()) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Silent fail — PWA is progressive enhancement
    });
  }, []);

  return null;
}

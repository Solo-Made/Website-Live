"use client";

import { useEffect } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";

// Vangnet voor als de server de telefoon niet herkende (bijv. een in-app
// browser van een QR-scanner met een afwijkende user-agent).
export default function Redirect() {
  useEffect(() => {
    const ua = navigator.userAgent;
    const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/.test(ua) || iPadOS) window.location.replace(APP_STORE_URL);
    else if (/Android/.test(ua)) window.location.replace(PLAY_STORE_URL);
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";
import { META_PIXEL_ID, trackMeta } from "@/lib/meta";

let started = false;

export function MetaPixel() {
  useEffect(() => {
    if (!META_PIXEL_ID || started) return;
    started = true;

    // Código base do Meta Pixel: cria a fila e carrega o fbevents.js
    const w = window as unknown as Record<string, unknown>;
    if (!w.fbq) {
      type Fbq = ((...args: unknown[]) => void) & {
        callMethod?: (...args: unknown[]) => void;
        queue: unknown[];
        push: unknown;
        loaded: boolean;
        version: string;
        disablePushState: boolean;
      };
      const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      } as Fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      // PageView é disparado só por nós, uma vez por visita
      fbq.disablePushState = true;
      w.fbq = fbq;
      w._fbq = fbq;

      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }

    window.fbq?.("init", META_PIXEL_ID);
    trackMeta("PageView");
  }, []);

  return null;
}
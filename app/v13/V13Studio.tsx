"use client";

import { useEffect } from "react";

import { V13_MARKUP } from "./markup";
import "./v13.css";

declare global {
  interface Window {
    __MB_V13_BOOTED?: boolean;
    __MB_V13_CLEANUP?: () => void;
  }
}

function normalizeHash(hash?: string) {
  if (!hash) return "";
  return hash.startsWith("#") ? hash : `#${hash}`;
}

export function V13Studio({ initialHash }: { initialHash?: string }) {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("mb-v13-active");

    const desired = normalizeHash(initialHash);
    if (desired && window.location.hash !== desired) {
      window.history.replaceState(window.history.state, "", desired);
    }

    let cancelled = false;
    let script: HTMLScriptElement | null = null;

    const start = () => {
      if (cancelled) return;
      if (!document.querySelector(".grain") || !document.getElementById("landing")) {
        window.requestAnimationFrame(start);
        return;
      }
      script = document.createElement("script");
      script.src = "/v13/js/runtime.js?v=13.1.1";
      script.async = false;
      script.dataset.mbV13 = "runtime";
      script.addEventListener("load", () => {
        if (cancelled) return;
        if (desired) window.dispatchEvent(new Event("mbroute"));
      });
      document.body.appendChild(script);
    };

    start();

    return () => {
      cancelled = true;
      window.__MB_V13_CLEANUP?.();
      script?.remove();
      html.classList.remove("mb-v13-active");
    };
  }, [initialHash]);

  return (
    <div
      className="mb-v13"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: V13_MARKUP }}
    />
  );
}

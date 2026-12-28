"use client";

import { useEffect } from "react";
import ReactDOM from "react-dom";

import { V13_MARKUP } from "./markup";
import "./v13.css";

declare global {
  interface Window {
    __MB_V13_BOOTED?: boolean;
    __MB_V13_CLEANUP?: () => void;
  }
}

const HERO_PRELOADS: Array<{
  href: string;
  as: "image";
}> = [
  { href: "/v13/assets/4bc0dff166e176d9.webp", as: "image" },
  { href: "/v13/assets/7461e8bb9a88f212.webp", as: "image" },
];

const WHAT_I_DO_PRELOADS: Array<{
  href: string;
  as: "document" | "script" | "image" | "font";
  type?: string;
  crossOrigin?: "anonymous";
}> = [
  { href: "/v13/services/index.html", as: "document" },
  { href: "/v13/js/gsap.min.js", as: "script" },
  { href: "/v13/fonts/fc1328e2e9d2b890.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { href: "/v13/fonts/b27ae06980398398.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { href: "/v13/fonts/210fcccb5283db75.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { href: "/v13/assets/a299433a30ba6af4.webp", as: "image" },
  { href: "/v13/assets/aaff5b4ee0cd7bb7.webp", as: "image" },
  { href: "/v13/assets/228b3bf5e83f9e1c.webp", as: "image" },
  { href: "/v13/assets/28eecb930920c195.webp", as: "image" },
  { href: "/v13/assets/a61cea062892e928.webp", as: "image" },
  { href: "/v13/assets/25f53f7843b6a8c6.webp", as: "image" },
  { href: "/v13/assets/70d7d41054bcd31f.webp", as: "image" },
  { href: "/v13/assets/43a5f6c7e747a5d4.webp", as: "image" },
  { href: "/v13/assets/7461e8bb9a88f212.webp", as: "image" },
];

function preloadAssets(
  assets: Array<{
    href: string;
    as: "document" | "script" | "image" | "font";
    type?: string;
    crossOrigin?: "anonymous";
  }>,
) {
  for (const asset of assets) {
    ReactDOM.preload(asset.href, {
      as: asset.as,
      type: asset.type,
      crossOrigin: asset.crossOrigin,
      fetchPriority: asset.href.includes("4bc0dff166e176d9") ? "high" : "auto",
    });
  }
}

function normalizeHash(hash?: string) {
  if (!hash) return "";
  return hash.startsWith("#") ? hash : `#${hash}`;
}

export function V13Studio({ initialHash }: { initialHash?: string }) {
  const desired = normalizeHash(initialHash);
  preloadAssets(HERO_PRELOADS);
  if (desired === "#services") preloadAssets(WHAT_I_DO_PRELOADS);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("mb-v13-active");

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
      script.src = "/v13/js/runtime.js?v=13.3.0";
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
  }, [desired]);

  return (
    <div
      className="mb-v13"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: V13_MARKUP }}
    />
  );
}

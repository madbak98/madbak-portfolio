"use client";

import { usePathname } from "next/navigation";

import { SiteCursor } from "./SiteCursor";
import { SitePetCompanion } from "./SitePetCompanion";
import { SiteGuardians } from "./guardians/SiteGuardians";

const STUDIO_PATHS = new Set(["/", "/about", "/services", "/journal"]);

export function SiteChrome() {
  const pathname = usePathname();
  if (pathname && STUDIO_PATHS.has(pathname)) return null;

  return (
    <>
      <SiteGuardians />
      <SiteCursor />
      <SitePetCompanion />
    </>
  );
}

"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  AUDIENCE_ROUTE_STORAGE_KEY,
  audienceDocumentLinks as sharedAudienceDocumentLinks,
  audienceHref,
  audienceRouteFromSearch,
  heroEyebrows as sharedHeroEyebrows,
  heroHeadings as sharedHeroHeadings,
  resolveAudienceRoute,
  routeCopy as sharedRouteCopy,
} from "./audience-route-logic.mjs";

export type AudienceRoute = "industry" | "research";

export const audienceDocumentLinks: Record<
  AudienceRoute,
  { label: string; href: string; download: string }
> = sharedAudienceDocumentLinks;

export const heroEyebrows: Record<AudienceRoute, string> = sharedHeroEyebrows;

export const heroHeadings: Record<AudienceRoute, string> = sharedHeroHeadings;

export const routeCopy: {
  industry: { status: string; goal: string };
  research: { status: string; goal: string; line: string };
} = sharedRouteCopy;

export { audienceHref, audienceRouteFromSearch, resolveAudienceRoute };

const audienceRouteChangedEvent = "audience-route-change";

function readStoredRoute(): string | null {
  try {
    return window.sessionStorage.getItem(AUDIENCE_ROUTE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredRoute(route: AudienceRoute) {
  try {
    window.sessionStorage.setItem(AUDIENCE_ROUTE_STORAGE_KEY, route);
  } catch {
    // Ignore storage unavailability in restricted browsing contexts.
  }
}

function getClientSnapshot(): AudienceRoute {
  return resolveAudienceRoute(window.location.search, readStoredRoute());
}

function getServerSnapshot(): AudienceRoute {
  return "industry";
}

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(audienceRouteChangedEvent, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(audienceRouteChangedEvent, listener);
  };
}

export function useAudienceRoute(): AudienceRoute {
  const route = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("view");
    if (param === "research" || param === "industry") {
      writeStoredRoute(param);
    }
  }, [route]);

  return route;
}

export function replaceAudienceRoute(route: AudienceRoute) {
  writeStoredRoute(route);
  const url = new URL(window.location.href);
  url.searchParams.set("view", route);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(audienceRouteChangedEvent));
}

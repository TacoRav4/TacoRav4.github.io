"use client";

import { useSyncExternalStore } from "react";
import {
  audienceDocumentLinks as sharedAudienceDocumentLinks,
  audienceRouteFromSearch,
} from "./audience-route-logic.mjs";

export type AudienceRoute = "industry" | "research";

export const audienceDocumentLinks: Record<
  AudienceRoute,
  { label: string; href: string; download: string }
> = sharedAudienceDocumentLinks;

export { audienceRouteFromSearch };

const audienceRouteChangedEvent = "audience-route-change";

function getClientSnapshot(): AudienceRoute {
  return audienceRouteFromSearch(window.location.search);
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
  return useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
}

export function replaceAudienceRoute(route: AudienceRoute) {
  const url = new URL(window.location.href);
  url.searchParams.set("view", route);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(audienceRouteChangedEvent));
}

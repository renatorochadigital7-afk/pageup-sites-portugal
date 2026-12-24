import {
  META_CANONICAL_HOST,
  META_PAGEVIEW_ENDPOINT,
  isValidMetaEventId,
  isValidMetaPixelId,
} from "@shared/metaTracking";

export interface PageViewDispatchResult {
  capiAccepted: boolean;
  pixelLoaded: boolean;
}

type CapiSubmitter = (eventId: string, pixelId: string) => Promise<boolean>;
type PixelLoader = (pixelId: string, eventId: string) => void;

export async function runPageViewAfterCapi(
  eventId: string,
  pixelId: string,
  submitToCapi: CapiSubmitter,
  consentIsStillGranted: () => boolean,
  onCapiAccepted: () => void,
  loadPixel: PixelLoader,
): Promise<PageViewDispatchResult> {
  if (!isValidMetaEventId(eventId) || !isValidMetaPixelId(pixelId)) {
    return { capiAccepted: false, pixelLoaded: false };
  }

  let capiAccepted = false;
  try {
    capiAccepted = await submitToCapi(eventId, pixelId);
  } catch {
    return { capiAccepted: false, pixelLoaded: false };
  }
  if (!capiAccepted) return { capiAccepted: false, pixelLoaded: false };

  onCapiAccepted();
  if (!consentIsStillGranted()) return { capiAccepted: true, pixelLoaded: false };

  try {
    loadPixel(pixelId, eventId);
    return { capiAccepted: true, pixelLoaded: true };
  } catch {
    return { capiAccepted: true, pixelLoaded: false };
  }
}

function isCanonicalBrowserContext(): boolean {
  return (
    typeof window !== "undefined" &&
    window.location.hostname.toLowerCase() === META_CANONICAL_HOST &&
    window.location.protocol === "https:"
  );
}

type MetaPixelFunction = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
};

let initializedPixelId: string | null = null;

function getOrCreateMetaPixelQueue(): MetaPixelFunction {
  const existing = window.fbq as MetaPixelFunction | undefined;
  if (existing) return existing;

  const fbq = ((...args: unknown[]) => {
    fbq.queue?.push(args);
  }) as MetaPixelFunction;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  return fbq;
}

export function loadMetaPixelAndTrackPageView(pixelId: string, eventId: string): boolean {
  if (
    !isCanonicalBrowserContext() ||
    !isValidMetaPixelId(pixelId) ||
    !isValidMetaEventId(eventId)
  ) {
    return false;
  }

  const fbq = getOrCreateMetaPixelQueue();
  if (initializedPixelId !== pixelId) {
    fbq("consent", "revoke");
    fbq("init", pixelId);
    initializedPixelId = pixelId;
  }

  fbq("consent", "grant");
  fbq("track", "PageView", {}, { eventID: eventId });

  if (!document.getElementById("pageup-meta-pixel-script")) {
    const script = document.createElement("script");
    script.id = "pageup-meta-pixel-script";
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  return true;
}

export function grantMetaPixelConsent(): void {
  if (isCanonicalBrowserContext()) window.fbq?.("consent", "grant");
}

export function revokeMetaPixelConsent(): void {
  if (!isCanonicalBrowserContext()) return;

  window.fbq?.("consent", "revoke");
  for (const name of ["_fbp", "_fbc"]) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.pageupsites.com; SameSite=Lax; Secure`;
  }
}

export const metaTrackingEndpoint = META_PAGEVIEW_ENDPOINT;

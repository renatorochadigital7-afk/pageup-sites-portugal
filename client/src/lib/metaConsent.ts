import {
  META_CANONICAL_HOST,
  META_CONSENT_STORAGE_KEY,
  META_PAGEVIEW_ENDPOINT,
  isValidMetaEventId,
  isValidMetaPixelId,
  type MetaConsentChoice,
} from "@shared/metaTracking";

export type { MetaConsentChoice };

export function readMetaConsent(storage: Pick<Storage, "getItem">): MetaConsentChoice | null {
  try {
    const value = storage.getItem(META_CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function persistMetaConsent(
  storage: Pick<Storage, "setItem">,
  choice: MetaConsentChoice,
): boolean {
  try {
    storage.setItem(META_CONSENT_STORAGE_KEY, choice);
    return true;
  } catch {
    return false;
  }
}

export function canTrackMetaOnHost(
  hostname: string,
  protocol: string,
  pixelId: string | undefined,
): boolean {
  return (
    hostname.toLowerCase() === META_CANONICAL_HOST &&
    protocol.toLowerCase() === "https:" &&
    isValidMetaPixelId(pixelId)
  );
}

export function createMetaEventId(cryptoSource: Pick<Crypto, "randomUUID"> = globalThis.crypto): string {
  return cryptoSource.randomUUID();
}

export async function requestMetaPageView(
  eventId: string,
  pixelId: string,
  fetcher: typeof fetch = globalThis.fetch,
): Promise<boolean> {
  if (!isValidMetaEventId(eventId) || !isValidMetaPixelId(pixelId)) return false;

  try {
    const response = await fetcher(META_PAGEVIEW_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ eventId }),
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "unsafe-url",
    });

    if (!response.ok) return false;
    const payload: unknown = await response.json();
    if (!payload || typeof payload !== "object") return false;

    const result = payload as { success?: unknown; eventId?: unknown };
    return result.success === true && result.eventId === eventId;
  } catch {
    return false;
  }
}

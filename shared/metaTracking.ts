export const META_CANONICAL_HOST = "pt.pageupsites.com" as const;
export const META_CANONICAL_ORIGIN = `https://${META_CANONICAL_HOST}` as const;
export const META_PAGEVIEW_ENDPOINT = "/api/meta/pageview" as const;
export const META_CONSENT_STORAGE_KEY = "pageup-meta-consent-v1" as const;
export const META_GRAPH_API_VERSION = "v27.0" as const;

export type MetaConsentChoice = "accepted" | "rejected";

export function isValidMetaPixelId(value: unknown): value is string {
  return typeof value === "string" && value === value.trim() && /^\d{5,32}$/.test(value);
}

export function isValidMetaEventId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
  );
}

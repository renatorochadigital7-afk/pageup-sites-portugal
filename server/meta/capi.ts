import {
  META_CANONICAL_HOST,
  META_CANONICAL_ORIGIN,
  META_GRAPH_API_VERSION,
  isValidMetaEventId,
  isValidMetaPixelId,
} from "../../shared/metaTracking";

export interface HeaderReader {
  get(name: string): string | null;
}

export interface MetaPageViewEvent {
  event_name: "PageView";
  event_time: number;
  event_id: string;
  event_source_url: string;
  action_source: "website";
  user_data: {
    client_user_agent: string;
  };
}

function normaliseHost(value: string | null): string | null {
  if (!value) return null;
  const host = value.trim();
  if (!host || host.includes(",")) return null;
  return host.toLowerCase().replace(/:443$/, "");
}

function isCanonicalOrigin(value: string | null): boolean {
  if (!value || value.includes(",")) return false;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname.toLowerCase() === META_CANONICAL_HOST &&
      (url.port === "" || url.port === "443") &&
      url.pathname === "/" &&
      url.search === "" &&
      url.hash === "" &&
      url.username === "" &&
      url.password === ""
    );
  } catch {
    return false;
  }
}

export function resolveCanonicalPageUrl(headers: HeaderReader): string | null {
  const originalHost = headers.get("x-original-host");
  const forwardedHost = headers.get("x-forwarded-host");
  const rawHost = originalHost !== null ? originalHost : forwardedHost !== null ? forwardedHost : headers.get("host");
  if (normaliseHost(rawHost) !== META_CANONICAL_HOST) return null;
  if (!isCanonicalOrigin(headers.get("origin"))) return null;

  const referer = headers.get("referer");
  if (!referer || referer.includes(",")) return null;
  try {
    const url = new URL(referer);
    if (
      url.protocol !== "https:" ||
      url.hostname.toLowerCase() !== META_CANONICAL_HOST ||
      (url.port !== "" && url.port !== "443") ||
      url.username !== "" ||
      url.password !== ""
    ) {
      return null;
    }
    return `${META_CANONICAL_ORIGIN}${url.pathname}`;
  } catch {
    return null;
  }
}

export function buildMetaPageViewEvent(
  eventId: string,
  pageUrl: string,
  userAgent: string,
  eventTime = Math.floor(Date.now() / 1000),
): MetaPageViewEvent | null {
  if (!isValidMetaEventId(eventId) || !Number.isInteger(eventTime) || eventTime <= 0) return null;
  if (!userAgent.trim() || userAgent.length > 1024) return null;

  try {
    const url = new URL(pageUrl);
    if (
      url.origin !== META_CANONICAL_ORIGIN ||
      url.search !== "" ||
      url.hash !== "" ||
      url.username !== "" ||
      url.password !== ""
    ) {
      return null;
    }
  } catch {
    return null;
  }

  return {
    event_name: "PageView",
    event_time: eventTime,
    event_id: eventId,
    event_source_url: pageUrl,
    action_source: "website",
    user_data: {
      client_user_agent: userAgent.trim(),
    },
  };
}

export function isMetaCapiAcceptedResponse(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  return (value as { events_received?: unknown }).events_received === 1;
}

export async function sendMetaCapiEvent(
  event: MetaPageViewEvent,
  pixelId: string | undefined,
  accessToken: string | undefined,
  fetcher: typeof fetch = globalThis.fetch,
): Promise<boolean> {
  if (!isValidMetaPixelId(pixelId) || !accessToken?.trim()) return false;

  const endpoint = new URL(`https://graph.facebook.com/${META_GRAPH_API_VERSION}/${pixelId}/events`);
  endpoint.searchParams.set("access_token", accessToken);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetcher(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: [event] }),
      signal: controller.signal,
      redirect: "error",
    });
    if (!response.ok) return false;

    const result: unknown = await response.json();
    return isMetaCapiAcceptedResponse(result);
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

import { describe, expect, it, vi } from "vitest";
import {
  META_CANONICAL_ORIGIN,
  META_CONSENT_STORAGE_KEY,
  isValidMetaEventId,
} from "../../shared/metaTracking";
import {
  buildMetaPageViewEvent,
  isMetaCapiAcceptedResponse,
  resolveCanonicalPageUrl,
  sendMetaCapiEvent,
} from "./capi";
import {
  canTrackMetaOnHost,
  persistMetaConsent,
  readMetaConsent,
} from "../../client/src/lib/metaConsent";
import { runPageViewAfterCapi } from "../../client/src/lib/metaTracking";

const validEventId = "a12e5678-1234-4abc-8def-1234567890ab";

function canonicalHeaders(referer = "https://pt.pageupsites.com/solucoes/?campanha=x#planos"): Headers {
  return new Headers({
    "x-original-host": "pt.pageupsites.com",
    origin: META_CANONICAL_ORIGIN,
    referer,
  });
}

describe("Meta consent and page-view safeguards", () => {
  it("accepts only the canonical HTTPS host and a valid public Pixel ID", () => {
    expect(canTrackMetaOnHost("pt.pageupsites.com", "https:", "123456789012345")).toBe(true);
    expect(canTrackMetaOnHost("PT.PAGEUPSITES.COM", "https:", "123456789012345")).toBe(true);
    expect(canTrackMetaOnHost("pt.pageupsites.com", "http:", "123456789012345")).toBe(false);
    expect(canTrackMetaOnHost("preview.vercel.app", "https:", "123456789012345")).toBe(false);
    expect(canTrackMetaOnHost("pt.pageupsites.com", "https:", undefined)).toBe(false);
  });

  it("persists only explicit accepted or rejected choices", () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    } as Pick<Storage, "getItem" | "setItem">;

    expect(readMetaConsent(storage)).toBeNull();
    expect(persistMetaConsent(storage, "accepted")).toBe(true);
    expect(values.get(META_CONSENT_STORAGE_KEY)).toBe("accepted");
    expect(readMetaConsent(storage)).toBe("accepted");
    expect(persistMetaConsent(storage, "rejected")).toBe(true);
    expect(readMetaConsent(storage)).toBe("rejected");
  });

  it("accepts only same-origin canonical requests and removes query and fragment", () => {
    expect(resolveCanonicalPageUrl(canonicalHeaders())).toBe(
      "https://pt.pageupsites.com/solucoes/",
    );

    const preview = canonicalHeaders();
    preview.set("x-original-host", "pageupsites-preview.vercel.app");
    expect(resolveCanonicalPageUrl(preview)).toBeNull();

    const wrongOrigin = canonicalHeaders();
    wrongOrigin.set("origin", "https://preview.vercel.app");
    expect(resolveCanonicalPageUrl(wrongOrigin)).toBeNull();

    const wrongReferer = canonicalHeaders("https://preview.vercel.app/");
    expect(resolveCanonicalPageUrl(wrongReferer)).toBeNull();
  });

  it("builds PageView with only the permitted CAPI user data", () => {
    expect(isValidMetaEventId(validEventId)).toBe(true);
    const event = buildMetaPageViewEvent(
      validEventId,
      "https://pt.pageupsites.com/solucoes/",
      "Example browser/1.0",
      1_800_000_000,
    );

    expect(event).toEqual({
      event_name: "PageView",
      event_time: 1_800_000_000,
      event_id: validEventId,
      event_source_url: "https://pt.pageupsites.com/solucoes/",
      action_source: "website",
      user_data: { client_user_agent: "Example browser/1.0" },
    });
    expect(Object.keys(event?.user_data ?? {})).toEqual(["client_user_agent"]);
    expect(buildMetaPageViewEvent(validEventId, "https://pt.pageupsites.com/?email=x", "UA")).toBeNull();
  });

  it("does not call Meta when server configuration is missing and requires an accepted event count", async () => {
    const event = buildMetaPageViewEvent(
      validEventId,
      "https://pt.pageupsites.com/",
      "Example browser/1.0",
      1_800_000_000,
    );
    if (!event) throw new Error("Expected a valid PageView fixture");

    const fetcher = vi.fn(async () => new Response("{}", { status: 200 })) as unknown as typeof fetch;
    expect(await sendMetaCapiEvent(event, undefined, undefined, fetcher)).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
    expect(isMetaCapiAcceptedResponse({ events_received: 1 })).toBe(true);
    expect(isMetaCapiAcceptedResponse({ events_received: 0 })).toBe(false);
  });

  it("never loads the Pixel after CAPI failure", async () => {
    const submit = vi.fn(async () => false);
    const loadPixel = vi.fn();
    const onCapiAccepted = vi.fn();

    const result = await runPageViewAfterCapi(
      validEventId,
      "123456789012345",
      submit,
      () => true,
      onCapiAccepted,
      loadPixel,
    );

    expect(result).toEqual({ capiAccepted: false, pixelLoaded: false });
    expect(onCapiAccepted).not.toHaveBeenCalled();
    expect(loadPixel).not.toHaveBeenCalled();
  });

  it("keeps CAPI success but withholds Pixel if consent is withdrawn while the request is pending", async () => {
    let consent = true;
    const submit = vi.fn(async () => {
      consent = false;
      return true;
    });
    const loadPixel = vi.fn();
    const onCapiAccepted = vi.fn();

    const result = await runPageViewAfterCapi(
      validEventId,
      "123456789012345",
      submit,
      () => consent,
      onCapiAccepted,
      loadPixel,
    );

    expect(result).toEqual({ capiAccepted: true, pixelLoaded: false });
    expect(onCapiAccepted).toHaveBeenCalledOnce();
    expect(loadPixel).not.toHaveBeenCalled();
  });

  it("passes the exact same event ID to CAPI and Pixel after success", async () => {
    const submit = vi.fn(async (eventId: string) => eventId === validEventId);
    const loadPixel = vi.fn();
    const onCapiAccepted = vi.fn();

    const result = await runPageViewAfterCapi(
      validEventId,
      "123456789012345",
      submit,
      () => true,
      onCapiAccepted,
      loadPixel,
    );

    expect(result).toEqual({ capiAccepted: true, pixelLoaded: true });
    expect(submit).toHaveBeenCalledWith(validEventId, "123456789012345");
    expect(loadPixel).toHaveBeenCalledWith("123456789012345", validEventId);
  });
});

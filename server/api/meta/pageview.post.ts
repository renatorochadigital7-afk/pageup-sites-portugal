import {
  defineEventHandler,
  getRequestHeader,
  readBody,
  setResponseHeader,
  setResponseStatus,
} from "nitro/h3";
import type { H3Event } from "nitro/h3";
import { isValidMetaEventId, isValidMetaPixelId } from "../../../shared/metaTracking";
import {
  buildMetaPageViewEvent,
  resolveCanonicalPageUrl,
  sendMetaCapiEvent,
} from "../../meta/capi";

function reply(
  event: H3Event,
  status: number,
  payload: { success: boolean; eventId?: string },
) {
  setResponseStatus(event, status);
  setResponseHeader(event, "cache-control", "no-store");
  setResponseHeader(event, "x-content-type-options", "nosniff");
  return payload;
}

export default defineEventHandler(async (event) => {
  const contentType = getRequestHeader(event, "content-type")?.split(";")[0]?.trim().toLowerCase();
  if (contentType !== "application/json") return reply(event, 415, { success: false });

  const rawLength = getRequestHeader(event, "content-length");
  if (rawLength && Number(rawLength) > 256) return reply(event, 413, { success: false });

  const headers = new Headers();
  for (const name of ["x-original-host", "x-forwarded-host", "host", "origin", "referer"]) {
    const value = getRequestHeader(event, name);
    if (value !== undefined) headers.set(name, value);
  }

  const pageUrl = resolveCanonicalPageUrl(headers);
  if (!pageUrl) return reply(event, 403, { success: false });

  const userAgent = getRequestHeader(event, "user-agent") ?? "";
  if (!userAgent.trim() || userAgent.length > 1024) return reply(event, 400, { success: false });

  let body: unknown;
  try {
    body = await readBody(event);
  } catch {
    return reply(event, 400, { success: false });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reply(event, 400, { success: false });
  }

  const fields = body as Record<string, unknown>;
  if (Object.keys(fields).length !== 1 || !isValidMetaEventId(fields.eventId)) {
    return reply(event, 400, { success: false });
  }

  const pixelId = process.env.VITE_META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
  if (!isValidMetaPixelId(pixelId) || !accessToken?.trim()) {
    return reply(event, 503, { success: false });
  }

  const pageViewEvent = buildMetaPageViewEvent(
    fields.eventId,
    pageUrl,
    userAgent,
  );
  if (!pageViewEvent) return reply(event, 400, { success: false });

  const acceptedByMeta = await sendMetaCapiEvent(pageViewEvent, pixelId, accessToken);
  if (!acceptedByMeta) return reply(event, 502, { success: false });

  return reply(event, 200, { success: true, eventId: fields.eventId });
});

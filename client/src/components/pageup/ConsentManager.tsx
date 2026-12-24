import { useCallback, useEffect, useRef, useState } from "react";
import {
  META_CONSENT_STORAGE_KEY,
  type MetaConsentChoice,
} from "@shared/metaTracking";
import {
  canTrackMetaOnHost,
  createMetaEventId,
  persistMetaConsent,
  readMetaConsent,
  requestMetaPageView,
} from "@/lib/metaConsent";
import {
  grantMetaPixelConsent,
  loadMetaPixelAndTrackPageView,
  revokeMetaPixelConsent,
  runPageViewAfterCapi,
} from "@/lib/metaTracking";

function readBrowserConsent(): MetaConsentChoice | null {
  try {
    return readMetaConsent(window.localStorage);
  } catch {
    return null;
  }
}

function ConsentManager() {
  const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim() ?? "";
  const [consent, setConsent] = useState<MetaConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const consentRef = useRef<MetaConsentChoice | null>(null);
  const pageViewInFlightRef = useRef(false);
  const pageViewAttemptedRef = useRef(false);
  const pageViewCapiAcceptedRef = useRef(false);
  const pageViewPixelSentRef = useRef(false);
  const pageViewEventIdRef = useRef<string | null>(null);

  const isTrackingContextAllowed = useCallback(
    () =>
      typeof window !== "undefined" &&
      canTrackMetaOnHost(window.location.hostname, window.location.protocol, pixelId),
    [pixelId],
  );

  const ensurePixelForAcceptedEvent = useCallback((): boolean => {
    if (consentRef.current !== "accepted" || !isTrackingContextAllowed()) return false;

    if (pageViewPixelSentRef.current) {
      grantMetaPixelConsent();
      return true;
    }

    const eventId = pageViewEventIdRef.current;
    if (!eventId || !pageViewCapiAcceptedRef.current) return false;

    const loaded = loadMetaPixelAndTrackPageView(pixelId, eventId);
    if (loaded) pageViewPixelSentRef.current = true;
    return loaded;
  }, [isTrackingContextAllowed, pixelId]);

  const attemptPageView = useCallback(async (): Promise<void> => {
    if (consentRef.current !== "accepted" || !isTrackingContextAllowed()) return;

    if (pageViewCapiAcceptedRef.current) {
      ensurePixelForAcceptedEvent();
      return;
    }
    if (pageViewInFlightRef.current || pageViewAttemptedRef.current) return;

    pageViewAttemptedRef.current = true;
    pageViewInFlightRef.current = true;
    const eventId = createMetaEventId();
    pageViewEventIdRef.current = eventId;

    const result = await runPageViewAfterCapi(
      eventId,
      pixelId,
      requestMetaPageView,
      () => consentRef.current === "accepted" && isTrackingContextAllowed(),
      () => {
        pageViewCapiAcceptedRef.current = true;
      },
      loadMetaPixelAndTrackPageView,
    );

    pageViewInFlightRef.current = false;
    if (result.pixelLoaded) pageViewPixelSentRef.current = true;
  }, [ensurePixelForAcceptedEvent, isTrackingContextAllowed, pixelId]);

  useEffect(() => {
    const storedChoice = readBrowserConsent();
    consentRef.current = storedChoice;
    setConsent(storedChoice);
    setPanelOpen(storedChoice === null);
    setReady(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== META_CONSENT_STORAGE_KEY) return;

      const nextChoice = readBrowserConsent();
      consentRef.current = nextChoice;
      setConsent(nextChoice);
      setPanelOpen(nextChoice === null);

      if (nextChoice === "accepted") {
        if (pageViewCapiAcceptedRef.current) ensurePixelForAcceptedEvent();
        else void attemptPageView();
      } else {
        revokeMetaPixelConsent();
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [attemptPageView, ensurePixelForAcceptedEvent]);

  useEffect(() => {
    if (ready && consent === "accepted") void attemptPageView();
  }, [attemptPageView, consent, ready]);

  const handleChoice = (choice: MetaConsentChoice) => {
    consentRef.current = choice;
    setConsent(choice);
    setPanelOpen(false);

    try {
      persistMetaConsent(window.localStorage, choice);
    } catch {
      // Keep the explicit in-memory choice for this page if storage is unavailable.
    }

    if (choice === "rejected") {
      revokeMetaPixelConsent();
      return;
    }

    if (pageViewCapiAcceptedRef.current) ensurePixelForAcceptedEvent();
    else void attemptPageView();
  };

  if (!ready) return null;

  return (
    <>
      {panelOpen ? (
        <section
          id="meta-consent-panel"
          className="meta-consent-panel"
          aria-labelledby="meta-consent-title"
          aria-describedby="meta-consent-description"
          role="region"
        >
          <div className="meta-consent-panel__heading">
            <p className="meta-consent-panel__eyebrow">Preferências de privacidade</p>
            <button
              className="meta-consent-panel__close"
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Fechar preferências de privacidade"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <h2 id="meta-consent-title">Controlo de medição</h2>
          <p id="meta-consent-description">
            Com a sua autorização, activamos o Meta Pixel e enviamos apenas um PageView pela CAPI:
            o endereço desta página e o user-agent do navegador. Não enviamos IP, email, telefone,
            fbp/fbc ou dados de formulários pela CAPI. O Pixel poderá usar cookies de medição. Pode
            alterar esta escolha quando quiser.
          </p>
          <div className="meta-consent-panel__actions">
            <button
              className="meta-consent-panel__button meta-consent-panel__button--secondary"
              type="button"
              onClick={() => handleChoice("rejected")}
            >
              Recusar
            </button>
            <button
              className="meta-consent-panel__button meta-consent-panel__button--primary"
              type="button"
              onClick={() => handleChoice("accepted")}
            >
              Aceitar
            </button>
          </div>
        </section>
      ) : (
        <button
          className="meta-consent-settings"
          type="button"
          aria-controls="meta-consent-panel"
          aria-expanded={panelOpen}
          onClick={() => setPanelOpen(true)}
        >
          Preferências de privacidade
        </button>
      )}
    </>
  );
}

export default ConsentManager;

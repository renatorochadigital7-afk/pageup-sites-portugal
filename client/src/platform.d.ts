export {};
declare global {
  interface ImportMetaEnv {
    readonly VITE_META_PIXEL_ID?: string;
  }

  interface Window {
    __MANUS_CONFIG__?: {
      projectId: string; oauthPortalUrl: string; apiUrl: string; apiBrowserKey: string;
    };
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

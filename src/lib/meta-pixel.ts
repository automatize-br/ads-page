import { canTrack } from "./consent";

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window { fbq?: Pixel; _fbq?: Pixel }
}

// Mantém o pixel anterior e adiciona o novo pixel da campanha.
const PIXEL_IDS = ["1075338758900070", "1040698346690541"] as const;
let initialized = false;
let lastPage: string | undefined;
let permissionRevision = 0;

/** Only new permitted page views are sent; blocked visits are never replayed. */
export async function syncMetaPixel(page: string, pageChanged = false) {
  const revision = ++permissionRevision;
  const permitted = await canTrack("advertising");
  if (revision !== permissionRevision) return;
  if (!permitted) {
    window.fbq?.("consent", "revoke");
    lastPage = page;
    return;
  }
  if (!window.fbq) {
    const pixel = function (...args: unknown[]) {
      if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
      else pixel.queue.push(args);
    } as Pixel;
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = "2.0";
    window.fbq = pixel;
    window._fbq ??= pixel;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  window.fbq("consent", "grant");
  if (!initialized) {
    for (const pixelId of PIXEL_IDS) {
      window.fbq("init", pixelId, {}, { agent: "lovable" });
    }
    initialized = true;
  }
  if ((pageChanged && lastPage !== page) || lastPage === undefined) {
    // The final check also covers a refusal made while initialization was pending.
    if (await canTrack("advertising") && revision === permissionRevision) {
      window.fbq("track", "PageView");
    }
  }
  lastPage = page;
}
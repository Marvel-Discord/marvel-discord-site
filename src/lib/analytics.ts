export const umamiScriptSrc = "https://analytics.marvelcord.com/script.js";
export const umamiWebsiteId = "921c1bce-5298-47a5-ba63-395e970390cd";

declare global {
  interface Window {
    umami?: {
      track: (eventName: string) => void;
    };
  }
}

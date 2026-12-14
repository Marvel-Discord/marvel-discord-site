import config from "@/app/config/config";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = config.publicBaseUrl ?? "https://marvelcord.com";
  return [
    "/",
    "/appeal/",
    "/gallery/logo/",
    "/gallery/banner/",
    "/gallery/wallpaper/",
  ].map((path) => ({
    url: `${base}${path}`,
  }));
}

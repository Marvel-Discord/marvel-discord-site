import config from "@/app/config/config";
import { relativeImagePathToAbsolute } from "@/utils";
import type { Metadata, Viewport } from "next";

const metadataBase = config.publicBaseUrl
  ? new URL(config.publicBaseUrl)
  : undefined;

export const defaultMetadata: Metadata = {
  metadataBase,
  title: "Marvel Discord",
  description: "The largest community-run server for everything Marvel.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    title: "Marvel Discord",
    description: "The largest community-run server for everything Marvel.",
    siteName: "Marvel Discord",
    images: [
      relativeImagePathToAbsolute(
        "/img/gallery/banner/Marvel Discord Banner.png"
      ),
    ],
  },
};

export const defaultViewport: Viewport = {
  themeColor: "#ea2328",
};

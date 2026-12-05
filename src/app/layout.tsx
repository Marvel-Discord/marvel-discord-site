import type { Metadata, Viewport } from "next";
import Script from "next/script";
import StyledComponentsRegistry from "@/lib/registry";
import { defaultMetadata, defaultViewport } from "@/lib/metadata";
import { umamiScriptSrc, umamiWebsiteId } from "@/lib/analytics";
import "./globals.css";

export const metadata: Metadata = defaultMetadata;
export const viewport: Viewport = defaultViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        <Script
          src={umamiScriptSrc}
          data-website-id={umamiWebsiteId}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

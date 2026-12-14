import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marvel Discord Ban Appeal",
  description:
    "Learn how to appeal a ban from the Marvel Discord server and contact the moderation team.",
  alternates: {
    canonical: "/appeal/",
  },
};

export default function AppealLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}

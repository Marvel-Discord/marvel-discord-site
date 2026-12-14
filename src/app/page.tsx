import type { Metadata } from "next";
import Home from "./home-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <Home />;
}

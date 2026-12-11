import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteMenu from "@/components/layout/SiteMenu";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollBar from "@/components/layout/ScrollBar";
import RouteLoader from "@/components/layout/RouteLoader";
import SiteRuntime from "@/components/runtime/SiteRuntime";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sajjad Ahmad — WordPress & Laravel",
  description:
    "Portfolio of Sajjad Ahmad, WordPress and Laravel developer in Islamabad: case studies, services, experience and résumé.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-sa.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <RouteLoader />
        <SiteHeader />
        <SiteMenu />
        <main>{children}</main>
        <SiteFooter />
        <ScrollBar />
        <SiteRuntime />
      </body>
    </html>
  );
}

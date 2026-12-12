import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { getContent, getSetting } from "@/lib/content";
import { menuRows } from "@/data/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteMenu from "@/components/layout/SiteMenu";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollBar from "@/components/layout/ScrollBar";
import RouteLoader from "@/components/layout/RouteLoader";
import SiteRuntime from "@/components/runtime/SiteRuntime";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSetting("site");
  return {
    title: `${site.name} — WordPress & Laravel`,
    description: `Portfolio of ${site.name}, WordPress and Laravel developer in Islamabad: case studies, services, experience and résumé.`,
    icons: {
      icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-sa.svg", type: "image/svg+xml" }],
      apple: "/apple-touch-icon.png",
    },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

/* Site details and social links come from the content API (`getSetting` / `getContent` are "use cache", so awaiting
   them here keeps the shell prerendered) and are passed to the client shell components as plain props. */
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [site, social] = await Promise.all([getSetting("site"), getContent("socialLinks")]);
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <RouteLoader />
        <SiteHeader social={social} timeZone={site.timeZone} />
        <SiteMenu rows={menuRows(site)} social={social} />
        <main>{children}</main>
        <SiteFooter site={site} />
        <ScrollBar />
        <SiteRuntime />
      </body>
    </html>
  );
}

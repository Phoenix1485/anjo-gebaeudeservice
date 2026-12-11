import type { Metadata, Viewport } from "next";
import { ButtonFeedback } from "@/components/button-feedback";
import { PageLoader } from "@/components/page-loader";
import { UnderlineDirection } from "@/components/underline-direction";
import { site } from "@/content/site";
import { metadataBase, siteOrigin } from "@/lib/seo";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase,
  title: { default: site.meta.title, template: `%s | ${site.name}` },
  description: site.meta.description,
  applicationName: site.name,
  icons: { icon: { url: site.meta.icon, type: "image/png", sizes: "192x192" }, apple: site.meta.icon },
  robots: siteOrigin ? undefined : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#f7f8f2" };

// Mark reloads before the initial loader can be painted.
const markReload = 'if (performance.getEntriesByType("navigation")[0]?.type === "reload") document.documentElement.setAttribute("data-page-reload", "");';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" data-type="service" data-radius="soft" data-buttons="solid" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markReload }} />
      </head>
      <body>
        <PageLoader name={site.name} icon={site.meta.icon} status={site.labels.routeLoading} skipLabel={site.labels.skipLoading}>
          {children}
        </PageLoader>
        <UnderlineDirection />
        <ButtonFeedback />
      </body>
    </html>
  );
}

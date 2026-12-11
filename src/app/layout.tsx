import type { Metadata, Viewport } from "next";
import { UnderlineDirection } from "@/components/underline-direction";
import { site } from "@/content/site";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: site.meta.title, template: `%s | ${site.name}` },
  description: site.meta.description,
  icons: { icon: site.meta.icon, apple: site.meta.icon },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#f7f8f2" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" data-type="service" data-radius="soft" data-buttons="solid">
      <body>
        {children}
        <UnderlineDirection />
      </body>
    </html>
  );
}

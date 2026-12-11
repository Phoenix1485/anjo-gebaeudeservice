import type { Metadata } from "next";
import { site } from "@/content/site";

const configuredUrl = process.env.SITE_URL?.trim();
export const siteOrigin = configuredUrl ? new URL(configuredUrl).origin : undefined;
export const metadataBase = new URL(siteOrigin ?? "http://localhost:3000");

export function pageMetadata(path: string, title?: string, description: string = site.meta.description): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.meta.title;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: siteOrigin ? { canonical: path } : undefined,
    openGraph: {
      type: "website",
      locale: site.meta.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [site.meta.image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: site.meta.image.url, alt: site.meta.image.alt }],
    },
  };
}

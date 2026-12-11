import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const paths = ["/", site.contactPage.href, site.legal.impressum.href, site.legal.datenschutz.href];
  return paths.map(path => ({ url: new URL(path, siteOrigin).href }));
}

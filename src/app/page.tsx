import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { About } from "@/components/sections/about";
import { Area } from "@/components/sections/area";
import { Contact } from "@/components/sections/contact";
import { Hero, TrustBar } from "@/components/sections/hero";
import { Prices } from "@/components/sections/prices";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { Why } from "@/components/sections/why";
import { site } from "@/content/site";
import { getLegalProfile } from "@/lib/legal-profile";
import { metadataBase, pageMetadata, siteOrigin } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata("/"),
  other: { "page-type": "service", "site-kind": "other" },
};

const { contact, area } = site;
const business = {
  "@type": "LocalBusiness",
  name: site.name,
  url: metadataBase.href,
  logo: new URL(site.meta.icon, metadataBase).href,
  image: new URL("/images/gebaeudereinigung.jpg", metadataBase).href,
  description: site.meta.description,
  telephone: contact.phoneInternational,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: getLegalProfile().street || undefined,
    addressLocality: contact.address.locality,
    postalCode: contact.address.postalCode,
    addressCountry: contact.address.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    ...contact.openingHours,
  },
  areaServed: [...area.items, area.region],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, url: metadataBase.href },
    business,
  ],
};

export default function Home() {
  return (
    <>
      <Header home />
      <main id="inhalt" className="home-main" tabIndex={-1}>
        <div className="home-intro">
          <Hero />
          <TrustBar />
        </div>
        <Services />
        <Why />
        <Prices />
        <About />
        <Testimonials />
        <Area />
        <Contact />
      </main>
      <Footer home />
      {siteOrigin && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
    </>
  );
}

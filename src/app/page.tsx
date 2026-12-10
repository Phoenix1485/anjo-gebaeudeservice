import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroLoader } from "@/components/hero-loader";
import { Reveal } from "@/components/reveal";
import { About } from "@/components/sections/about";
import { Area } from "@/components/sections/area";
import { Contact } from "@/components/sections/contact";
import { Hero, TrustBar } from "@/components/sections/hero";
import { Prices } from "@/components/sections/prices";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { Why } from "@/components/sections/why";
import { site } from "@/content/site";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    locale: site.meta.locale,
    siteName: site.name,
    title: site.meta.title,
    description: site.meta.description,
    images: [{ url: site.meta.image, alt: site.hero.image.alt }],
  },
  other: { "page-type": "service", "site-kind": "other" },
};

const { contact, area } = site;
const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.meta.description,
  telephone: contact.phoneInternational,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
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

export default function Home() {
  return (
    <>
      <Header home />
      <main id="inhalt" className="home-main" tabIndex={-1}>
        <HeroLoader name={site.name} {...site.hero.loading} />
        <Hero />
        <TrustBar />
        <Services />
        <Why />
        <Prices />
        <About />
        <Testimonials />
        <Area />
        <Contact />
      </main>
      <Footer />
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
    </>
  );
}

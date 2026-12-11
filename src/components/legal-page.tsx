import type { ReactNode } from "react";
import { emailHref, phoneHref, site } from "@/content/site";
import { Footer } from "./footer";
import { Header } from "./header";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="document-page" id="inhalt" tabIndex={-1}>
        <div className="wrap">
          <div className="document-column">
            <div className="section-heading" data-enter>
              <h1>{title}</h1>
              <p>{intro}</p>
            </div>
            <div className="card legal-document">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function ProviderAddress({ street }: { street?: string }) {
  const { provider } = site.legal;
  const { address } = site.contact;

  return (
    <address className="legal-address">
      <strong>{provider.name}</strong>
      <span>{provider.business}</span>
      {street && <span>{street}</span>}
      <span>{address.postalCode} {address.locality}</span>
      <span>{provider.country}</span>
    </address>
  );
}

export function ProviderContact() {
  const { provider } = site.legal;

  return (
    <dl className="legal-facts">
      <div>
        <dt>{provider.phoneLabel}</dt>
        <dd><a className="text-link" href={phoneHref} data-underline><span className="underline-label underline-label-visible">{site.contact.phone}</span></a></dd>
      </div>
      <div>
        <dt>{provider.emailLabel}</dt>
        <dd><a className="text-link" href={emailHref} data-underline><span className="underline-label underline-label-visible">{site.contact.email}</span></a></dd>
      </div>
    </dl>
  );
}

import type { Metadata } from "next";
import { LegalPage, ProviderAddress, ProviderContact } from "@/components/legal-page";
import { site } from "@/content/site";
import { getLegalProfile } from "@/lib/legal-profile";
import { pageMetadata } from "@/lib/seo";

const { datenschutz } = site.legal;

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata(datenschutz.href, datenschutz.title, datenschutz.intro);

export default function Datenschutz() {
  const { street, hosting, logRetention, mail, transfers } = getLegalProfile();

  return (
    <LegalPage title={datenschutz.title} intro={datenschutz.intro}>
      {(!street || !hosting || !logRetention || !mail || !transfers) && (
        <p className="legal-notice">{datenschutz.pending}</p>
      )}
      <section data-reveal>
        <h2>{datenschutz.controllerTitle}</h2>
        <ProviderAddress street={street} />
        <ProviderContact />
      </section>
      <section data-reveal>
        <h2>{datenschutz.hostingTitle}</h2>
        <p>{datenschutz.hostingText}</p>
        {(hosting || logRetention) && (
          <dl className="legal-facts">
            {hosting && <div><dt>{datenschutz.hostLabel}</dt><dd>{hosting}</dd></div>}
            {logRetention && <div><dt>{datenschutz.logsLabel}</dt><dd>{logRetention}</dd></div>}
          </dl>
        )}
      </section>
      <section id="kontaktformular" data-reveal>
        <h2>{datenschutz.contactTitle}</h2>
        <p>{datenschutz.contactText}</p>
        <p>{datenschutz.contactBasis}</p>
        <p>{datenschutz.contactStorage}</p>
      </section>
      <section data-reveal>
        <h2>{datenschutz.recipientsTitle}</h2>
        <p>{datenschutz.recipientsText}</p>
        {(mail || transfers) && (
          <dl className="legal-facts">
            {mail && <div><dt>{datenschutz.mailLabel}</dt><dd>{mail}</dd></div>}
            {transfers && <div><dt>{datenschutz.transferLabel}</dt><dd>{transfers}</dd></div>}
          </dl>
        )}
      </section>
      <section data-reveal>
        <h2>{datenschutz.devicesTitle}</h2>
        <p>{datenschutz.devicesText}</p>
      </section>
      <section data-reveal>
        <h2>{datenschutz.rightsTitle}</h2>
        <p>{datenschutz.rightsText}</p>
      </section>
      <section data-reveal>
        <h2>{datenschutz.objectionTitle}</h2>
        <p>{datenschutz.objectionText}</p>
      </section>
      <section data-reveal>
        <h2>{datenschutz.complaintTitle}</h2>
        <p>{datenschutz.complaintText}</p>
        <address className="legal-address">
          <strong>{datenschutz.authority.name}</strong>
          <span>{datenschutz.authority.address}</span>
        </address>
        <a className="text-link" href={datenschutz.authority.href} data-underline>
          <span className="underline-label underline-label-visible">{datenschutz.authority.label}</span>
        </a>
      </section>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import { LegalPage, ProviderAddress, ProviderContact } from "@/components/legal-page";
import { site } from "@/content/site";
import { getLegalProfile } from "@/lib/legal-profile";
import { pageMetadata } from "@/lib/seo";

const { impressum } = site.legal;

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata(impressum.href, impressum.title, `Anbieterangaben und Kontaktdaten von ${site.name}.`);

export default function Impressum() {
  const { street, vatId, businessId, register } = getLegalProfile();

  return (
    <LegalPage title={impressum.title} intro={impressum.intro}>
      {!street && <p className="legal-notice">{impressum.addressPending}</p>}
      <section data-reveal>
        <h2>{impressum.providerTitle}</h2>
        <ProviderAddress street={street} />
      </section>
      <section data-reveal>
        <h2>{impressum.contactTitle}</h2>
        <ProviderContact />
      </section>
      {(vatId || businessId || register) && (
        <dl className="legal-facts" data-reveal>
          {vatId && <div><dt>{impressum.vatLabel}</dt><dd>{vatId}</dd></div>}
          {businessId && <div><dt>{impressum.businessIdLabel}</dt><dd>{businessId}</dd></div>}
          {register && <div><dt>{impressum.registerLabel}</dt><dd>{register}</dd></div>}
        </dl>
      )}
      <section data-reveal>
        <h2>{impressum.disputeTitle}</h2>
        <p>{impressum.disputeText}</p>
      </section>
    </LegalPage>
  );
}

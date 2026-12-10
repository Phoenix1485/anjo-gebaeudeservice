import type { Metadata } from "next";
import { LegalPage, ProviderAddress, ProviderContact } from "@/components/legal-page";
import { site } from "@/content/site";
import { getLegalProfile } from "@/lib/legal-profile";

const { impressum } = site.legal;

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: impressum.title };

export default function Impressum() {
  const { street, vatId, businessId, register } = getLegalProfile();

  return (
    <LegalPage title={impressum.title} intro={impressum.intro}>
      {!street && <p className="legal-notice">{impressum.addressPending}</p>}
      <section>
        <h2>{impressum.providerTitle}</h2>
        <ProviderAddress street={street} />
      </section>
      <section>
        <h2>{impressum.contactTitle}</h2>
        <ProviderContact />
      </section>
      {(vatId || businessId || register) && (
        <dl className="legal-facts">
          {vatId && <div><dt>{impressum.vatLabel}</dt><dd>{vatId}</dd></div>}
          {businessId && <div><dt>{impressum.businessIdLabel}</dt><dd>{businessId}</dd></div>}
          {register && <div><dt>{impressum.registerLabel}</dt><dd>{register}</dd></div>}
        </dl>
      )}
      <section>
        <h2>{impressum.disputeTitle}</h2>
        <p>{impressum.disputeText}</p>
      </section>
    </LegalPage>
  );
}

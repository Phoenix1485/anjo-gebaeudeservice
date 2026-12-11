import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { emailHref, site } from "@/content/site";
import { contactMailAvailable } from "@/lib/contact-mail";
import { pageMetadata } from "@/lib/seo";

const { contactPage } = site;

export const metadata: Metadata = pageMetadata(contactPage.href, contactPage.title, contactPage.description);
export const dynamic = "force-dynamic";

export default function Kontakt() {
  return (
    <>
      <Header />
      <main className="document-page contact-page" id="inhalt" tabIndex={-1}>
        <div className="wrap">
          <div className="document-column">
            <h1 data-enter>{contactPage.title}</h1>
            <section className="inquiry-section" aria-labelledby="inquiry-title">
              <div className="section-heading" data-enter data-reveal>
                <h2 id="inquiry-title">{contactPage.formTitle}</h2>
                <p>{contactPage.intro}</p>
              </div>
              <ContactForm
                copy={contactPage.form}
                available={contactMailAvailable()}
                privacyHref={`${site.legal.datenschutz.href}#kontaktformular`}
                loadingLabel={site.labels.routeLoading}
              />
            </section>
            <section className="inquiry-email" aria-labelledby="inquiry-email-title" data-reveal>
              <h2 id="inquiry-email-title">{contactPage.emailTitle}</h2>
              <a className="text-link" href={emailHref} data-underline>
                <span className="underline-label underline-label-visible">{site.contact.email}</span>
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

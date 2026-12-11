import { emailHref, phoneHref, site } from "@/content/site";
import { ButtonContent, buttonStyle } from "../button";
import { RouteLink } from "../route-link";

export function Contact() {
  const { contact, labels } = site;

  return (
    <section id={contact.id} className="section contact" aria-labelledby="contact-title">
      <div className="wrap split" data-reveal-group>
        <div className="section-heading" data-reveal>
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.text}</p>
          <div className="button-row contact-actions">
            <a {...buttonStyle({ appearance: "primary", variant: "fill" })} href={phoneHref}>
              <ButtonContent icon="phone" variant="fill">{labels.call}</ButtonContent>
            </a>
            <a {...buttonStyle({ appearance: "secondary", variant: "magnetic" })} href={emailHref}>
              <ButtonContent icon="mail">{labels.email}</ButtonContent>
            </a>
          </div>
          <RouteLink className="text-link contact-form-link" href={site.contactPage.href} loadingLabel={site.labels.routeLoading} data-underline>
            <span className="underline-label underline-label-visible">{site.contactPage.formLink}</span>
          </RouteLink>
        </div>
        <div className="contact-details" data-reveal>
          <address>
            <strong>{contact.person}</strong>
            <span>{contact.address.locality} {contact.address.postalCode}</span>
          </address>
          <p><strong>{contact.hoursLabel}</strong><br />{contact.hoursText}</p>
        </div>
      </div>
    </section>
  );
}

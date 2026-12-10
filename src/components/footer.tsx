import { emailHref, phoneHref, site } from "@/content/site";
import { ButtonLabel } from "./button-label";
import { RouteLink } from "./route-link";

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap" data-reveal>
          <div className="footer-main">
            <div>
              <p className="footer-name">{site.name}</p>
              <div className="footer-contact">
                <a className="text-link" href={phoneHref} data-underline>
                  <span className="underline-label underline-label-visible">{site.contact.phone}</span>
                </a>
                <a className="text-link" href={emailHref} data-underline>
                  <span className="underline-label underline-label-visible">{site.contact.email}</span>
                </a>
              </div>
            </div>
            <nav aria-label={site.footer.legalNav} className="footer-legal">
              {[site.legal.impressum, site.legal.datenschutz].map(({ href, title }) => (
                <RouteLink className="text-link" key={href} href={href} loadingLabel={site.labels.routeLoading} data-underline>
                  <span className="underline-label underline-label-visible">{title}</span>
                </RouteLink>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <p>{site.footer.copyright}</p>
            <a className="text-link" href={site.hero.credit.href} data-underline>
              <span className="underline-label underline-label-visible">{site.hero.credit.label}</span>
            </a>
          </div>
        </div>
      </footer>
      <div className="actionbar">
        <a className="button button-primary" href={phoneHref}>
          <ButtonLabel icon="phone">{site.labels.mobileCall}</ButtonLabel>
        </a>
      </div>
    </>
  );
}

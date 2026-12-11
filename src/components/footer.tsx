import { emailHref, phoneHref, site } from "@/content/site";
import { ButtonContent, buttonStyle } from "./button";
import { Reveal } from "./reveal";
import { RouteLink } from "./route-link";
import { ScrollControls } from "./scroll-controls";

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap" data-reveal-group>
          <div className="footer-main" data-reveal>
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
          <div className="footer-bottom" data-reveal>
            <p>{site.footer.copyright}</p>
            <a className="text-link" href={site.hero.credit.href} data-underline>
              <span className="underline-label underline-label-visible">{site.hero.credit.label}</span>
            </a>
          </div>
        </div>
      </footer>
      <ScrollControls home={home} topLabel={site.labels.backToTop}>
        <a {...buttonStyle({ appearance: "primary", variant: "fill" })} href={phoneHref}>
          <ButtonContent icon="phone" variant="fill">{site.labels.mobileCall}</ButtonContent>
        </a>
      </ScrollControls>
      <Reveal />
    </>
  );
}

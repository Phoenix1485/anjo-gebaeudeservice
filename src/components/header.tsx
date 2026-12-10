import { phoneHref, site } from "@/content/site";
import { ButtonLabel } from "./button-label";
import { HeaderScrollState } from "./header-scroll-state";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { RouteLink } from "./route-link";

export function Header({ home = false }: { home?: boolean }) {
  const links = site.navigation.map(({ id, label }) => ({
    label,
    href: id === site.contact.id ? site.contactPage.href : `${home ? "" : "/"}#${id}`,
  }));

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="skip-link button button-primary" href="#inhalt" data-underline>
          <span className="underline-label">{site.labels.skip}</span>
        </a>
        <Logo />
        <nav className="desktop-nav" aria-label={site.labels.mainNav}>
          {links.map(({ label, href }) => (
            <RouteLink key={href} href={href} loadingLabel={site.labels.routeLoading} data-underline>
              <span className="underline-label">{label}</span>
            </RouteLink>
          ))}
        </nav>
        <a className="button button-primary header-call" href={phoneHref}>
          <ButtonLabel icon="phone">{site.contact.phone}</ButtonLabel>
        </a>
        <MobileMenu
          links={links}
          openLabel={site.labels.menuOpen}
          closeLabel={site.labels.menuClose}
          navLabel={site.labels.mainNav}
          loadingLabel={site.labels.routeLoading}
        />
      </div>
      <HeaderScrollState />
    </header>
  );
}

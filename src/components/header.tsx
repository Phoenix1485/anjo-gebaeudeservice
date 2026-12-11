import { phoneHref, site } from "@/content/site";
import { ButtonContent, ButtonInner, buttonStyle } from "./button";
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
        <a {...buttonStyle({ appearance: "primary", className: "skip-link" })} href="#inhalt" data-underline>
          <ButtonInner><span className="underline-label">{site.labels.skip}</span></ButtonInner>
        </a>
        <Logo />
        <nav className="desktop-nav" aria-label={site.labels.mainNav}>
          {links.map(({ label, href }) => (
            <RouteLink key={href} href={href} loadingLabel={site.labels.routeLoading} data-underline>
              <span className="underline-label">{label}</span>
            </RouteLink>
          ))}
        </nav>
        <a {...buttonStyle({ appearance: "primary", variant: "fill", className: "header-call" })} href={phoneHref}>
          <ButtonContent icon="phone" variant="fill">{site.contact.phone}</ButtonContent>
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

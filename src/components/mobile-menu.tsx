"use client";

import { useRef } from "react";
import { Button } from "./button";
import { RouteLink } from "./route-link";

type Props = {
  links: readonly { label: string; href: string }[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  loadingLabel: string;
};

export function MobileMenu({ links, openLabel, closeLabel, navLabel, loadingLabel }: Props) {
  const menu = useRef<HTMLDivElement>(null);

  return (
    <div className="mobile-navigation">
      <Button className="menu-toggle" popoverTarget="mobile-menu" data-underline>
        <span className="menu-open-label underline-label button-content-inner">{openLabel}</span>
        <span className="menu-close-label underline-label button-content-inner">{closeLabel}</span>
      </Button>
      <div id="mobile-menu" className="mobile-menu" ref={menu} popover="auto">
        <nav className="wrap" aria-label={navLabel}>
          {links.map(({ label, href }) => (
            <RouteLink key={href} href={href} loadingLabel={loadingLabel} onClick={() => menu.current?.hidePopover()} data-underline>
              <span className="underline-label">{label}</span>
            </RouteLink>
          ))}
        </nav>
      </div>
    </div>
  );
}

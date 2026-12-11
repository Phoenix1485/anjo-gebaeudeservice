"use client";

import Link from "next/link";
import { type AnchorHTMLAttributes, useContext } from "react";
import { PageLoadingContext } from "./page-loader";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  loadingLabel: string;
};

export function RouteLink({ href, loadingLabel, children, ...props }: Props) {
  const startNavigation = useContext(PageLoadingContext);

  if (href.startsWith("#")) {
    return <a href={href} {...props}>{children}</a>;
  }

  return (
    <Link href={href} onNavigate={() => startNavigation?.(href, loadingLabel)} {...props}>
      {children}
    </Link>
  );
}

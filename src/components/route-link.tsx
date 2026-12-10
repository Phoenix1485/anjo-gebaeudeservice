"use client";

import Link, { useLinkStatus } from "next/link";
import { type AnchorHTMLAttributes, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  loadingLabel: string;
};

function RouteFeedback({ label }: { label: string }) {
  const { pending } = useLinkStatus();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!pending) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setVisible(true), 160);
    return () => window.clearTimeout(timer);
  }, [pending]);

  if (!pending || !visible) return null;

  return createPortal(<div className="route-feedback" role="status">{label}</div>, document.body);
}

export function RouteLink({ href, loadingLabel, children, ...props }: Props) {
  if (href.startsWith("#")) {
    return <a href={href} {...props}>{children}</a>;
  }

  return (
    <Link href={href} {...props}>
      {children}
      <RouteFeedback label={loadingLabel} />
    </Link>
  );
}

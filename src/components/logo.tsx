import Image from "next/image";
import { site } from "@/content/site";
import { RouteLink } from "./route-link";

export function Logo() {
  const { kind, src } = site.logo;

  return (
    <RouteLink className="brand-link" href="/" loadingLabel={site.labels.routeLoading} data-underline>
      <span className={kind === "legacy" ? "brand-mark brand-mark-legacy" : "brand-mark"}>
        {kind === "legacy" ? (
          <Image src={src} alt="" sizes="(min-width: 58rem) 105px, 80px" priority placeholder="blur" />
        ) : (
          <Image src={src} alt="" fill sizes="(min-width: 58rem) 39px, 31px" priority />
        )}
      </span>
      <span className="brand-name">
        <strong className="underline-label">{site.brand.wordmark}</strong>
        {" "}
        <span className="underline-label">{site.brand.descriptor}</span>
      </span>
    </RouteLink>
  );
}

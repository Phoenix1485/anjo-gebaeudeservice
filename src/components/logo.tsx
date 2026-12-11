import Image from "next/image";
import { site } from "@/content/site";
import { RouteLink } from "./route-link";

export function Logo() {
  return (
    <RouteLink className="brand-link" href="/" loadingLabel={site.labels.routeLoading} data-underline>
      <span className="brand-mark">
        <Image src={site.logo} alt="" fill sizes="(min-width: 58rem) 39px, 31px" priority />
      </span>
      <span className="brand-name">
        <strong className="underline-label">{site.brand.wordmark}</strong>
        {" "}
        <span className="underline-label">{site.brand.descriptor}</span>
      </span>
    </RouteLink>
  );
}

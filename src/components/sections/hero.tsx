import Image from "next/image";
import { phoneHref, site } from "@/content/site";
import { ButtonLabel } from "../button-label";
import { Icon } from "../icons";
import { RouteLink } from "../route-link";

export function Hero() {
  const { hero, contactPage, prices } = site;
  const primaryOffer = prices.items[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-layout" data-reveal-group>
        <div className="hero-copy" data-reveal-group>
          <h1 id="hero-title" data-enter data-reveal>{hero.title}</h1>
          <p className="hero__lead" data-enter data-reveal>{hero.text}</p>
          <div className="button-row hero-actions" data-enter data-reveal>
            <a className="button button-primary" href={phoneHref}>
              <ButtonLabel icon="phone">{hero.call}</ButtonLabel>
            </a>
            <RouteLink className="button button-secondary" href={contactPage.href} loadingLabel={site.labels.routeLoading}>
              <ButtonLabel>{hero.offer}</ButtonLabel>
            </RouteLink>
          </div>
        </div>
        <div className="hero-media" data-enter data-reveal>
          <div className="hero-image photo">
            <Image
              {...hero.image}
              id="hero-photo"
              fill
              priority
              fetchPriority="high"
              decoding="sync"
              quality={65}
              sizes="(min-width: 120rem) 586px, (min-width: 90rem) calc(20.833vw + 186px), (min-width: 81rem) 486px, (min-width: 58rem) 38vw, 92vw"
            />
          </div>
          <a className="hero-rate" href={`#${prices.id}`} data-underline>
            <span>
              <strong>{primaryOffer.title}</strong>
              <span className="hero-rate-link underline-label underline-label-visible">{hero.priceLink}</span>
            </span>
            <span className="hero-rate-value">{prices.from} <strong>{primaryOffer.amount}</strong> {prices.unit}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="trust-bar" aria-label={site.trust.label}>
      <ul className="wrap trust-list" role="list" data-reveal-group>
        {site.trust.items.map(item => (
          <li key={item} data-reveal><Icon name="check" /><span>{item}</span></li>
        ))}
      </ul>
    </section>
  );
}

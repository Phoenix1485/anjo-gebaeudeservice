import Image from "next/image";
import { phoneHref, site } from "@/content/site";
import { ButtonContent, buttonStyle } from "../button";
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
            <a {...buttonStyle({ appearance: "primary", variant: "fill" })} href={phoneHref}>
              <ButtonContent icon="phone" variant="fill">{hero.call}</ButtonContent>
            </a>
            <RouteLink {...buttonStyle({ appearance: "secondary", variant: "roll" })} href={contactPage.href} loadingLabel={site.labels.routeLoading}>
              <ButtonContent variant="roll">{hero.offer}</ButtonContent>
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
          <a {...buttonStyle({ variant: "icon", className: "hero-rate" })} href={`#${prices.id}`}>
            <span>
              <strong>{primaryOffer.title}</strong>
              <span className="hero-rate-link">
                <ButtonContent variant="icon" icon="arrow-up-right" iconPosition="end">{hero.priceLink}</ButtonContent>
              </span>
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

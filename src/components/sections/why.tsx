import Image from "next/image";
import { site } from "@/content/site";
import { Icon } from "../icons";

export function Why() {
  const { why } = site;

  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="split">
          <div className="section-heading" data-reveal>
            <h2 id="why-title">{why.title}</h2>
            <p>{why.text}</p>
          </div>
          <ul className="check-list why-list" role="list" data-reveal-group>
            {why.items.map(item => <li key={item} data-reveal><Icon name="check" /><span>{item}</span></li>)}
          </ul>
        </div>
        <ul className="highlight-list" role="list" data-reveal-group>
          {why.highlights.map(({ title, icon }) => (
            <li key={title} data-reveal>
              <span className="image-zoom highlight-icon">
                <Image {...icon} width={48} height={48} sizes="48px" placeholder="blur" />
              </span>
              <span>{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import { site } from "@/content/site";
import { Icon } from "../icons";

export function Why() {
  const { why } = site;

  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="wrap" data-reveal>
        <div className="split">
          <div className="section-heading">
            <h2 id="why-title">{why.title}</h2>
            <p>{why.text}</p>
          </div>
          <ul className="check-list why-list" role="list">
            {why.items.map(item => <li key={item}><Icon name="check" /><span>{item}</span></li>)}
          </ul>
        </div>
        <ul className="highlight-list" role="list">
          {why.highlights.map(({ title, icon }) => (
            <li key={title}>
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

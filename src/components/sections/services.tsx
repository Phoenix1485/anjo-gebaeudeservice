import Image from "next/image";
import { site } from "@/content/site";

export function Services() {
  const { services } = site;

  return (
    <section id={services.id} className="section section-with-image services" aria-labelledby="services-title">
      <div className="section-image" aria-hidden="true">
        <Image src={services.image} alt="" fill quality={65} sizes="100vw" />
      </div>
      <div className="wrap split">
        <h2 id="services-title" data-reveal>{services.title}</h2>
        <ul className="service-list" role="list" data-reveal-group>
          {services.items.map(({ title, text }) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { site } from "@/content/site";

export function Services() {
  const { services } = site;

  return (
    <section id={services.id} className="section" aria-labelledby="services-title">
      <div className="wrap split" data-reveal>
        <h2 id="services-title">{services.title}</h2>
        <ul className="service-list" role="list">
          {services.items.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { site } from "@/content/site";

export function Prices() {
  const { prices } = site;

  return (
    <section id={prices.id} className="section prices" aria-labelledby="prices-title">
      <div className="wrap" data-reveal>
        <div className="section-heading">
          <h2 id="prices-title">{prices.title}</h2>
          <p>{prices.text}</p>
        </div>
        <div className="price-grid">
          {prices.items.map(({ title, amount, text }, index) => (
            <article key={title} className={index === 0 ? "card price-card price-primary" : "card price-card"}>
              <h3>{title}</h3>
              <p className="price-value">{prices.from} <strong>{amount}</strong> <span>{prices.unit}</span></p>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="price-note">{prices.note}</p>
      </div>
    </section>
  );
}

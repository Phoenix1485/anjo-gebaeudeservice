import Image from "next/image";
import { site } from "@/content/site";

export function Testimonials() {
  const { testimonials } = site;

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="wrap" data-reveal>
        <h2 id="testimonials-title">{testimonials.title}</h2>
        <div className="review-grid">
          {testimonials.items.map(({ quote, name, location, avatar }) => (
            <figure className="card review" key={name}>
              <blockquote><p>„{quote}“</p></blockquote>
              <figcaption>
                {avatar && (
                  <span className="image-zoom review-avatar">
                    <Image {...avatar} width={52} height={52} sizes="52px" placeholder="blur" />
                  </span>
                )}
                <span><strong>{name}</strong><span>{location}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

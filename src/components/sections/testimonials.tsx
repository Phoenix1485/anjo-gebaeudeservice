import Image from "next/image";
import { site } from "@/content/site";

export function Testimonials() {
  const { testimonials } = site;

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="wrap">
        <h2 id="testimonials-title" data-reveal>{testimonials.title}</h2>
        <div className="review-grid" data-reveal-group>
          {testimonials.items.map(({ quote, name, location, avatar }) => (
            <figure className="card review" key={name} data-reveal>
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

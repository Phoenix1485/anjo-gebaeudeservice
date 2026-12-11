import Image from "next/image";
import { site } from "@/content/site";
import { Icon } from "../icons";

export function About() {
  const { about } = site;

  return (
    <section id={about.id} className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div>
          <h2 id="about-title" data-reveal>{about.title}</h2>
          <div className="founder" data-reveal-group>
            <div className="photo portrait" data-reveal>
              <Image {...about.person.image} fill quality={65} placeholder="blur" sizes="(min-width: 120rem) 464px, (min-width: 90rem) calc(16.667vw + 144px), (min-width: 81rem) 384px, (min-width: 48rem) 29vw, 92vw" />
            </div>
            <figure className="founder-letter" data-reveal>
              <figcaption className="founder-name">
                <h3>{about.person.name}</h3>
                <p>{about.person.role}</p>
              </figcaption>
              <blockquote>
                <p>„{about.person.quote}“</p>
              </blockquote>
              <p className="signature">{about.person.signature}</p>
            </figure>
          </div>
        </div>
        <div className="team" data-reveal-group>
          <div className="team-copy" data-reveal>
            <h3>{about.team.title}</h3>
            <p>{about.team.text}</p>
            <ul className="check-list" role="list">
              {about.team.items.map(item => <li key={item}><Icon name="check" /><span>{item}</span></li>)}
            </ul>
          </div>
          <div className="photo team-photo" data-reveal>
            <Image {...about.team.image} fill placeholder="blur" sizes="(min-width: 120rem) 708px, (min-width: 90rem) calc(25vw + 228px), (min-width: 81rem) 588px, (min-width: 48rem) 45vw, 92vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

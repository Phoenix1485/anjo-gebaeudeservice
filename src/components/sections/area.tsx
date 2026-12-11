import Image from "next/image";
import { site } from "@/content/site";
import { Icon } from "../icons";

export function Area() {
  const { area } = site;

  return (
    <section className="section section-with-image area" aria-labelledby="area-title">
      <div className="section-image" aria-hidden="true">
        <Image src={area.image} alt="" fill quality={65} sizes="100vw" />
      </div>
      <div className="wrap">
        <h2 id="area-title" data-reveal>{area.title}</h2>
        <ul className="area-list" role="list" data-reveal-group>
          {[...area.items, area.vicinity].map(place => (
            <li key={place} data-reveal><Icon name="pin" /><span>{place}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

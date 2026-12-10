import { site } from "@/content/site";
import { Icon } from "../icons";

export function Area() {
  const { area } = site;

  return (
    <section className="section area" aria-labelledby="area-title">
      <div className="wrap split" data-reveal>
        <h2 id="area-title">{area.title}</h2>
        <ul className="area-list" role="list">
          {[...area.items, area.vicinity].map(place => (
            <li key={place}><Icon name="pin" /><span>{place}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

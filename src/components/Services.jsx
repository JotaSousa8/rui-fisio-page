import { services } from "../data/content";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section className="section services" id="servicos">
      <Reveal>
        <p className="section__eyebrow">{services.eyebrow}</p>
        <h2 className="section__title">{services.title}</h2>
        <p className="section__intro">{services.intro}</p>
        <ul className="service-list">
          {services.items.map((item) => (
            <li key={item.title} className="service-item">
              <h3 className="service-item__title">{item.title}</h3>
              <p className="service-item__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

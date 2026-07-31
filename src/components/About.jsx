import { about } from "../data/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section about" id="sobre">
      <Reveal>
        <p className="section__eyebrow">{about.eyebrow}</p>
        <div className="about-layout">
          <div className="about-copy">
            <h2 className="section__title">{about.title}</h2>
            <div className="prose">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <figure className="about-photo">
            <img
              src={about.photo}
              alt={about.photoAlt}
              width="640"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </Reveal>
    </section>
  );
}

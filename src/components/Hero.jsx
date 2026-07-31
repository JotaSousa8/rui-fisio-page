import { hero, site } from "../data/content";

export default function Hero() {
  return (
    <section className="hero" id="topo" aria-label="Início">
      <div
        className="hero__media"
        style={{ backgroundImage: `url(${hero.image})` }}
        role="img"
        aria-label={hero.imageAlt}
      />
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__place reveal reveal--1">{hero.place}</p>
        <h1 className="hero__title reveal reveal--2">
          <span className="hero__name">{hero.name}</span>
          <span className="hero__headline">{hero.headline}</span>
        </h1>
        <p className="hero__pitch reveal reveal--3">{hero.pitch}</p>
        <div className="hero__actions reveal reveal--4">
          <a className="btn btn--primary" href="#contacto">
            {hero.cta}
          </a>
          <a className="btn btn--ghost" href="#sobre">
            {hero.ctaSecondary}
          </a>
        </div>
        <p className="hero__find reveal reveal--5">
          Ou{" "}
          <a href={`mailto:${site.email}`}>email</a>
          {" · "}
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}

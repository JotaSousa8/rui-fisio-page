import { contact, site } from "../data/content";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section className="section contact" id="contacto">
      <Reveal>
        <p className="section__eyebrow">{contact.eyebrow}</p>
        <h2 className="section__title">{contact.title}</h2>
        <p className="section__intro">{contact.text}</p>
        <div className="contact-actions">
          <a className="btn btn--primary" href={`mailto:${site.email}`}>
            {contact.ctaEmail}
          </a>
          <a
            className="btn btn--ghost"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {contact.ctaWhatsApp}
          </a>
        </div>
        <dl className="contact-meta">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Telefone</dt>
            <dd>
              <a href={site.phoneHref}>{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Local</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}

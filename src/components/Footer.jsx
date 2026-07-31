import { site } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        <a href="#topo">Início</a>
        {" · "}
        <a href="#servicos">Serviços</a>
        {" · "}
        <a href={`mailto:${site.email}`}>Email</a>
        {" · "}
        <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </p>
      <p className="site-footer__copy">
        © {year} {site.brand} · {site.role} · {site.location}
      </p>
    </footer>
  );
}

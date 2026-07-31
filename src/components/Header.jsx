import { useEffect, useState } from "react";
import { site } from "../data/content";

const links = [
  { href: "#sobre", label: "Abordagem" },
  { href: "#servicos", label: "Serviços" },
  { href: "#percurso", label: "Percurso" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#topo">
        <span className="brand__mark" aria-hidden="true">
          {site.brandMark}
        </span>
        <span className="brand__text">
          <span className="brand__name">{site.brand}</span>
          <span className="brand__role">{site.role}</span>
        </span>
      </a>

      <nav className="nav" aria-label="Principal">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href="#contacto">
        Marcar
      </a>
    </header>
  );
}

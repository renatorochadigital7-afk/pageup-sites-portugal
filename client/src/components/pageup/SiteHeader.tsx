import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "../../content/pageupPortugal";

const links = [
  { href: "#projectos", label: "Projetos" },
  { href: "#solucoes", label: "Soluções" },
  { href: "#processo", label: "Processo" },
  { href: "#contacto", label: "Contacto" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const contactUrl = whatsappUrl(
    "Olá! Vi o site da PageUp Sites Portugal e gostaria de falar sobre o meu projeto.",
  );

  return (
    <header className="site-header">
      <div className="site-shell site-header__inner">
        <a
          className="brand-lockup"
          href="#inicio"
          aria-label="PageUp Sites Portugal — início"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/images/pageup-sites-mark.svg" alt="" />
          <span className="brand-lockup__wordmark">
            <strong>PageUp<span>Sites</span></strong>
            <small>PORTUGAL · DIGITAL</small>
          </span>
        </a>

        <nav
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          id="site-navigation"
          aria-label="Navegação principal"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button--header" href={contactUrl} target="_blank" rel="noreferrer">
          Falar connosco <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

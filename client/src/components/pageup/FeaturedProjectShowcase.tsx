import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";

const smileMoreUrl = "https://www.smilemoreporto.pt/";

export default function FeaturedProjectShowcase() {
  return (
    <div className="featured-showcase">
      <div className="featured-showcase__halo featured-showcase__halo--outer" aria-hidden="true" />
      <div className="featured-showcase__halo featured-showcase__halo--inner" aria-hidden="true" />
      <div className="showcase-stamp" aria-hidden="true">
        <span className="showcase-stamp__dot" />
        PAGEUP SITES <i>·</i> PORTUGAL
      </div>

      <div className="browser-window browser-window--hero" aria-hidden="true">
        <div className="browser-window__bar">
          <div className="browser-window__dots"><i /><i /><i /></div>
          <div className="browser-window__address">
            <LockKeyhole size={12} />
            <span>pt.pageupsites.com</span>
          </div>
          <span className="browser-window__external"><ArrowUpRight size={16} /></span>
        </div>

        <div className="hero-site-preview">
          <div className="hero-site-preview__header">
            <span className="hero-site-preview__brand"><strong>PageUp</strong><i>Sites</i></span>
            <div className="hero-site-preview__nav"><span>Projectos</span><span>Soluções</span><span>Contacto</span></div>
            <span className="hero-site-preview__contact">Fale connosco <ArrowUpRight size={11} /></span>
          </div>

          <div className="hero-site-preview__main">
            <div className="hero-site-preview__copy">
              <span className="hero-site-preview__eyebrow">CRIAÇÃO DE SITES · PORTUGAL</span>
              <h2>Sites e landing pages para marcas reais.</h2>
              <p>Websites profissionais, responsivos e pensados para apresentar o valor do seu negócio.</p>
              <span className="hero-site-preview__button">Conheça as soluções <ArrowRight size={12} /></span>
            </div>
            <div className="hero-site-preview__art">
              <span className="hero-site-preview__art-label">PAGEUP SITES · PORTUGAL</span>
              <strong>Sites<br /><em>para a sua marca.</em></strong>
              <span className="hero-site-preview__art-note">Profissionais. Responsivos.</span>
              <span className="hero-site-preview__art-orb" />
            </div>
          </div>

          <div className="hero-site-preview__footer">
            <span><i>01</i> Landing pages</span>
            <span><i>02</i> OnePage</span>
            <span><i>03</i> Websites institucionais</span>
          </div>
        </div>
      </div>

      <a
        className="hero-project-card"
        href={smileMoreUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Abrir o website da Smile More Clinic, clínica de medicina dentária no Porto"
      >
        <span className="hero-project-card__image">
          <img
            src="/portfolio/smile-more-20261113.webp"
            alt=""
            fetchPriority="high"
          />
        </span>
        <span className="hero-project-card__copy">
          <span className="hero-project-card__eyebrow">PROJETO EM DESTAQUE</span>
          <strong>Smile More Clinic</strong>
          <span className="hero-project-card__category">Medicina dentária · Porto</span>
          <span className="hero-project-card__visit">Visitar website <ArrowUpRight size={13} aria-hidden="true" /></span>
        </span>
      </a>

      <span className="featured-showcase__orbit-dot featured-showcase__orbit-dot--one" aria-hidden="true" />
      <span className="featured-showcase__orbit-dot featured-showcase__orbit-dot--two" aria-hidden="true" />
    </div>
  );
}

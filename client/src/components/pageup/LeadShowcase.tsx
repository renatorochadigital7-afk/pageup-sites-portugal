import { ArrowUpRight, LockKeyhole } from "lucide-react";

const leadOdontoUrl = "https://www.leadodonto.com.br/";

export default function LeadShowcase() {
  return (
    <div className="lead-showcase" aria-label="Projecto em destaque: Lead Odonto">
      <div className="lead-showcase__halo lead-showcase__halo--outer" aria-hidden="true" />
      <div className="lead-showcase__halo lead-showcase__halo--inner" aria-hidden="true" />
      <div className="showcase-stamp" aria-hidden="true">
        <span className="showcase-stamp__dot" />
        WEBSITE REAL <i>·</i> PROJECTO PAGEUP
      </div>

      <div className="browser-window browser-window--hero">
        <div className="browser-window__bar">
          <div className="browser-window__dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="browser-window__address">
            <LockKeyhole size={12} aria-hidden="true" />
            <span>leadodonto.com.br</span>
          </div>
          <a
            className="browser-window__external"
            href={leadOdontoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir o website Lead Odonto"
          >
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <a
          className="browser-window__screen"
          href={leadOdontoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Visitar o website Lead Odonto"
        >
          <img
            src="/portfolio/lead-odonto-20261113.webp"
            alt="Captura do website Lead Odonto: Google Ads e Meta Ads para clínicas dentárias"
            fetchPriority="high"
          />
        </a>
      </div>

      <div className="lead-caption">
        <span className="lead-caption__mark" aria-hidden="true">
          <img src="/images/pageup-sites-mark.svg" alt="" />
        </span>
        <span className="lead-caption__copy">
          <strong>Lead Odonto</strong>
          <small>Marketing dentário · Website criado pela PageUp</small>
        </span>
        <span className="lead-caption__index">01 <i>/ 12</i></span>
      </div>
      <span className="lead-showcase__orbit-dot lead-showcase__orbit-dot--one" aria-hidden="true" />
      <span className="lead-showcase__orbit-dot lead-showcase__orbit-dot--two" aria-hidden="true" />
    </div>
  );
}

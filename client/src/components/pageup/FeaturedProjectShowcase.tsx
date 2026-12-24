import { ArrowUpRight, LockKeyhole } from "lucide-react";

const smileMoreUrl = "https://www.smilemoreporto.pt/";

export default function FeaturedProjectShowcase() {
  return (
    <div className="featured-showcase" aria-label="Projecto em destaque: Smile More Clinic">
      <div className="featured-showcase__halo featured-showcase__halo--outer" aria-hidden="true" />
      <div className="featured-showcase__halo featured-showcase__halo--inner" aria-hidden="true" />
      <div className="showcase-stamp" aria-hidden="true">
        <span className="showcase-stamp__dot" />
        WEBSITE REAL <i>·</i> PROJECTO PAGEUP
      </div>

      <div className="browser-window browser-window--hero">
        <div className="browser-window__bar">
          <div className="browser-window__dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="browser-window__address">
            <LockKeyhole size={12} aria-hidden="true" />
            <span>smilemoreporto.pt</span>
          </div>
          <a
            className="browser-window__external"
            href={smileMoreUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir o website Smile More Clinic"
          >
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <a
          className="browser-window__screen"
          href={smileMoreUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Visitar o website Smile More Clinic"
        >
          <img
            src="/portfolio/smile-more-20261113.webp"
            alt="Captura do website Smile More Clinic, clínica de medicina dentária no Porto"
            fetchPriority="high"
          />
        </a>
      </div>

      <div className="featured-caption">
        <span className="featured-caption__mark" aria-hidden="true">
          <img src="/images/pageup-sites-mark.svg" alt="" />
        </span>
        <span className="featured-caption__copy">
          <strong>Smile More Clinic</strong>
          <small>Medicina dentária · Porto</small>
        </span>
        <span className="featured-caption__index">03 <i>/ 12</i></span>
      </div>
      <span className="featured-showcase__orbit-dot featured-showcase__orbit-dot--one" aria-hidden="true" />
      <span className="featured-showcase__orbit-dot featured-showcase__orbit-dot--two" aria-hidden="true" />
    </div>
  );
}

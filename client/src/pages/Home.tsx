import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe2,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import FeaturedProjectShowcase from "../components/pageup/FeaturedProjectShowcase";
import ProjectCard from "../components/pageup/ProjectCard";
import SiteHeader from "../components/pageup/SiteHeader";
import { pageupGoogleSearchUrl, plans, portfolio, processSteps, whatsappNumber, whatsappUrl } from "../content/pageupPortugal";

const generalContact = whatsappUrl(
  "Olá! Vi o site da PageUp Sites Portugal e gostaria de falar sobre o meu projeto.",
);

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero__wash" aria-hidden="true" />
          <div className="site-shell">
            <div className="hero-layout">
              <div className="hero-copy">
                <p className="eyebrow"><span className="eyebrow__spark" />EMPRESA BRASILEIRA · ATENDIMENTO REMOTO EM PORTUGAL</p>
                <h1 id="hero-title">A sua marca<br /><em>merece ser lembrada.</em></h1>
                <p className="hero-copy__description">
                  A PageUp é uma empresa brasileira, já activa no Brasil e agora também a atender Portugal remotamente com criação de sites.
                </p>
                <div className="hero-actions">
                  <a className="button button--primary" href="#projectos">
                    Explorar projetos <ArrowRight size={17} aria-hidden="true" />
                  </a>
                  <a className="text-link" href={generalContact} target="_blank" rel="noreferrer">
                    Falar pelo WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="hero-starting-price">
                  <span className="hero-starting-price__line" aria-hidden="true" />
                  <span>Soluções a partir de</span>
                  <strong>€ 200</strong>
                </div>
              </div>
              <FeaturedProjectShowcase />
            </div>
            <a className="hero-scroll" href="#projectos">
              <span>Uma selecção de projetos reais</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="capabilities" aria-label="Características dos websites PageUp">
          <div className="site-shell capabilities__inner">
            <div className="capabilities__intro"><span>PAGEUP SITES</span><strong>Presença digital com intenção.</strong></div>
            <div className="capability"><Smartphone size={18} aria-hidden="true" /><span>Responsivo em todos os ecrãs</span></div>
            <div className="capability"><ShieldCheck size={18} aria-hidden="true" /><span>Rápido e seguro</span></div>
            <div className="capability"><Globe2 size={18} aria-hidden="true" /><span>Alojamento na Vercel</span></div>
          </div>
        </section>

        <section className="section portfolio-section" id="projectos" aria-labelledby="portfolio-title">
          <div className="site-shell">
            <div className="section-heading section-heading--portfolio">
              <div>
                <p className="eyebrow"><span className="eyebrow__spark" />PORTFOLIO PAGEUP SITES · 12 PROJETOS</p>
                <h2 id="portfolio-title">Websites reais.<br /><em>Marcas com presença.</em></h2>
              </div>
              <p className="section-heading__description">
                Cada empresa tem uma história própria. Estes são alguns dos websites que a PageUp criou para a apresentar ao mundo.
              </p>
            </div>

            <div className="project-grid">
              {portfolio.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </div>

            <div className="portfolio-closer">
              <p>Tem um projeto em mente?</p>
              <a className="text-link" href={generalContact} target="_blank" rel="noreferrer">
                Fale-nos da sua ideia <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="solutions-section" id="solucoes" aria-labelledby="solutions-title">
          <div className="site-shell">
            <div className="section-heading section-heading--solutions">
              <div>
                <p className="eyebrow"><span className="eyebrow__spark" />ENCONTRE A SOLUÇÃO CERTA</p>
                <h2 id="solutions-title">O ponto de partida<br /><em>para a sua presença online.</em></h2>
              </div>
              <p className="section-heading__description">
                Escolha entre uma landing page, uma OnePage até seis secções ou um website institucional até seis páginas.
              </p>
            </div>

            <div className="plan-grid">
              {plans.map((plan, index) => (
                <article className={`plan-card${plan.featured ? " plan-card--featured" : ""}`} key={plan.name}>
                  <div className="plan-card__topline">
                    <span className="plan-card__label">{plan.label}</span>
                    <span className="plan-card__index">0{index + 1}</span>
                  </div>
                  <h3>{plan.name}</h3>
                  <p className="plan-card__description">{plan.description}</p>
                  <div className="plan-card__price"><span>€</span><strong>{plan.price}</strong></div>
                  <p className="plan-card__caption">valor do plano</p>
                  <ul className="plan-card__features">
                    {plan.features.map((feature) => (
                      <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>
                    ))}
                  </ul>
                  <a
                    className={`button ${plan.featured ? "button--primary" : "button--outline"} plan-card__cta`}
                    href={whatsappUrl(plan.message)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pedir proposta <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <p className="plan-card__condition">Sem compromisso nesta primeira conversa.</p>
                </article>
              ))}
            </div>

            <p className="plan-payment-note">
              50% do valor é pago no momento da contratação. Os restantes 50% são pagos após a conclusão do site, no momento da migração. Após a confirmação do pagamento final, enviamos os dados de acesso.
            </p>

            <div className="included-panel">
              <div className="included-panel__heading">
                <p className="eyebrow"><span className="eyebrow__spark" />EM TODAS AS SOLUÇÕES</p>
                <h3>O essencial para publicar o seu website.</h3>
                <p>Alojamento e publicação incluídos, com um website rápido e adaptado a diferentes ecrãs.</p>
              </div>
              <div className="included-panel__items">
                <div><Check size={16} aria-hidden="true" /><span>Rápido, seguro e responsivo</span></div>
                <div><Check size={16} aria-hidden="true" /><span>Alojamento gratuito na Vercel</span></div>
                <div><Check size={16} aria-hidden="true" /><span>Publicação com GitHub</span></div>
              </div>
              <p className="included-panel__note">O alojamento está incluído sem custos. O domínio próprio e serviços externos, se necessários, poderão ter custos.</p>
            </div>
          </div>
        </section>

        <section className="process-section" id="processo" aria-labelledby="process-title">
          <div className="site-shell process-layout">
            <div className="process-intro">
              <p className="eyebrow"><span className="eyebrow__spark" />SEM COMPLICAÇÕES</p>
              <h2 id="process-title">Da ideia a uma presença <em>digital profissional.</em></h2>
              <p>Um processo simples, com acompanhamento próximo desde a primeira conversa até à publicação.</p>
              <a className="text-link" href={generalContact} target="_blank" rel="noreferrer">
                Começar uma conversa <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="process-board">
              <div className="process-board__header">
                <span>COMO TRABALHAMOS</span>
                <span className="process-board__signal"><i /> PROCESSO EM 3 ETAPAS</span>
              </div>
              <ol className="process-steps">
                {processSteps.map((step) => (
                  <li className="process-step" key={step.number}>
                    <span className="process-step__number">{step.number}</span>
                    <div className="process-step__copy">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                    <ArrowUpRight className="process-step__arrow" size={17} aria-hidden="true" />
                  </li>
                ))}
              </ol>
              <div className="process-board__footer"><span>PAGEUP SITES</span><span>Do primeiro contacto à publicação <ArrowRight size={14} aria-hidden="true" /></span></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="site-shell">
            <div className="contact-card">
              <div className="contact-card__orb contact-card__orb--one" aria-hidden="true" />
              <div className="contact-card__orb contact-card__orb--two" aria-hidden="true" />
              <div className="contact-card__copy">
                <p className="eyebrow"><span className="eyebrow__spark" />O SEU PRÓXIMO PASSO COMEÇA AQUI</p>
                <h2 id="contact-title">Vamos criar algo que represente a sua marca?</h2>
                <p>Partilhe algumas informações. A PageUp percebe o que procura e apresenta as opções mais adequadas.</p>
                <a className="button button--primary contact-card__button" href={generalContact} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Falar com a PageUp <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <span className="contact-card__reassurance">Sem compromisso nesta primeira conversa.</span>
              </div>
              <div className="contact-card__side" aria-label={`WhatsApp ${whatsappNumber}`}>
                <span className="contact-card__side-label">CONTACTO DIRECTO</span>
                <div className="contact-card__bubble"><MessageCircle size={23} aria-hidden="true" /></div>
                <strong>Vamos conversar.</strong>
                <a href={generalContact} target="_blank" rel="noreferrer">WhatsApp <span>{whatsappNumber}</span><ArrowUpRight size={15} aria-hidden="true" /></a>
                <span className="contact-card__side-mark">PAGEUP / PORTUGAL</span>
              </div>
            </div>
          </div>
        </section>

        <section className="google-presence" aria-labelledby="google-presence-title">
          <div className="site-shell">
            <div className="google-presence__card">
              <div className="google-presence__mark" aria-hidden="true">
                <Search size={21} />
              </div>
              <div className="google-presence__copy">
                <p className="eyebrow"><span className="eyebrow__spark" />PAGEUP NO GOOGLE</p>
                <h2 id="google-presence-title">Pesquise a PageUp no Google.</h2>
                <p>Consulte os resultados de pesquisa relacionados com a PageUp no Google.</p>
              </div>
              <a
                className="google-presence__link"
                href={pageupGoogleSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver resultados no Google <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell site-footer__inner">
          <a className="brand-lockup brand-lockup--footer" href="#inicio" aria-label="PageUp Sites Portugal — voltar ao início">
            <img src="/images/pageup-sites-mark.svg" alt="" />
            <span className="brand-lockup__wordmark"><strong>PageUp<span>Sites</span></strong><small>BRASIL · PORTUGAL</small></span>
          </a>
          <p>Empresa brasileira, agora também a atender Portugal remotamente na criação de sites.</p>
          <div className="site-footer__links">
            <a href="#projectos">Projetos</a><a href="#solucoes">Soluções</a><a href="#processo">Processo</a>
          </div>
          <a className="site-footer__top" href="#inicio">Voltar ao início <ArrowUpRight size={15} aria-hidden="true" /></a>
          <span className="site-footer__rights">© 2026 PageUp Sites Portugal</span>
        </div>
      </footer>

      <a
        className="floating-contact"
        href={generalContact}
        target="_blank"
        rel="noreferrer"
        aria-label={`Falar com a PageUp Sites Portugal pelo WhatsApp, ${whatsappNumber}`}
      >
        <img src="/images/whatsapp-logo.png" alt="" aria-hidden="true" />
      </a>
    </>
  );
}

// Portfolio.jsx — Project grid with hover overlay reveal
import './Portfolio.css';

const portfolio = [
  {
    title:    'Lumio Finance App',
    category: 'UI Design · Mobile',
    img:      null,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accent:   '#667eea',
  },
  {
    title:    'Atlas Brand Identity',
    category: 'Branding · Print',
    img:      null,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    accent:   '#f5576c',
  },
  {
    title:    'Verdant Web Platform',
    category: 'Web Design · CMS',
    img:      null,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    accent:   '#4facfe',
  },
  {
    title:    'Ora Health Dashboard',
    category: 'UI/UX · SaaS',
    img:      null,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    accent:   '#43e97b',
  },
  {
    title:    'Fold E-Commerce',
    category: 'Web Design · Shopify',
    img:      null,
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    accent:   '#fa709a',
  },
  {
    title:    'Kōda Design System',
    category: 'Branding · UI',
    img:      null,
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    accent:   '#30cfd0',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="container">

        {/* Section header — split layout */}
        <div className="portfolio__header reveal">
          <div className="portfolio__header-left">
            <p className="section-tag">Our Work</p>
            <h2 className="section-title">
              Selected<br /><em>Projects</em>
            </h2>
          </div>
          <div className="portfolio__header-right">
            <p className="section-desc">
              A curated selection of projects where strategy met craft.
              Each one shaped with intent, refined with care.
            </p>
            <a href="#contact" className="btn btn--ghost btn--sm">
              View All Work →
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="portfolio__grid">
          {portfolio.map(({ title, category, gradient, accent }, i) => (
            <article
              key={title}
              className={`portfolio-item reveal delay-${(i % 4) + 1}`}
              tabIndex={0}
              role="figure"
              aria-label={title}
            >
              {/* Image / placeholder */}
              <div
                className="portfolio-item__img"
                style={{ background: gradient }}
              >
                {/* Decorative shapes inside placeholder */}
                <div className="portfolio-item__shape portfolio-item__shape--1" />
                <div className="portfolio-item__shape portfolio-item__shape--2" />
                <div className="portfolio-item__shape portfolio-item__shape--3" />
              </div>

              {/* Hover overlay */}
              <div className="portfolio-item__overlay">
                <div className="portfolio-item__overlay-inner">
                  <span className="portfolio-item__cat">{category}</span>
                  <h3 className="portfolio-item__title">{title}</h3>
                  <span className="portfolio-item__cta">
                    View Project
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8"
                            strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </div>

              {/* Below-image meta */}
              <div className="portfolio-item__meta">
                <span className="portfolio-item__meta-title">{title}</span>
                <span className="portfolio-item__meta-cat">{category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

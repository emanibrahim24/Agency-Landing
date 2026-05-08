// Hero.jsx — Full-viewport hero with editorial typography
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">

      {/* Decorative blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="hero__blob hero__blob--3" aria-hidden="true" />

      <div className="container hero__inner">

        {/* Left column: copy */}
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" />
            Design Studio — Est. 2018
          </p>

          <h1 className="hero__headline">
            We Design<br />
            Your <em>Ideas</em>
          </h1>

          <p className="hero__sub">
            Award-winning digital design studio crafting compelling brand
            identities, websites, and interfaces that captivate audiences
            and drive real business results.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Get Started
              <span className="btn__arrow">→</span>
            </a>
            <a href="#portfolio" className="btn btn--ghost">
              See Our Work
            </a>
          </div>

          {/* Social proof */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num">120<sup>+</sup></span>
              <span className="hero__stat-label">Projects Done</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">98<sup>%</sup></span>
              <span className="hero__stat-label">Client Satisfaction</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">8<sup>yr</sup></span>
              <span className="hero__stat-label">Experience</span>
            </div>
          </div>
        </div>

        {/* Right column: visual card */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card">
            <div className="hero__card-header">
              <div className="hero__card-dot" style={{ background: '#FF5F57' }} />
              <div className="hero__card-dot" style={{ background: '#FFBD2E' }} />
              <div className="hero__card-dot" style={{ background: '#28CA41' }} />
            </div>
            <div className="hero__card-preview">
              <div className="hcp__bar hcp__bar--wide hcp__bar--accent" />
              <div className="hcp__bar hcp__bar--med"  />
              <div className="hcp__bar hcp__bar--short" />
              <div className="hcp__block" />
              <div className="hcp__row">
                <div className="hcp__pill" />
                <div className="hcp__pill hcp__pill--ghost" />
              </div>
            </div>
            <div className="hero__card-badge">
              <span className="badge__pulse" />
              Currently designing
            </div>
          </div>

          {/* Floating chips */}
          <div className="hero__chip hero__chip--1">✦ UI/UX</div>
          <div className="hero__chip hero__chip--2">Branding ✦</div>
          <div className="hero__chip hero__chip--3">Web Design</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-label="Scroll down">
        <span className="hero__scroll-track"><span className="hero__scroll-thumb" /></span>
        <span className="hero__scroll-label">Scroll</span>
      </div>
    </section>
  );
}

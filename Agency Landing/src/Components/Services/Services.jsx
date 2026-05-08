// Services.jsx — Services cards with lift + glow on hover
import './Services.css';

const services = [
  {
    title: 'UI Design',
    desc:  'Modern and clean interfaces that delight users and drive conversions with precision-crafted visual systems.',
    icon:  (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4"  y="4"  width="40" height="28" rx="5" stroke="currentColor" strokeWidth="2.5"/>
        <rect x="16" y="38" width="16" height="4"  rx="2" fill="currentColor" opacity=".35"/>
        <line x1="12" y1="42" x2="36" y2="42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="10" y="11" width="12" height="8" rx="2" fill="currentColor" opacity=".25"/>
        <rect x="26" y="11" width="12" height="3" rx="1.5" fill="currentColor" opacity=".4"/>
        <rect x="26" y="17" width="8"  height="2" rx="1"   fill="currentColor" opacity=".25"/>
      </svg>
    ),
    color: '#2D6AFF',
    bg:    'rgba(45,106,255,0.08)',
  },
  {
    title: 'Branding',
    desc:  'Build a brand identity that resonates, from logo creation to complete visual language that tells your story.',
    icon:  (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M16 32 Q24 12 32 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="18" y1="26" x2="30" y2="26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="3" fill="currentColor" opacity=".4"/>
      </svg>
    ),
    color: '#FF3C2E',
    bg:    'rgba(255,60,46,0.08)',
  },
  {
    title: 'Web Design',
    desc:  'Responsive website design that looks stunning on every device, optimised for speed and user experience.',
    icon:  (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="40" height="32" rx="5" stroke="currentColor" strokeWidth="2.5"/>
        <line x1="4" y1="16" x2="44" y2="16" stroke="currentColor" strokeWidth="2"/>
        <circle cx="10" cy="12" r="1.5" fill="currentColor" opacity=".5"/>
        <circle cx="16" cy="12" r="1.5" fill="currentColor" opacity=".5"/>
        <circle cx="22" cy="12" r="1.5" fill="currentColor" opacity=".5"/>
        <rect x="10" y="21" width="10" height="13" rx="2" fill="currentColor" opacity=".2"/>
        <rect x="24" y="21" width="14" height="5"  rx="2" fill="currentColor" opacity=".3"/>
        <rect x="24" y="29" width="10" height="5"  rx="2" fill="currentColor" opacity=".2"/>
      </svg>
    ),
    color: '#00B37E',
    bg:    'rgba(0,179,126,0.08)',
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">

        {/* Section header */}
        <div className="section-header reveal">
          <p className="section-tag">What We Do</p>
          <h2 className="section-title">Services Built<br />to <em>Elevate</em> You</h2>
          <p className="section-desc">
            We combine strategy with craft to deliver design that's not just
            beautiful, but purposeful — every pixel earns its place.
          </p>
        </div>

        {/* Cards grid */}
        <div className="services__grid">
          {services.map(({ title, desc, icon, color, bg }, i) => (
            <article
              key={title}
              className="service-card reveal"
              style={{ '--card-color': color, '--card-bg': bg, animationDelay: `${i * 0.1}s` }}
            >
              <div className="service-card__icon-wrap">
                {icon}
              </div>

              {/* Number label */}
              <span className="service-card__num">0{i + 1}</span>

              <h3 className="service-card__title">{title}</h3>
              <p  className="service-card__desc">{desc}</p>

              <a href="#contact" className="service-card__link">
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

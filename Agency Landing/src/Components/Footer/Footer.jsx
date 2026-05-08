// Footer.jsx — Dark footer with social icons and legal text
import './Footer.css';

const socials = [
  {
    label: 'Twitter / X',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.23H2.744l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'Dribbble',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72M10.48 21.5c.91-4.76 4.36-7.04 7.52-8.5M2.5 12c4 0 6.85-.2 11 2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Behance',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.73zm-7.061-4h3.877c-.165-1.7-1.26-2.308-1.952-2.308-.786 0-1.79.463-1.925 2.308zM9.516 14.25H5.082v-1.5h4.434c.728 0 1.282.56 1.282 1.25 0 .69-.554 1.25-1.282 1.25zm.282-4.5H5.082v-1.5h4.716c.7 0 1.266.538 1.266 1.2 0 .662-.567 1.2-1.266 1.2zM13 9.75c0-2.722-2.228-4.75-4.972-4.75H2v14h6.34C11.047 19 13 17.162 13 14.8c0-1.33-.617-2.534-1.634-3.323C12.31 10.834 13 10.372 13 9.75z"/>
      </svg>
    ),
  },
];

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">

        {/* Top row */}
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              Pixel<span>craft</span>
            </a>
            <p className="footer__tagline">
              Design that moves people.<br />
              Built for brands that matter.
            </p>
          </div>

          {/* Nav columns */}
          <div className="footer__cols">
            <div className="footer__col">
              <h4 className="footer__col-title">Studio</h4>
              <ul className="footer__col-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Services</h4>
              <ul className="footer__col-links">
                <li><a href="#services">UI Design</a></li>
                <li><a href="#services">Branding</a></li>
                <li><a href="#services">Web Design</a></li>
                <li><a href="#contact">Consulting</a></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Say Hello</h4>
              <ul className="footer__col-links">
                <li><a href="mailto:hello@pixelcraft.studio">hello@pixelcraft.studio</a></li>
                <li><a href="tel:+15550001234">+1 (555) 000-1234</a></li>
                <li><span>New York, NY</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom row */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {YEAR} Pixelcraft Studio. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="footer__socials" role="list" aria-label="Social media links">
            {socials.map(({ label, icon }) => (
              <button
                key={label}
                className="footer__social-btn"
                aria-label={label}
                role="listitem"
                /* UI only — no real navigation */
                onClick={() => {}}
                type="button"
              >
                {icon}
              </button>
            ))}
          </div>

          <p className="footer__legal">
            Crafted with ♥ &amp; caffeine
          </p>
        </div>
      </div>
    </footer>
  );
}

// Navbar.jsx — Sticky nav with animated hamburger menu
import { useState, useEffect, useCallback } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',      href: '#home'      },
  { label: 'Services',  href: '#services'  },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact',   href: '#contact'   },
];

export default function Navbar() {
  const [open,      setOpen]      = useState(false);   // mobile menu
  const [scrolled,  setScrolled]  = useState(false);   // scroll state
  const [active,    setActive]    = useState('#home');  // current section

  /* ── Scroll watcher ── */
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 32);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /* ── Close menu on outside click ── */
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (!e.target.closest('.navbar')) setOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [open]);

  /* ── Prevent body scroll when menu open ── */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const handleNavClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
      <div className="navbar__inner container">

        {/* Logo */}
        <a href="#home" className="navbar__logo" aria-label="Pixelcraft home">
          Pixel<span>craft</span>
        </a>

        {/* Desktop links */}
        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={`navbar__link${active === href ? ' navbar__link--active' : ''}`}
              onClick={() => handleNavClick(href)}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a href="#contact" className="navbar__cta">
          Let's Talk
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__burger${open ? ' navbar__burger--open' : ''}`}
          onClick={() => setOpen(p => !p)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar__drawer${open ? ' navbar__drawer--open' : ''}`} aria-hidden={!open}>
        <nav className="navbar__drawer-links">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              className="navbar__drawer-link"
              style={{ animationDelay: open ? `${i * 0.07}s` : '0s' }}
              onClick={() => handleNavClick(href)}
            >
              <span className="drawer-link__num">0{i + 1}</span>
              {label}
            </a>
          ))}
          <a href="#contact" className="navbar__drawer-cta" onClick={() => setOpen(false)}>
            Let's Talk
          </a>
        </nav>
      </div>
    </header>
  );
}

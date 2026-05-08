// App.jsx — Design Portfolio Landing Page
import { useEffect } from 'react';
import './index.css';

import Navbar    from './Components/Navbar/Navbar';
import Hero      from './Components/Hero/Hero';
import Services  from './Components/Services/Services';
import Portfolio from './Components/Portfolio/Portfolio';
import Contact   from './Components/Contact/Contact';
import Footer    from './Components/Footer/Footer';

export default function App() {

  /* ── Scroll-reveal: watch all .reveal elements ── */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io  = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);   // fire only once
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

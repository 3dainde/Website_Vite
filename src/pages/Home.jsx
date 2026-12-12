import React, { useContext, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../App';
import { GAMES, LABS } from '../data/siteData';
import { ArrowIcon, PlayCircleIcon } from '../components/Icons';
import HeroCube from '../components/HeroCube';

const PROJECTS = [...LABS, ...GAMES];

export default function Home() {
  const { t, lang } = useContext(LanguageContext);
  const h = t.home;
  const heroRef = useRef(null);

  // Parallaxe : --hero-p passe de 0 à 1 pendant que le hero sort de l'écran.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const p = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      hero.style.setProperty('--hero-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section className="home-hero" ref={heroRef}>
        <div className="ai-container home-hero-inner">
          <div className="home-hero-copy">
            <p className="ai-kicker">{h.kicker}</p>
            <h1 className="home-title">
              AUTH<span className="ai-glow">INTERACTIVE</span>
            </h1>
            <p className="home-tagline">
              {h.tagline1}
              <br />
              {h.tagline2}
            </p>
            <p className="ai-lead">{h.intro}</p>
            <div className="ai-actions">
              <Link to="/jeux" className="ai-btn ai-btn--primary">
                {h.ctaGames}
                <ArrowIcon />
              </Link>
              <Link to="/boutique" className="ai-btn">
                {h.ctaShop}
                <PlayCircleIcon />
              </Link>
            </div>
          </div>
          <div className="home-hero-visual">
            <div className="home-hero-visual-float">
              <HeroCube label={h.heroAlt} />
            </div>
          </div>
          <ul className="home-hero-side" aria-label={`${h.side1}, ${h.side2}, ${h.side3}`}>
            <li>{h.side1}</li>
            <li>{h.side2}</li>
            <li>{h.side3}</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="home-projects" className="ai-container home-section">
        <div className="ai-section-head">
          <h2 id="home-projects" className="ai-section-title">{h.projects}</h2>
          <Link to="/jeux" className="ai-link-arrow">
            {h.allProjects} <ArrowIcon size={16} />
          </Link>
        </div>
        <div className="ai-grid home-grid home-grid--projects">
          {PROJECTS.map((p) => (
            <Link key={p.id} to="/jeux" className="ai-card project-card">
              <div className="ai-media" style={{ backgroundImage: `url(${p.image})` }} role="img" aria-label={p.name} />
              <div className="project-card-body">
                <div style={{ minWidth: 0 }}>
                  <div className="ai-label" style={{ fontSize: 15 }}>{p.name}</div>
                  <div className="ai-meta" style={{ fontSize: 11 }}>{lang === 'en' && p.tagsEn ? p.tagsEn : p.tags}</div>
                </div>
                <span style={{ color: 'var(--accent)', flex: 'none' }}>
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="home-shop" className="ai-container home-section">
        <div className="ai-section-head">
          <h2 id="home-shop" className="ai-section-title">{h.shopTitle}</h2>
        </div>
        <div className="ai-grid home-grid home-grid--shop">
          <Link
            to="/boutique/templates"
            className="ai-card shop-door"
            style={{ backgroundImage: 'linear-gradient(90deg, #060B12 0%, #060B12 40%, rgba(6,11,18,0.68) 72%, rgba(6,11,18,0.28) 100%), url(/images/products/refviews-switcher-closeup.webp)' }}
          >
            <span className="ai-meta">{h.blenderKicker}</span>
            <span className="shop-door-title">{h.blenderTitle}</span>
            <span style={{ maxWidth: 340, color: 'var(--text-secondary)', fontSize: 15 }}>{h.blenderDesc}</span>
            <span className="ai-link-arrow" style={{ paddingBottom: 0 }}>
              {h.blenderCta} <ArrowIcon size={16} />
            </span>
          </Link>
          <Link
            to="/boutique/templates"
            className="ai-card shop-door"
            style={{ backgroundImage: 'linear-gradient(90deg, #060B12 0%, #060B12 40%, rgba(6,11,18,0.62) 72%, rgba(6,11,18,0.22) 100%), url(/images/site/ue5-systems.webp)' }}
          >
            <span className="ai-meta">{h.tplKicker}</span>
            <span className="shop-door-title">{h.tplTitle}</span>
            <span style={{ maxWidth: 340, color: 'var(--text-secondary)', fontSize: 15 }}>{h.tplDesc}</span>
            <span className="ai-link-arrow" style={{ paddingBottom: 0 }}>
              {h.tplCta} <ArrowIcon size={16} />
            </span>
          </Link>
          <Link
            to="/boutique/musiques"
            className="ai-card shop-door"
            style={{ backgroundImage: 'linear-gradient(90deg, #060B12 0%, #060B12 40%, rgba(6,11,18,0.58) 72%, rgba(6,11,18,0.22) 100%), url(/images/site/cristal-cubes.webp)' }}
          >
            <span className="ai-meta">{h.musicKicker}</span>
            <span className="shop-door-title">{h.musicTitle}</span>
            <span style={{ maxWidth: 340, color: 'var(--text-secondary)', fontSize: 15 }}>{h.musicDesc}</span>
            <span className="ai-link-arrow" style={{ paddingBottom: 0 }}>
              {h.musicCta} <ArrowIcon size={16} />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

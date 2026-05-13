'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function HeroSection() {
  const { lang, content } = useApp();
  const [heroImgLoaded, setHeroImgLoaded] = useState(false);
  const heroImgSrcRef = useRef<string | null>(null);

  useEffect(() => {
    const newSrc = content.hero?.backgroundImage;
    if (newSrc && newSrc !== heroImgSrcRef.current) {
      setHeroImgLoaded(false);
      heroImgSrcRef.current = newSrc;
    }
  }, [content.hero?.backgroundImage]);

  return (
    <section className="hero-section" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 24px 0' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {!heroImgLoaded && <div className="hero-skeleton"></div>}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #060d1f, rgba(6,13,31,0.6), #060d1f)', zIndex: 2 }}></div>
        {content.hero?.backgroundImage && (
          <img
            key={content.hero.backgroundImage}
            src={content.hero.backgroundImage}
            alt="Hero"
            onLoad={() => { heroImgSrcRef.current = content.hero.backgroundImage; setHeroImgLoaded(true); }}
            onError={() => setHeroImgLoaded(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', position: 'absolute', inset: 0, zIndex: 1, opacity: heroImgLoaded ? 1 : 0 }}
            className={heroImgLoaded ? 'hero-img-reveal' : ''}
          />
        )}
      </div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '900px' }}>
        <div className="scroll-reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#60a5fa', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '32px' }}>
          <div style={{ width: '48px', height: '1px', background: '#3b82f6' }}></div>
          {content.hero?.tag?.[lang]}
        </div>
        <h1 className="font-barlow-condensed scroll-reveal delay-1" style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.85, letterSpacing: '-0.02em', marginBottom: '40px' }}>
          {content.hero?.title1?.[lang]}<br />
          <span style={{ color: '#3b82f6' }}>{content.hero?.title2?.[lang]}</span>
        </h1>
        <p className="scroll-reveal delay-2" style={{ color: '#94a3b8', fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontWeight: 300, maxWidth: '560px', lineHeight: 1.7, marginBottom: '48px', borderLeft: '4px solid rgba(59,130,246,0.4)', paddingLeft: '32px' }}>
          {content.hero?.subtitle?.[lang]}
        </p>
        <div className="scroll-reveal delay-3" style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
          <a href="#projects" style={{ background: '#3b82f6', padding: '20px 40px', borderRadius: '2px', fontSize: '12px', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'white', transition: 'background 0.3s', boxShadow: '0 25px 50px rgba(59,130,246,0.3)' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#60a5fa')}
            onMouseLeave={e => (e.currentTarget.style.background = '#3b82f6')}>
            {lang === 'ka' ? 'პროექტები' : 'OUR PROJECTS'} <ArrowRight size={18} />
          </a>
          <a href="#contact" style={{ border: '1px solid rgba(255,255,255,0.2)', padding: '20px 40px', borderRadius: '2px', fontSize: '12px', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', color: 'white', transition: 'border-color 0.3s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#3b82f6')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}>
            {lang === 'ka' ? 'კონტაქტი' : 'CONTACT US'}
          </a>
        </div>
      </div>

      <div style={{ display: 'none', position: 'absolute', right: '64px', bottom: '96px', flexDirection: 'column', gap: '48px', textAlign: 'right' }} className="hero-stats">
        {[content.hero?.stat1, content.hero?.stat2, content.hero?.stat3].map((stat, i) => (
          <div key={i}>
            <div className="font-barlow-condensed" style={{ fontSize: '3.5rem', fontWeight: 900, color: '#3b82f6', lineHeight: 1 }}>{stat?.num}</div>
            <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#64748b', textTransform: 'uppercase', marginTop: '8px' }}>{stat?.label?.[lang]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

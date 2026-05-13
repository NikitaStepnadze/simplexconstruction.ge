'use client';

import { useApp } from '@/context/AppContext';

export default function AboutSection() {
  const { lang, content } = useApp();
  return (
    <section id="about" className="section-pad" style={{ padding: '128px 24px', background: '#0d1b3e' }}>
      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', maxWidth: '1400px', margin: '0 auto' }}>
        <div>
          <div className="scroll-reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#60a5fa', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '24px' }}>
            <div style={{ width: '32px', height: '1px', background: '#3b82f6' }}></div>
            {lang === 'ka' ? 'ჩვენს შესახებ' : 'ABOUT US'}
          </div>
          <h2 className="font-barlow-condensed scroll-reveal delay-1" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '40px', lineHeight: 1 }}>
            {content.about?.title?.[lang]}
          </h2>
          <div className="scroll-reveal delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '24px', color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.7, fontWeight: 300 }}>
            <p>{content.about?.p1?.[lang]}</p>
            <p>{content.about?.p2?.[lang]}</p>
          </div>
          <div className="features-grid scroll-reveal delay-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '64px' }}>
            {content.about?.features?.map((f, i) => (
              <div key={i} style={{ borderLeft: '2px solid #3b82f6', paddingLeft: '16px', paddingTop: '4px', paddingBottom: '4px' }}>
                <h4 className="font-barlow-condensed" style={{ fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '4px' }}>{f?.h?.[lang]}</h4>
                <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.6 }}>{f?.p?.[lang]}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="scroll-reveal slide-right" style={{ position: 'relative' }}>
          <img className="about-img" src={content.about?.image} style={{ width: '100%', height: '550px', objectFit: 'cover', objectPosition: 'center', borderRadius: '2px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }} alt="About" />
          <div style={{ position: 'absolute', top: '-24px', right: '-24px', background: '#3b82f6', color: 'white', padding: '32px', borderRadius: '2px', boxShadow: '0 25px 50px rgba(59,130,246,0.3)' }}>
            <div className="font-barlow-condensed" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>2023</div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.2em', marginTop: '4px', opacity: 0.8 }}>{lang === 'ka' ? 'დაარსდა' : 'ESTD'}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

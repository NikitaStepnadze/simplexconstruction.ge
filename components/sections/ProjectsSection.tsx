'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ProjectsSection() {
  const { lang, projects } = useApp();
  return (
    <section id="projects" className="section-pad" style={{ padding: '128px 24px', background: '#0d1b3e' }}>
      <div className="scroll-reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '80px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#60a5fa', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '1px', background: '#3b82f6' }}></div>
            {lang === 'ka' ? 'პორტფოლიო' : 'PORTFOLIO'}
          </div>
          <h2 className="font-barlow-condensed" style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9, whiteSpace: 'pre-line' }}>
            {lang === 'ka' ? 'დასრულებული\nპროექტები' : 'COMPLETED\nPROJECTS'}
          </h2>
        </div>
      </div>
      <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {projects.map((p, idx) => (
          <Link
            key={idx}
            href={`/projects/${p.id}`}
            className={`scroll-reveal scale-up delay-${Math.min(idx + 1, 6)}`}
            style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', borderRadius: '2px', gridColumn: idx === 0 ? 'span 2' : 'span 1', gridRow: idx === 0 ? 'span 2' : 'span 1', textDecoration: 'none', color: 'inherit', display: 'block' }}
          >
            <img
              src={p.mainImage}
              style={{ width: '100%', height: idx === 0 ? '100%' : '250px', minHeight: idx === 0 ? '500px' : '250px', objectFit: 'cover', objectPosition: 'center', transition: 'transform 1s', filter: 'brightness(0.5)' }}
              alt="Project"
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
            <div style={{ position: 'absolute', inset: 0, padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#60a5fa', textTransform: 'uppercase', fontWeight: 900, marginBottom: '8px' }}>{p.category?.[lang]}</span>
              <h3 className="font-barlow-condensed" style={{ fontSize: '1.25rem', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1 }}>{p.name?.[lang]}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '12px', marginTop: '12px' }}>
                <MapPin size={12} /> {p.location?.[lang]}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

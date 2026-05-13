'use client';

import * as Icons from 'lucide-react';
import { useApp } from '@/context/AppContext';

function DynamicIcon({ name, size = 32 }: { name: string; size?: number }) {
  const pascal = name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('') as keyof typeof Icons;
  const Icon = (Icons[pascal] || Icons.Building2) as React.ComponentType<{ size?: number }>;
  return <Icon size={size} />;
}

export default function WhyUsSection() {
  const { lang, content } = useApp();
  return (
    <section className="why-grid section-pad" style={{ padding: '128px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="why-images-grid scroll-reveal slide-left" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <img src={content.whyUs?.images?.[0]} style={{ gridColumn: 'span 2', width: '100%', height: '280px', objectFit: 'cover', objectPosition: 'center', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.05)' }} alt="Simplex" />
        <img src={content.whyUs?.images?.[1]} style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: 'center', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.05)' }} alt="Simplex" />
        <img src={content.whyUs?.images?.[2]} style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: 'center', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.05)' }} alt="Simplex" />
      </div>
      <div>
        <div className="scroll-reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#60a5fa', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#3b82f6' }}></div>
          {lang === 'ka' ? 'რატომ ჩვენ?' : 'WHY US?'}
        </div>
        <h2 className="font-barlow-condensed scroll-reveal delay-1" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '48px', lineHeight: 0.9, whiteSpace: 'pre-line' }}>
          {lang === 'ka' ? 'ნდობის\nმიზეზები' : 'REASONS TO\nTRUST US'}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {content.whyUs?.points?.map((point, i) => (
            <div key={i} className={`scroll-reveal delay-${i + 2}`} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ width: '64px', height: '64px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', flexShrink: 0 }}>
                <DynamicIcon name={point.icon} size={32} />
              </div>
              <div>
                <h4 className="font-barlow-condensed" style={{ fontSize: '1.25rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '8px' }}>{point.h?.[lang]}</h4>
                <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.7, maxWidth: '400px', fontWeight: 300 }}>{point.p?.[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import * as Icons from 'lucide-react';
import { useApp } from '@/context/AppContext';

function DynamicIcon({ name, size = 48 }: { name: string; size?: number }) {
  const pascal = name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('') as keyof typeof Icons;
  const Icon = (Icons[pascal] || Icons.Building2) as React.ComponentType<{ size?: number }>;
  return <Icon size={size} />;
}

export default function ServicesSection() {
  const { lang, services } = useApp();
  return (
    <section id="services" className="section-pad" style={{ padding: '128px 24px' }}>
      <div className="scroll-reveal" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#60a5fa', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#3b82f6' }}></div>
          {lang === 'ka' ? 'სერვისები' : 'SERVICES'}
        </div>
        <h2 className="font-barlow-condensed" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9, whiteSpace: 'pre-line' }}>
          {lang === 'ka' ? 'ჩვენი\nსერვისები' : 'OUR\nSERVICES'}
        </h2>
      </div>
      <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)' }}>
        {services.map((s, idx) => (
          <div
            key={idx}
            className={`scroll-reveal delay-${Math.min(idx + 1, 6)}`}
            style={{ padding: '48px', background: '#060d1f', transition: 'background 0.5s', cursor: 'pointer' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#2563eb')}
            onMouseLeave={e => (e.currentTarget.style.background = '#060d1f')}
          >
            <div style={{ fontSize: '10px', fontWeight: 900, color: '#3b82f6', marginBottom: '24px' }}>0{idx + 1}</div>
            <div style={{ color: '#3b82f6', marginBottom: '32px' }}>
              <DynamicIcon name={s.icon || 'building-2'} size={48} />
            </div>
            <h3 className="font-barlow-condensed" style={{ fontSize: '1.5rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '24px' }}>{s.name?.[lang]}</h3>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7 }}>{s.desc?.[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

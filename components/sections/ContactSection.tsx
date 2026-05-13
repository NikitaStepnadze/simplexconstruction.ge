'use client';

import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ContactSection() {
  const { lang, content } = useApp();
  return (
    <section id="contact" className="contact-grid section-pad" style={{ padding: '128px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '96px', background: '#0d1b3e', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="scroll-reveal slide-left">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#60a5fa', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#3b82f6' }}></div>
          {lang === 'ka' ? 'კონტაქტი' : 'CONTACT'}
        </div>
        <h2 className="font-barlow-condensed" style={{ fontSize: 'clamp(3.5rem, 7vw, 5rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1, marginBottom: '40px', whiteSpace: 'pre-line' }}>
          {content.contact?.title?.[lang] || (lang === 'ka' ? 'დაგვი-\nკავშირდით' : 'GET IN\nTOUCH')}
        </h2>
        <p style={{ color: '#94a3b8', marginBottom: '64px', maxWidth: '380px' }}>{content.contact?.subtitle?.[lang] || ''}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {[
            { Icon: Phone, label: 'Phone', value: content.contact?.phone },
            { Icon: Mail, label: 'Email', value: content.contact?.email },
            { Icon: MapPin, label: 'Address', value: content.contact?.address?.[lang] },
          ].map(({ Icon, label, value }) => (
            <div key={label} style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', flexShrink: 0 }}>
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#64748b', fontWeight: 700, letterSpacing: '0.2em', marginBottom: '4px' }}>{label}</div>
                <div style={{ fontSize: '1.125rem', fontWeight: 500, letterSpacing: '-0.02em', wordBreak: 'break-all' }}>{value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-reveal slide-right" style={{ background: '#060d1f', padding: '48px', border: '1px solid rgba(59,130,246,0.1)', borderRadius: '2px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '32px' }} onSubmit={e => { e.preventDefault(); alert('შეტყობინება გაიგზავნა!'); }}>
          <div className="contact-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.2em' }}>სახელი</label>
              <input style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '16px', outline: 'none', color: 'white', fontSize: '14px' }} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.2em' }}>ტელეფონი</label>
              <input style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '16px', outline: 'none', color: 'white', fontSize: '14px' }} required />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.2em' }}>შეტყობინება</label>
            <textarea rows={5} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '16px', outline: 'none', color: 'white', resize: 'none', fontSize: '14px' }} required></textarea>
          </div>
          <button type="submit" style={{ width: '100%', background: '#3b82f6', padding: '20px', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'background 0.3s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#60a5fa')}
            onMouseLeave={e => (e.currentTarget.style.background = '#3b82f6')}>
            გაგზავნა <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

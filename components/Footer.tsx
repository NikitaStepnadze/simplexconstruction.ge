'use client';

import Link from 'next/link';
import { Settings } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { content, isAdminAuthenticated } = useApp();

  return (
    <footer style={{ padding: '80px 24px', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#060d1f' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '40px' }}>
        <div>
          <div className="font-barlow-condensed" style={{ fontSize: '1.875rem', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            SI<span style={{ color: '#3b82f6' }}>M</span>PLEX
          </div>
          <p style={{ fontSize: '10px', letterSpacing: '0.4em', color: '#475569', textTransform: 'uppercase' }}>
            Constructing Simplicity since 2023
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '10px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            {content.contact?.phone} · {content.contact?.email}
          </div>
          <Link
            href="/admin"
            style={{ marginTop: '24px', fontSize: '10px', fontWeight: 900, letterSpacing: '0.5em', color: '#3b82f6', textTransform: 'uppercase', background: 'transparent', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px', transition: 'color 0.3s', textDecoration: 'none' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'white')}
            onMouseLeave={e => (e.currentTarget.style.color = '#3b82f6')}
          >
            <Settings size={14} /> {isAdminAuthenticated ? 'ADMIN DASHBOARD' : 'ADMIN LOGIN'}
          </Link>
        </div>
      </div>
    </footer>
  );
}

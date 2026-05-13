'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
  const { lang, setLang, isAdminAuthenticated, setIsAdminAuthenticated } = useApp();
  const pathname = usePathname();

  const navItems = [
    { label: { ka: 'ჩვენს შესახებ', en: 'About', ru: 'О нас' }, href: '/#about' },
    { label: { ka: 'სერვისები', en: 'Services', ru: 'Услуги' }, href: '/#services' },
    { label: { ka: 'პროექტები', en: 'Projects', ru: 'Проекты' }, href: '/#projects' },
    { label: { ka: 'კონტაქტი', en: 'Contact', ru: 'Контакт' }, href: '/#contact' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '72px', background: 'rgba(6,13,31,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(59,130,246,0.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px'
    }}>
      <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="font-barlow-condensed" style={{ fontSize: '24px', fontWeight: 900, letterSpacing: '0.2em', lineHeight: 1 }}>
          SI<span style={{ color: '#3b82f6' }}>M</span>PLEX
        </div>
        <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#64748b', textTransform: 'uppercase' }}>
          The Simplicity in Construction
        </div>
      </Link>

      <ul style={{ display: 'none', gap: '40px', listStyle: 'none' }} className="nav-links">
        {navItems.map(item => (
          <li key={item.href}>
            <Link
              href={item.href}
              style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', color: '#94a3b8', textDecoration: 'none', textTransform: 'uppercase', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#3b82f6')}
              onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
            >
              {item.label[lang]}
            </Link>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {(['ka', 'en', 'ru'] as const).map(l => (
          <button key={l} onClick={() => setLang(l)} style={{
            padding: '4px 8px', fontSize: '10px', fontWeight: 700,
            border: lang === l ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.1)',
            borderRadius: '2px', background: lang === l ? '#3b82f6' : 'transparent',
            color: lang === l ? 'white' : '#64748b', cursor: 'pointer', transition: 'all 0.3s'
          }}>
            {l.toUpperCase()}
          </button>
        ))}
        {isAdminAuthenticated && (
          <button
            onClick={() => setIsAdminAuthenticated(false)}
            style={{ marginLeft: '16px', padding: '8px', color: '#ef4444', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '50%' }}
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </nav>
  );
}

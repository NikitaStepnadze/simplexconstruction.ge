'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AdminLogin() {
  const { setIsAdminAuthenticated } = useApp();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAdminAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '400px', background: '#0d1b3e', padding: '40px', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '2px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '40px' }}>
          <div style={{ width: '64px', height: '64px', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#3b82f6', marginBottom: '16px' }}>
            <Lock size={32} />
          </div>
          <h2 className="font-barlow-condensed" style={{ fontSize: '1.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Admin Login</h2>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', background: '#060d1f', border: `1px solid ${error ? '#ef4444' : 'rgba(255,255,255,0.1)'}`, padding: '16px', outline: 'none', textAlign: 'center', color: 'white', fontSize: '14px' }}
            placeholder="პაროლი"
            required
          />
          <button type="submit" style={{ width: '100%', background: '#3b82f6', padding: '16px', fontWeight: 900, textTransform: 'uppercase', fontSize: '12px', border: 'none', color: 'white', cursor: 'pointer' }}>
            SIGN IN
          </button>
          <button type="button" onClick={() => router.push('/')} style={{ width: '100%', color: '#64748b', fontSize: '10px', textTransform: 'uppercase', background: 'transparent', border: 'none', cursor: 'pointer', paddingTop: '8px' }}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

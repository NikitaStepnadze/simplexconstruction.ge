'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { lang, projects, loading } = useApp();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#060d1f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid #3b82f6', borderTopColor: 'transparent', borderRadius: '50%' }}></div>
      </div>
    );
  }

  const project = projects.find(p => p.id === id);
  if (!project) {
    return (
      <div style={{ minHeight: '100vh', background: '#060d1f', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
        Project not found.
      </div>
    );
  }

  return (
    <div style={{ background: '#060d1f', color: '#f8faff', minHeight: '100vh' }}>
      <Navbar />
      <div className="animate-slide-right" style={{ paddingTop: '72px', minHeight: '100vh' }}>
        <div style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
          <button
            onClick={() => router.back()}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b', background: 'transparent', border: 'none', cursor: 'pointer', textTransform: 'uppercase', fontSize: '12px', fontWeight: 900, letterSpacing: '0.2em', marginBottom: '64px', transition: 'color 0.3s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#3b82f6')}
            onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
          >
            <ChevronLeft size={20} /> {lang === 'ka' ? 'უკან' : 'BACK'}
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px' }}>
            <div>
              <span style={{ color: '#3b82f6', fontSize: '10px', letterSpacing: '0.4em', fontWeight: 900, textTransform: 'uppercase', marginBottom: '24px', display: 'block' }}>
                {project.category?.[lang]}
              </span>
              <h1 className="font-barlow-condensed" style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.1, marginBottom: '40px' }}>
                {project.name?.[lang]}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', marginBottom: '64px', fontSize: '1.125rem', borderLeft: '4px solid #3b82f6', paddingLeft: '32px', paddingTop: '12px', paddingBottom: '12px' }}>
                <MapPin size={24} /> {project.location?.[lang]}
              </div>
              <div>
                <h4 className="font-barlow-condensed" style={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>
                  პროექტის აღწერა
                </h4>
                <p style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.7, whiteSpace: 'pre-wrap', fontWeight: 300 }}>
                  {project.details?.[lang]}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <img
                src={project.mainImage}
                style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', objectPosition: 'center', borderRadius: '2px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}
                alt="Main"
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {project.gallery?.map((img, i) => (
                  <img key={i} src={img} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', objectPosition: 'center', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }} alt="Gallery" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

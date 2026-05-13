'use client';

import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UploadOverlay from '@/components/UploadOverlay';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import ContactSection from '@/components/sections/ContactSection';

function Divider() {
  return <div style={{ width: '100%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(59,130,246,0.3), transparent)' }}></div>;
}

export default function HomePage() {
  const { loading } = useApp();
  useScrollReveal();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#060d1f', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
        <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid #3b82f6', borderTopColor: 'transparent', borderRadius: '50%' }}></div>
        <div style={{ color: '#3b82f6', fontWeight: 'bold', letterSpacing: '0.2em', fontSize: '12px', textTransform: 'uppercase' }}>Simplex Construction</div>
      </div>
    );
  }

  return (
    <div style={{ background: '#060d1f', color: '#f8faff', minHeight: '100vh', overflowX: 'hidden' }}>
      <UploadOverlay />
      <Navbar />
      <main className="animate-fade-in">
        <HeroSection />
        <Divider />
        <AboutSection />
        <Divider />
        <ServicesSection />
        <Divider />
        <ProjectsSection />
        <Divider />
        <WhyUsSection />
        <Divider />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

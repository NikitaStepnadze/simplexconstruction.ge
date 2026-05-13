'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import UploadOverlay from '@/components/UploadOverlay';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const { isAdminAuthenticated } = useApp();

  return (
    <div style={{ background: '#060d1f', color: '#f8faff', minHeight: '100vh' }}>
      <UploadOverlay />
      <Navbar />
      <div className="animate-fade-in" style={{ paddingTop: '72px', padding: '72px 24px 24px' }}>
        {!isAdminAuthenticated ? <AdminLogin /> : <AdminDashboard />}
      </div>
    </div>
  );
}

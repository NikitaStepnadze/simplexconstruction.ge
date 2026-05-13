'use client';

import { useApp } from '@/context/AppContext';

export default function UploadOverlay() {
  const { uploading, uploadProgress } = useApp();
  if (!uploading) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999, background: 'rgba(6,13,31,0.95)', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div className="animate-spin" style={{ width: '20px', height: '20px', border: '3px solid #3b82f6', borderTopColor: 'transparent', borderRadius: '50%', flexShrink: 0 }}></div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px' }}>იტვირთება... {Math.round(uploadProgress)}%</div>
        <div className="upload-progress">
          <div className="upload-progress-bar" style={{ width: `${uploadProgress}%` }}></div>
        </div>
      </div>
    </div>
  );
}

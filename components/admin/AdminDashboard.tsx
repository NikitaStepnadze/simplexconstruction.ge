'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, Info, Briefcase, Image as ImageIcon, ShieldCheck, MessageSquare, X, LogOut, Save, Plus, Trash2, Upload, Edit3, ChevronLeft } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ICON_OPTIONS, SiteContent } from '@/lib/defaultContent';

function DynamicIcon({ name, size = 16 }: { name: string; size?: number }) {
  const pascal = name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('') as keyof typeof Icons;
  const Icon = (Icons[pascal] || Icons.Building2) as React.ComponentType<{ size?: number }>;
  return <Icon size={size} />;
}

const inputStyle: React.CSSProperties = { width: '100%', background: '#060d1f', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', color: 'white', outline: 'none', fontSize: '14px' };
const labelStyle: React.CSSProperties = { fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: '#3b82f6', letterSpacing: '0.2em' };

export default function AdminDashboard() {
  const router = useRouter();
  const {
    content, setContent, services, projects,
    setIsAdminAuthenticated, saveGeneralContent,
    updateProject, addProject, deleteProject,
    updateService, addService, deleteService,
    handleFileUploadToStorage
  } = useApp();

  const [adminTab, setAdminTab] = useState('hero');
  const [editingProjId, setEditingProjId] = useState<string | null>(null);

  const tabs = [
    { id: 'hero', icon: 'layout', label: 'Hero / Stats' },
    { id: 'about', icon: 'info', label: 'About' },
    { id: 'services', icon: 'briefcase', label: 'Services' },
    { id: 'projects', icon: 'image', label: 'Projects' },
    { id: 'why', icon: 'shield-check', label: 'Why Us' },
    { id: 'contact', icon: 'message-square', label: 'Contact' },
  ];

  return (
    <div style={{ paddingTop: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '64px', flexWrap: 'wrap', gap: '24px' }}>
        <h1 className="font-barlow-condensed" style={{ fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#3b82f6' }}>CMS DASHBOARD</h1>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button onClick={() => { setIsAdminAuthenticated(false); router.push('/'); }} style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '12px 24px', borderRadius: '2px', fontWeight: 900, fontSize: '10px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>
            Logout
          </button>
          <button onClick={() => router.push('/')} style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ width: '240px', display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => { setAdminTab(tab.id); setEditingProjId(null); }}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 24px', borderRadius: '2px', fontWeight: 700, textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.2em', border: 'none', cursor: 'pointer', transition: 'all 0.3s', background: adminTab === tab.id ? '#3b82f6' : 'rgba(255,255,255,0.05)', color: adminTab === tab.id ? 'white' : '#64748b' }}>
              <DynamicIcon name={tab.icon} size={18} /> {tab.label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, background: '#0d1b3e', padding: '40px', borderRadius: '2px', border: '1px solid rgba(59,130,246,0.1)', boxShadow: '0 25px 50px rgba(0,0,0,0.3)', minHeight: '600px' }}>

          {/* ── Hero Tab ── */}
          {adminTab === 'hero' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <label style={labelStyle}>HERO BACKGROUND IMAGE / VIDEO</label>
                {content.hero?.backgroundImage ? (
                  <div style={{ position: 'relative' }}>
                    <img src={content.hero.backgroundImage} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.1)' }} alt="Hero BG" />
                    <button onClick={() => setContent({ ...content, hero: { ...content.hero, backgroundImage: '' } })} style={{ position: 'absolute', top: '8px', right: '8px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ) : (
                  <div style={{ width: '100%', height: '200px', background: 'rgba(0,0,0,0.3)', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '14px' }}>ფოტო/ვიდეო არ არის ატვირთული</div>
                )}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <input type="file" accept="image/*,video/*" onChange={e => handleFileUploadToStorage(e, url => setContent({ ...content, hero: { ...content.hero, backgroundImage: url } }))} id="hero-bg-up" style={{ display: 'none' }} />
                  <label htmlFor="hero-bg-up" style={{ flex: 1, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', padding: '16px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#3b82f6', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', borderRadius: '2px' }}>
                    <Upload size={16} /> ატვირთვა / შეცვლა
                  </label>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
                {(['ka', 'en', 'ru'] as const).map(l => (
                  <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '2px' }}>
                    <label style={labelStyle}>{l.toUpperCase()} TITLE</label>
                    <input value={content.hero?.title1?.[l] || ''} onChange={e => setContent({ ...content, hero: { ...content.hero, title1: { ...content.hero.title1, [l]: e.target.value } } })} style={inputStyle} />
                    <input value={content.hero?.title2?.[l] || ''} onChange={e => setContent({ ...content, hero: { ...content.hero, title2: { ...content.hero.title2, [l]: e.target.value } } })} style={inputStyle} />
                    <textarea value={content.hero?.subtitle?.[l] || ''} onChange={e => setContent({ ...content, hero: { ...content.hero, subtitle: { ...content.hero.subtitle, [l]: e.target.value } } })} rows={3} style={{ ...inputStyle, resize: 'none' }} />
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <label style={labelStyle}>HERO სტატისტიკა</label>
                {(['stat1', 'stat2', 'stat3'] as const).map((key, idx) => (
                  <div key={key} style={{ padding: '20px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '2px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', fontWeight: 900, color: '#3b82f6', textTransform: 'uppercase' }}>სტატ {idx + 1}</span>
                      <button onClick={() => setContent({ ...content, hero: { ...content.hero, [key]: { num: '', label: { ka: '', en: '', ru: '' } } } })} style={{ fontSize: '10px', color: '#ef4444', background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', padding: '4px 10px', cursor: 'pointer', borderRadius: '2px', fontWeight: 700 }}>
                        წაშლა / გასუფთავება
                      </button>
                    </div>
                    <input value={content.hero?.[key]?.num || ''} onChange={e => setContent({ ...content, hero: { ...content.hero, [key]: { ...content.hero[key], num: e.target.value } } })} style={{ ...inputStyle, fontWeight: 700 }} placeholder="მაგ: 12 ან 100% ან 5+" />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                      {(['ka', 'en', 'ru'] as const).map(l => (
                        <div key={l}>
                          <label style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', marginBottom: '4px', display: 'block' }}>{l.toUpperCase()}</label>
                          <input value={content.hero?.[key]?.label?.[l] || ''} onChange={e => setContent({ ...content, hero: { ...content.hero, [key]: { ...content.hero[key], label: { ...(content.hero[key]?.label || {}), [l]: e.target.value } } } })} style={{ ...inputStyle, fontSize: '12px', padding: '10px' }} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={saveGeneralContent} style={{ background: '#3b82f6', padding: '20px 40px', fontWeight: 900, textTransform: 'uppercase', fontSize: '12px', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}>
                <Save size={16} /> Save Hero
              </button>
            </div>
          )}

          {/* ── About Tab ── */}
          {adminTab === 'about' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  {(['ka', 'en', 'ru'] as const).map(l => (
                    <div key={l} style={{ padding: '24px', background: 'rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <label style={labelStyle}>{l.toUpperCase()} ABOUT TEXT</label>
                      <input value={content.about?.title?.[l] || ''} onChange={e => setContent({ ...content, about: { ...content.about, title: { ...content.about.title, [l]: e.target.value } } })} style={inputStyle} placeholder="Title" />
                      <textarea value={content.about?.p1?.[l] || ''} onChange={e => setContent({ ...content, about: { ...content.about, p1: { ...content.about.p1, [l]: e.target.value } } })} rows={4} style={{ ...inputStyle, resize: 'none' }} placeholder="Paragraph 1" />
                      <textarea value={content.about?.p2?.[l] || ''} onChange={e => setContent({ ...content, about: { ...content.about, p2: { ...content.about.p2, [l]: e.target.value } } })} rows={4} style={{ ...inputStyle, resize: 'none' }} placeholder="Paragraph 2" />
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <label style={labelStyle}>About Image</label>
                    <img src={content.about?.image} style={{ width: '100%', height: '192px', objectFit: 'cover', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.1)' }} alt="About" />
                    <input type="file" accept="image/*" onChange={e => handleFileUploadToStorage(e, url => setContent({ ...content, about: { ...content.about, image: url } }))} id="about-up" style={{ display: 'none' }} />
                    <label htmlFor="about-up" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '16px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: 'white', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase' }}>
                      <Upload size={16} /> Upload Image
                    </label>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <label style={labelStyle}>Features</label>
                    {content.about?.features?.map((f, i) => (
                      <div key={i} style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {(['ka', 'en', 'ru'] as const).map(l => (
                          <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <input value={f.h[l] || ''} onChange={e => { const newF = [...content.about.features]; newF[i] = { ...newF[i], h: { ...newF[i].h, [l]: e.target.value } }; setContent({ ...content, about: { ...content.about, features: newF } }); }} style={{ ...inputStyle, padding: '8px' }} placeholder={`Title ${l.toUpperCase()}`} />
                            <input value={f.p[l] || ''} onChange={e => { const newF = [...content.about.features]; newF[i] = { ...newF[i], p: { ...newF[i].p, [l]: e.target.value } }; setContent({ ...content, about: { ...content.about, features: newF } }); }} style={{ ...inputStyle, padding: '8px', fontSize: '12px' }} placeholder={`Desc ${l.toUpperCase()}`} />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={saveGeneralContent} style={{ background: '#3b82f6', padding: '20px 40px', fontWeight: 900, textTransform: 'uppercase', fontSize: '12px', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}>
                <Save size={16} /> Save About
              </button>
            </div>
          )}

          {/* ── Why Us Tab ── */}
          {adminTab === 'why' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
                {content.whyUs?.images?.map((url, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <img src={url} style={{ width: '100%', height: '128px', objectFit: 'cover', borderRadius: '2px' }} alt="W" />
                    <input type="file" accept="image/*" onChange={e => handleFileUploadToStorage(e, dlUrl => { const newImgs = [...content.whyUs.images]; newImgs[i] = dlUrl; setContent({ ...content, whyUs: { ...content.whyUs, images: newImgs } }); })} id={`why-img-${i}`} style={{ display: 'none' }} />
                    <label htmlFor={`why-img-${i}`} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '2px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', fontSize: '10px', color: 'white', fontWeight: 700 }}>
                      <Upload size={14} /> Change
                    </label>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {content.whyUs?.points?.map((p, idx) => (
                  <div key={idx} style={{ padding: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '2px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {ICON_OPTIONS.map(icon => (
                        <button key={icon} onClick={() => { const newP = [...content.whyUs.points]; newP[idx] = { ...newP[idx], icon }; setContent({ ...content, whyUs: { ...content.whyUs, points: newP } }); }} style={{ padding: '8px', border: p.icon === icon ? 'none' : '1px solid rgba(255,255,255,0.1)', borderRadius: '2px', background: p.icon === icon ? '#3b82f6' : 'transparent', cursor: 'pointer', color: 'white' }}>
                          <DynamicIcon name={icon} size={16} />
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                      {(['ka', 'en', 'ru'] as const).map(l => (
                        <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <input value={p.h[l] || ''} onChange={e => { const newP = [...content.whyUs.points]; newP[idx] = { ...newP[idx], h: { ...newP[idx].h, [l]: e.target.value } }; setContent({ ...content, whyUs: { ...content.whyUs, points: newP } }); }} style={{ ...inputStyle, fontSize: '12px' }} />
                          <textarea value={p.p[l] || ''} onChange={e => { const newP = [...content.whyUs.points]; newP[idx] = { ...newP[idx], p: { ...newP[idx].p, [l]: e.target.value } }; setContent({ ...content, whyUs: { ...content.whyUs, points: newP } }); }} rows={2} style={{ ...inputStyle, resize: 'none', fontSize: '12px' }} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={saveGeneralContent} style={{ background: '#3b82f6', padding: '20px 40px', fontWeight: 900, textTransform: 'uppercase', fontSize: '12px', border: 'none', color: 'white', cursor: 'pointer', width: 'fit-content' }}>
                <Save size={16} /> Save Why Us
              </button>
            </div>
          )}

          {/* ── Projects Tab ── */}
          {adminTab === 'projects' && !editingProjId && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <button onClick={async () => { const id = await addProject(); setEditingProjId(id); }} style={{ background: '#3b82f6', padding: '12px 24px', fontSize: '10px', fontWeight: 900, color: 'white', textTransform: 'uppercase', border: 'none', cursor: 'pointer', width: 'fit-content', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Plus size={16} /> New Project
              </button>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {projects.map(p => (
                  <div key={p.id} style={{ padding: '24px', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '24px', borderRadius: '2px' }}>
                    <img src={p.mainImage} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '2px' }} alt="P" />
                    <div style={{ flex: 1, fontWeight: 700 }}>{p.name?.ka}</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => setEditingProjId(p.id)} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white', borderRadius: '50%', border: 'none', cursor: 'pointer' }}><Edit3 size={18} /></button>
                      <button onClick={async () => { if (confirm('Delete?')) await deleteProject(p.id); }} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', color: '#ef4444', borderRadius: '50%', border: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {adminTab === 'projects' && editingProjId && (() => {
            const p = projects.find(x => x.id === editingProjId);
            if (!p) return null;
            return (
              <div className="animate-slide-bottom" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                <button onClick={() => setEditingProjId(null)} style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
                  <ChevronLeft size={20} /> Back to List
                </button>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {(['ka', 'en', 'ru'] as const).map(l => (
                      <div key={l} style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <label style={{ fontSize: '10px', color: '#3b82f6' }}>{l.toUpperCase()}</label>
                        <input value={p.name?.[l] || ''} onChange={e => updateProject(p.id, { [`name.${l}`]: e.target.value })} style={inputStyle} placeholder="Name" />
                        <input value={p.category?.[l] || ''} onChange={e => updateProject(p.id, { [`category.${l}`]: e.target.value })} style={inputStyle} placeholder="Category" />
                        <input value={p.location?.[l] || ''} onChange={e => updateProject(p.id, { [`location.${l}`]: e.target.value })} style={inputStyle} placeholder="Location" />
                        <textarea value={p.details?.[l] || ''} onChange={e => updateProject(p.id, { [`details.${l}`]: e.target.value })} rows={4} style={{ ...inputStyle, resize: 'none' }} placeholder="Details" />
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <label style={labelStyle}>Main Photo/Video</label>
                      <img src={p.mainImage} style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }} alt="M" />
                      <input type="file" accept="image/*,video/*" onChange={e => handleFileUploadToStorage(e, url => updateProject(p.id, { mainImage: url }))} id={`p-up-${p.id}`} style={{ display: 'none' }} />
                      <label htmlFor={`p-up-${p.id}`} style={{ width: '100%', background: '#3b82f6', padding: '16px', cursor: 'pointer', textAlign: 'center', fontSize: '12px', fontWeight: 700, color: 'white', textTransform: 'uppercase', display: 'block' }}>
                        Upload Photo/Video
                      </label>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <label style={labelStyle}>Gallery</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                        {p.gallery?.map((img, idx) => (
                          <div key={idx} style={{ position: 'relative' }}>
                            <img src={img} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} alt="G" />
                            <button onClick={() => { const newG = [...p.gallery]; newG.splice(idx, 1); updateProject(p.id, { gallery: newG }); }} style={{ position: 'absolute', top: 0, right: 0, background: '#ef4444', color: 'white', padding: '4px', border: 'none', cursor: 'pointer' }}>
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                        <div>
                          <input type="file" accept="image/*,video/*" onChange={e => handleFileUploadToStorage(e, url => updateProject(p.id, { gallery: [...(p.gallery || []), url] }))} id={`g-up-${p.id}`} style={{ display: 'none' }} />
                          <label htmlFor={`g-up-${p.id}`} style={{ aspectRatio: '1', background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white', fontWeight: 700, fontSize: '24px', width: '100%' }}>+</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ── Services Tab ── */}
          {adminTab === 'services' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <button onClick={addService} style={{ background: '#3b82f6', padding: '12px 24px', fontSize: '10px', fontWeight: 900, color: 'white', textTransform: 'uppercase', border: 'none', cursor: 'pointer', width: 'fit-content', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Plus size={16} /> Add Service
              </button>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {services.map(s => (
                  <div key={s.id} style={{ padding: '24px', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '24px', borderRadius: '2px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {ICON_OPTIONS.map(icon => (
                        <button key={icon} onClick={() => updateService(s.id, { icon })} style={{ padding: '6px', border: s.icon === icon ? 'none' : '1px solid rgba(255,255,255,0.1)', borderRadius: '2px', background: s.icon === icon ? '#3b82f6' : 'transparent', cursor: 'pointer', color: 'white' }}>
                          <DynamicIcon name={icon} size={14} />
                        </button>
                      ))}
                    </div>
                    <div style={{ flex: 1 }}>
                      {(['ka', 'en', 'ru'] as const).map(l => (
                        <div key={l} style={{ marginBottom: '8px' }}>
                          <input value={s.name?.[l] || ''} onChange={e => updateService(s.id, { [`name.${l}`]: e.target.value })} style={{ background: 'transparent', color: 'white', fontWeight: 700, padding: '4px 0', border: 'none', width: '100%', outline: 'none', fontSize: '14px' }} placeholder={`Name (${l})`} />
                          <textarea value={s.desc?.[l] || ''} onChange={e => updateService(s.id, { [`desc.${l}`]: e.target.value })} style={{ background: 'transparent', color: '#64748b', fontSize: '12px', padding: '4px 0', border: 'none', width: '100%', marginTop: '4px', outline: 'none', resize: 'none' }} rows={2} placeholder={`Description (${l})`} />
                        </div>
                      ))}
                    </div>
                    <button onClick={async () => { if (confirm('Delete?')) await deleteService(s.id); }} style={{ color: '#ef4444', padding: '8px', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Contact Tab ── */}
          {adminTab === 'contact' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '2px' }}>
                <label style={labelStyle}>CONTACT TITLE</label>
                {(['ka', 'en', 'ru'] as const).map(l => (
                  <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase' }}>{l.toUpperCase()}</label>
                    <input value={content.contact?.title?.[l] || ''} onChange={e => setContent({ ...content, contact: { ...content.contact, title: { ...(content.contact?.title || {}), [l]: e.target.value } } })} style={inputStyle} placeholder={`Contact title (${l.toUpperCase()})`} />
                  </div>
                ))}
                <p style={{ fontSize: '10px', color: '#64748b' }}>* გამოიყენეთ \n ახალ ხაზზე გადასასვლელად</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '2px' }}>
                <label style={labelStyle}>CONTACT SUBTITLE</label>
                {(['ka', 'en', 'ru'] as const).map(l => (
                  <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase' }}>{l.toUpperCase()}</label>
                    <textarea value={content.contact?.subtitle?.[l] || ''} onChange={e => setContent({ ...content, contact: { ...content.contact, subtitle: { ...(content.contact?.subtitle || {}), [l]: e.target.value } } })} rows={3} style={{ ...inputStyle, resize: 'none' }} />
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <label style={labelStyle}>Phone</label>
                  <input value={content.contact?.phone || ''} onChange={e => setContent({ ...content, contact: { ...content.contact, phone: e.target.value } })} style={inputStyle} />
                  <label style={labelStyle}>Email</label>
                  <input value={content.contact?.email || ''} onChange={e => setContent({ ...content, contact: { ...content.contact, email: e.target.value } })} style={inputStyle} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {(['ka', 'en', 'ru'] as const).map(l => (
                    <div key={l}>
                      <label style={{ ...labelStyle, display: 'block', marginBottom: '8px' }}>Address ({l.toUpperCase()})</label>
                      <input value={content.contact?.address?.[l] || ''} onChange={e => setContent({ ...content, contact: { ...content.contact, address: { ...content.contact.address, [l]: e.target.value } } })} style={inputStyle} />
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={saveGeneralContent} style={{ background: '#3b82f6', padding: '20px 40px', fontWeight: 900, textTransform: 'uppercase', fontSize: '12px', border: 'none', color: 'white', cursor: 'pointer', width: 'fit-content' }}>
                <Save size={16} /> Save Contact
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Settings, X, Plus, Trash2, Download, RotateCcw, Lock, Upload, Globe } from 'lucide-react';
import { usePortfolio } from './PortfolioContext';

const ALLOWED_EMAIL = 'abhayvarshit2005@gmail.com';
const PIN_STORAGE_KEY = 'portfolio_admin_pin_v1';

const TABS = [
  { id: 'profile', label: 'Profile & Resume' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
];

export default function AdminPanel() {
  const { data, updateData, resetData, isAdminOpen, setIsAdminOpen } = usePortfolio();
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('portfolio_admin_unlocked') === '1');
  const [emailInput, setEmailInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('profile');
  const [publishStatus, setPublishStatus] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    if (emailInput.trim().toLowerCase() !== ALLOWED_EMAIL) {
      setAuthError('Unauthorized email.');
      return;
    }
    try {
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput.trim(), password: pinInput }),
      });
      if (res.ok) {
        setUnlocked(true);
        sessionStorage.setItem('portfolio_admin_unlocked', '1');
        sessionStorage.setItem('portfolio_admin_email', emailInput.trim());
        sessionStorage.setItem('portfolio_admin_pass', pinInput);
        setAuthError('');
        setPinInput('');
        return;
      }
      const err = await res.json().catch(() => ({}));
      setAuthError(err.error || 'Invalid credentials.');
    } catch {
      setAuthError('Could not reach /api/save. Make sure it is deployed on Vercel.');
    }
  };

  const handlePublishLive = async () => {
    setPublishStatus('Publishing...');
    try {
      const serializable = {
        ...data,
        contacts: data.contacts.map(({ label, url }) => ({ label, url })),
      };
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: sessionStorage.getItem('portfolio_admin_email') || ALLOWED_EMAIL,
          password: sessionStorage.getItem('portfolio_admin_pass') || '',
          data: serializable,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setPublishStatus('Published! Vercel is redeploying.');
      } else {
        setPublishStatus(`Error: ${json.error || 'Failed to publish'}`);
      }
    } catch {
      setPublishStatus('Network error while publishing.');
    }
  };

  const handleExport = () => {
    const serializable = {
      ...data,
      contacts: data.contacts.map(({ label, url }) => ({ label, url })),
    };
    const blob = new Blob([JSON.stringify(serializable, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        updateData((prev) => ({
          ...prev,
          ...parsed,
          contacts: prev.contacts.map((c, idx) => ({
            ...c,
            ...(parsed.contacts?.[idx] ? { url: parsed.contacts[idx].url, label: parsed.contacts[idx].label } : {}),
          })),
        }));
      } catch {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  const inputCls =
    'w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-neutral-900 border border-zinc-300 dark:border-neutral-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#FF4D00]';
  const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-neutral-400 mb-1';

  return (
    <>
      {/* Floating Admin Trigger */}
      <button
        onClick={() => setIsAdminOpen(true)}
        title="Admin Mode (Ctrl+Shift+A)"
        className="fixed bottom-6 right-6 z-[998] p-3 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-lg hover:scale-110 transition-transform border border-zinc-700 dark:border-zinc-200"
      >
        <Settings size={18} />
      </button>

      {isAdminOpen && (
        <div className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111] border border-zinc-200 dark:border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <Settings size={18} className="text-[#FF4D00]" />
                <h2 className="font-bold text-lg text-zinc-900 dark:text-white">Portfolio Admin Mode</h2>
              </div>
              <div className="flex items-center gap-2">
                {unlocked && (
                  <>
                    <button
                      onClick={handlePublishLive}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#FF4D00] text-white hover:opacity-90"
                    >
                      Publish Live
                    </button>
                    {publishStatus && (
                      <span className="text-xs text-zinc-500 dark:text-neutral-400">{publishStatus}</span>
                    )}
                    <button
                      onClick={handleExport}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-neutral-800 text-zinc-700 dark:text-neutral-200 hover:bg-zinc-200 dark:hover:bg-neutral-700"
                    >
                      <Download size={14} /> Export JSON
                    </button>
                    <label className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-neutral-800 text-zinc-700 dark:text-neutral-200 hover:bg-zinc-200 dark:hover:bg-neutral-700 cursor-pointer">
                      <Upload size={14} /> Import
                      <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
                    </label>
                    <button
                      onClick={() => {
                        if (window.confirm('Reset all portfolio data to defaults?')) resetData();
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20"
                    >
                      <RotateCcw size={14} /> Reset
                    </button>
                  </>
                )}
                <button
                  onClick={() => setIsAdminOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {!unlocked ? (
              <form onSubmit={handleAuth} className="p-8 max-w-sm mx-auto w-full flex flex-col gap-4 my-8">
                <div className="flex items-center gap-2 text-zinc-700 dark:text-neutral-300">
                  <Lock size={18} className="text-[#FF4D00]" />
                  <span className="font-semibold">Admin Sign In</span>
                </div>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email"
                  className={inputCls}
                  autoFocus
                />
                <input
                  type="password"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter admin password"
                  className={inputCls}
                />
                {authError && <p className="text-xs text-red-500">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#FF4D00] text-white font-semibold text-sm hover:opacity-90"
                >
                  Unlock Admin Mode
                </button>
              </form>
            ) : (
              <>
                {/* Tabs */}
                <div className="flex gap-1 px-6 pt-3 border-b border-zinc-200 dark:border-neutral-800 overflow-x-auto">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap transition-colors ${
                        activeTab === t.id
                          ? 'bg-[#FF4D00] text-white'
                          : 'text-zinc-500 dark:text-neutral-400 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                  {activeTab === 'profile' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className={labelCls}>Full Name</label>
                          <input
                            className={inputCls}
                            value={data.fullName}
                            onChange={(e) => updateData((d) => ({ ...d, fullName: e.target.value }))}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Title</label>
                          <input
                            className={inputCls}
                            value={data.title}
                            onChange={(e) => updateData((d) => ({ ...d, title: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Subtitle</label>
                        <input
                          className={inputCls}
                          value={data.subTitle}
                          onChange={(e) => updateData((d) => ({ ...d, subTitle: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>About</label>
                        <textarea
                          rows={3}
                          className={inputCls}
                          value={data.about}
                          onChange={(e) => updateData((d) => ({ ...d, about: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Resume URL (Google Drive / PDF Link)</label>
                        <input
                          className={inputCls}
                          value={data.resumeUrl}
                          onChange={(e) => updateData((d) => ({ ...d, resumeUrl: e.target.value }))}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Personal Photo (Home Page)</label>
                        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                          <input
                            className={inputCls}
                            placeholder="Photo URL (or upload)"
                            value={data.profileImage || ''}
                            onChange={(e) => updateData((d) => ({ ...d, profileImage: e.target.value || '' }))}
                          />
                          <label className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-neutral-800 text-zinc-700 dark:text-neutral-200 hover:bg-zinc-200 dark:hover:bg-neutral-700 cursor-pointer whitespace-nowrap">
                            <Upload size={14} /> Upload Photo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                  updateData((d) => ({ ...d, profileImage: ev.target.result }));
                                };
                                reader.readAsDataURL(file);
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-zinc-200 dark:border-neutral-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className={labelCls}>Social & Contact Links (GitHub, LinkedIn, Email, etc.)</label>
                          <button
                            type="button"
                            onClick={() =>
                              updateData((d) => ({
                                ...d,
                                contacts: [...(d.contacts || []), { label: 'New Link', url: 'https://', icon: <Globe size={18} /> }],
                              }))
                            }
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FF4D00] text-white text-xs font-semibold"
                          >
                            <Plus size={14} /> Add Link
                          </button>
                        </div>
                        {(data.contacts || []).map((contact, idx) => (
                          <div key={idx} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center">
                            <input
                              className={`${inputCls} md:col-span-2`}
                              placeholder="Label (e.g. GitHub, LinkedIn, Email)"
                              value={contact.label}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  contacts: d.contacts.map((c, i) => (i === idx ? { ...c, label: e.target.value } : c)),
                                }))
                              }
                            />
                            <input
                              className={`${inputCls} md:col-span-2`}
                              placeholder="URL (https://... or mailto:...)"
                              value={contact.url}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  contacts: d.contacts.map((c, i) => (i === idx ? { ...c, url: e.target.value } : c)),
                                }))
                              }
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateData((d) => ({
                                  ...d,
                                  contacts: d.contacts.filter((_, i) => i !== idx),
                                }))
                              }
                              className="text-red-500 p-2 justify-self-end"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'projects' && (
                    <div className="space-y-4">
                      <button
                        onClick={() =>
                          updateData((d) => ({
                            ...d,
                            projects: [
                              {
                                title: 'New Project',
                                type: 'Web App',
                                domain: 'Full-Stack',
                                tech: ['React', 'Node.js'],
                                description: 'Project description...',
                                highlight: '',
                                link: '',
                                github: '',
                                image: null,
                                featured: true,
                              },
                              ...d.projects,
                            ],
                          }))
                        }
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF4D00] text-white text-xs font-semibold"
                      >
                        <Plus size={14} /> Add Project
                      </button>

                      {data.projects.map((proj, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-neutral-800 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">{proj.title}</span>
                            <button
                              onClick={() =>
                                updateData((d) => ({
                                  ...d,
                                  projects: d.projects.filter((_, i) => i !== idx),
                                }))
                              }
                              className="text-red-500 hover:text-red-400 p-1"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <input
                              className={inputCls}
                              placeholder="Title"
                              value={proj.title}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  projects: d.projects.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              placeholder="Type"
                              value={proj.type}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  projects: d.projects.map((p, i) => (i === idx ? { ...p, type: e.target.value } : p)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              placeholder="Live URL"
                              value={proj.link || ''}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  projects: d.projects.map((p, i) => (i === idx ? { ...p, link: e.target.value } : p)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              placeholder="GitHub URL"
                              value={proj.github || ''}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  projects: d.projects.map((p, i) => (i === idx ? { ...p, github: e.target.value } : p)),
                                }))
                              }
                            />
                          </div>
                          <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                            <input
                              className={inputCls}
                              placeholder="Logo / Image URL (or upload)"
                              value={typeof proj.image === 'string' ? proj.image : ''}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  projects: d.projects.map((p, i) => (i === idx ? { ...p, image: e.target.value || null } : p)),
                                }))
                              }
                            />
                            <label className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-neutral-800 text-zinc-700 dark:text-neutral-200 hover:bg-zinc-200 dark:hover:bg-neutral-700 cursor-pointer whitespace-nowrap">
                              <Upload size={14} /> Upload Logo
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const reader = new FileReader();
                                  reader.onload = (ev) => {
                                    updateData((d) => ({
                                      ...d,
                                      projects: d.projects.map((p, i) =>
                                        i === idx ? { ...p, image: ev.target.result } : p
                                      ),
                                    }));
                                  };
                                  reader.readAsDataURL(file);
                                }}
                              />
                            </label>
                          </div>
                          <input
                            className={inputCls}
                            placeholder="Tech (comma separated)"
                            value={(proj.tech || []).join(', ')}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                projects: d.projects.map((p, i) =>
                                  i === idx
                                    ? { ...p, tech: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) }
                                    : p
                                ),
                              }))
                            }
                          />
                          <textarea
                            rows={2}
                            className={inputCls}
                            placeholder="Description"
                            value={proj.description}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                projects: d.projects.map((p, i) =>
                                  i === idx ? { ...p, description: e.target.value } : p
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'experience' && (
                    <div className="space-y-4">
                      <button
                        onClick={() =>
                          updateData((d) => ({
                            ...d,
                            experience: [
                              {
                                company: 'Company Name',
                                role: 'Role',
                                period: '2026 – Present',
                                impact: ['Key achievement...'],
                                tags: ['React', 'Node.js'],
                              },
                              ...d.experience,
                            ],
                          }))
                        }
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF4D00] text-white text-xs font-semibold"
                      >
                        <Plus size={14} /> Add Experience
                      </button>
                      {data.experience.map((exp, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-neutral-800 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">{exp.company}</span>
                            <button
                              onClick={() =>
                                updateData((d) => ({
                                  ...d,
                                  experience: d.experience.filter((_, i) => i !== idx),
                                }))
                              }
                              className="text-red-500 p-1"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <input
                              className={inputCls}
                              placeholder="Company"
                              value={exp.company}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  experience: d.experience.map((x, i) => (i === idx ? { ...x, company: e.target.value } : x)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              placeholder="Role"
                              value={exp.role}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  experience: d.experience.map((x, i) => (i === idx ? { ...x, role: e.target.value } : x)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              placeholder="Period"
                              value={exp.period}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  experience: d.experience.map((x, i) => (i === idx ? { ...x, period: e.target.value } : x)),
                                }))
                              }
                            />
                          </div>
                          <textarea
                            rows={3}
                            className={inputCls}
                            placeholder="Impact bullets (one per line)"
                            value={(exp.impact || []).join('\n')}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                experience: d.experience.map((x, i) =>
                                  i === idx ? { ...x, impact: e.target.value.split('\n').filter(Boolean) } : x
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div className="space-y-4">
                      {Object.entries(data.skills).map(([key, items]) => (
                        <div key={key}>
                          <label className={labelCls}>{key}</label>
                          <input
                            className={inputCls}
                            value={(items || []).join(', ')}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                skills: {
                                  ...d.skills,
                                  [key]: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                                },
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'certifications' && (
                    <div className="space-y-4">
                      <button
                        onClick={() =>
                          updateData((d) => ({
                            ...d,
                            certifications: [{ name: 'New Certification', issuer: 'Issuer', url: 'https://' }, ...d.certifications],
                          }))
                        }
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF4D00] text-white text-xs font-semibold"
                      >
                        <Plus size={14} /> Add Certification
                      </button>
                      {data.certifications.map((cert, idx) => (
                        <div key={idx} className="p-3 rounded-xl border border-zinc-200 dark:border-neutral-800 grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                          <input
                            className={inputCls}
                            placeholder="Name"
                            value={cert.name}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                certifications: d.certifications.map((c, i) => (i === idx ? { ...c, name: e.target.value } : c)),
                              }))
                            }
                          />
                          <input
                            className={inputCls}
                            placeholder="Issuer"
                            value={cert.issuer}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                certifications: d.certifications.map((c, i) => (i === idx ? { ...c, issuer: e.target.value } : c)),
                              }))
                            }
                          />
                          <input
                            className={inputCls}
                            placeholder="URL"
                            value={cert.url}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                certifications: d.certifications.map((c, i) => (i === idx ? { ...c, url: e.target.value } : c)),
                              }))
                            }
                          />
                          <button
                            onClick={() =>
                              updateData((d) => ({
                                ...d,
                                certifications: d.certifications.filter((_, i) => i !== idx),
                              }))
                            }
                            className="text-red-500 p-2 justify-self-end"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'achievements' && (
                    <div className="space-y-4">
                      <button
                        onClick={() =>
                          updateData((d) => ({
                            ...d,
                            achievements: [
                              { title: 'New Achievement', metric: '1st Place', context: '2026', description: 'Details...' },
                              ...d.achievements,
                            ],
                          }))
                        }
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF4D00] text-white text-xs font-semibold"
                      >
                        <Plus size={14} /> Add Achievement
                      </button>
                      {data.achievements.map((ach, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-neutral-800 space-y-2">
                          <div className="flex justify-between">
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">{ach.title}</span>
                            <button
                              onClick={() =>
                                updateData((d) => ({
                                  ...d,
                                  achievements: d.achievements.filter((_, i) => i !== idx),
                                }))
                              }
                              className="text-red-500 p-1"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                            <input
                              className={inputCls}
                              value={ach.title}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  achievements: d.achievements.map((a, i) => (i === idx ? { ...a, title: e.target.value } : a)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              value={ach.metric}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  achievements: d.achievements.map((a, i) => (i === idx ? { ...a, metric: e.target.value } : a)),
                                }))
                              }
                            />
                            <input
                              className={inputCls}
                              value={ach.context}
                              onChange={(e) =>
                                updateData((d) => ({
                                  ...d,
                                  achievements: d.achievements.map((a, i) => (i === idx ? { ...a, context: e.target.value } : a)),
                                }))
                              }
                            />
                          </div>
                          <textarea
                            rows={2}
                            className={inputCls}
                            value={ach.description}
                            onChange={(e) =>
                              updateData((d) => ({
                                ...d,
                                achievements: d.achievements.map((a, i) => (i === idx ? { ...a, description: e.target.value } : a)),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

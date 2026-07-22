import React, { useState } from 'react';
import { AdConfig } from '../../types';
import { Plus, Trash2, Edit2, CheckCircle2, XCircle, Code, Image as ImageIcon, Layout, Save } from 'lucide-react';

interface AdManagerProps {
  ads: AdConfig[];
  onSaveAd: (ad: Partial<AdConfig>) => Promise<void>;
  onDeleteAd: (id: string) => Promise<void>;
}

export const AdManager: React.FC<AdManagerProps> = ({
  ads,
  onSaveAd,
  onDeleteAd
}) => {
  const [editingAd, setEditingAd] = useState<Partial<AdConfig> | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleStartNew = () => {
    setEditingAd({
      title: '',
      location: 'sidebar',
      type: 'banner',
      image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
      target_url: 'https://example.com',
      html_code: '',
      active: true
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAd || !editingAd.title || !editingAd.location) {
      alert('Title and placement location are required!');
      return;
    }

    setIsSaving(true);
    setMessage('');
    try {
      await onSaveAd(editingAd);
      setMessage('Advertisement saved successfully!');
      setEditingAd(null);
    } catch (err: any) {
      alert('Failed to save advertisement: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (ad: AdConfig) => {
    try {
      await onSaveAd({ ...ad, active: !ad.active });
    } catch (err: any) {
      alert('Error updating status: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Layout className="w-5 h-5 text-orange-500" /> AdSense & Custom Ad Banners Manager
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Add Google AdSense script tags or custom banner graphics across strategic site locations.
          </p>
        </div>

        <button
          onClick={handleStartNew}
          className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all shadow cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Advertisement
        </button>
      </div>

      {message && (
        <div className="bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold p-4 rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {message}
        </div>
      )}

      {/* Editing Modal / Form */}
      {editingAd && (
        <form onSubmit={handleSave} className="bg-slate-900 border border-orange-500/40 p-6 rounded-2xl space-y-4 shadow-2xl">
          <h3 className="text-lg font-black text-white pb-3 border-b border-slate-800 flex items-center gap-2">
            <Edit2 className="w-4 h-4 text-orange-400" /> {editingAd.id ? 'Edit Advertisement' : 'Create New Advertisement'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Ad Title / Reference Name *</label>
              <input
                type="text"
                required
                value={editingAd.title || ''}
                onChange={e => setEditingAd({ ...editingAd, title: e.target.value })}
                placeholder="e.g. ROG Gaming Phone Sidebar Banner"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Placement Location *</label>
              <select
                value={editingAd.location || 'sidebar'}
                onChange={e => setEditingAd({ ...editingAd, location: e.target.value as any })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
              >
                <option value="header">Top Header (Header)</option>
                <option value="sidebar">Sidebar Widget (Sidebar)</option>
                <option value="article_top">Article Reader Top (In-Article Top)</option>
                <option value="article_bottom">Article Reader Bottom (In-Article Bottom)</option>
                <option value="landing">Download Gateway Page (Landing Page)</option>
                <option value="footer">Footer Section (Footer)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Ad Type *</label>
              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="adType"
                    checked={editingAd.type === 'banner'}
                    onChange={() => setEditingAd({ ...editingAd, type: 'banner' })}
                    className="accent-orange-500"
                  />
                  <ImageIcon className="w-4 h-4 text-orange-400" /> Image Banner + URL
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="adType"
                    checked={editingAd.type === 'code'}
                    onChange={() => setEditingAd({ ...editingAd, type: 'code' })}
                    className="accent-orange-500"
                  />
                  <Code className="w-4 h-4 text-indigo-400" /> AdSense Script / HTML
                </label>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingAd.active ?? true}
                  onChange={e => setEditingAd({ ...editingAd, active: e.target.checked })}
                  className="w-4 h-4 accent-orange-500 rounded"
                />
                Activate Ad Immediately
              </label>
            </div>
          </div>

          {editingAd.type === 'code' ? (
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">AdSense Code / HTML Snippet</label>
              <textarea
                rows={4}
                value={editingAd.html_code || ''}
                onChange={e => setEditingAd({ ...editingAd, html_code: e.target.value })}
                placeholder='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>'
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-emerald-400 font-mono focus:border-orange-500 outline-none"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Banner Image URL</label>
                <input
                  type="url"
                  value={editingAd.image_url || ''}
                  onChange={e => setEditingAd({ ...editingAd, image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Target Click URL</label>
                <input
                  type="url"
                  value={editingAd.target_url || ''}
                  onChange={e => setEditingAd({ ...editingAd, target_url: e.target.value })}
                  placeholder="https://example.com/offer"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setEditingAd(null)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold py-2.5 px-4 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 shadow"
            >
              <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save Advertisement'}
            </button>
          </div>
        </form>
      )}

      {/* Ads List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white mb-4">Active Advertisements ({ads.length})</h3>

        {ads.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">No ads configured. Click "Add New Advertisement" to create one.</p>
        ) : (
          <div className="space-y-3">
            {ads.map(ad => (
              <div 
                key={ad.id}
                className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  {ad.type === 'banner' && ad.image_url ? (
                    <img src={ad.image_url} alt={ad.title} className="w-16 h-12 object-cover rounded border border-slate-800" />
                  ) : (
                    <div className="w-16 h-12 bg-slate-900 border border-slate-800 rounded flex items-center justify-center text-indigo-400 font-mono text-[10px]">
                      &lt;HTML&gt;
                    </div>
                  )}

                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                      {ad.title}
                      {ad.active ? (
                        <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/30">ACTIVE</span>
                      ) : (
                        <span className="bg-slate-800 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded">DISABLED</span>
                      )}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      Placement: <b className="text-orange-400">{ad.location}</b> • Type: {ad.type}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto">
                  <button
                    onClick={() => handleToggleActive(ad)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                      ad.active ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                    }`}
                  >
                    {ad.active ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    {ad.active ? 'Disable' : 'Enable'}
                  </button>

                  <button
                    onClick={() => setEditingAd(ad)}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this ad?')) onDeleteAd(ad.id);
                    }}
                    className="p-1.5 bg-red-950/60 hover:bg-red-900 text-red-400 rounded-lg text-xs cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

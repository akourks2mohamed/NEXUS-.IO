import React, { useState } from 'react';
import { SiteSettings } from '../../types';
import { Settings, Save, CheckCircle2, Shield, BarChart3, Share2 } from 'lucide-react';

interface SiteSettingsManagerProps {
  settings: SiteSettings;
  onSaveSettings: (settings: Partial<SiteSettings> & { admin_password?: string }) => Promise<void>;
}

export const SiteSettingsManager: React.FC<SiteSettingsManagerProps> = ({
  settings,
  onSaveSettings
}) => {
  const [gaId, setGaId] = useState(settings.ga_id || '');
  const [tiktok, setTiktok] = useState(settings.social_links?.tiktok || '');
  const [instagram, setInstagram] = useState(settings.social_links?.instagram || '');
  const [facebook, setFacebook] = useState(settings.social_links?.facebook || '');
  const [telegram, setTelegram] = useState(settings.social_links?.telegram || '');
  const [adblockProtection, setAdblockProtection] = useState(settings.adblock_protection ?? true);
  const [countdownSeconds, setCountdownSeconds] = useState(settings.landing_countdown_seconds || 10);
  const [newPassword, setNewPassword] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');

    try {
      await onSaveSettings({
        ga_id: gaId,
        social_links: {
          tiktok,
          instagram,
          facebook,
          telegram
        },
        adblock_protection: adblockProtection,
        landing_countdown_seconds: Number(countdownSeconds) || 10,
        admin_password: newPassword ? newPassword.trim() : undefined
      });
      setMessage('All settings saved successfully!');
      setNewPassword('');
    } catch (err: any) {
      alert('Failed to save settings: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <h2 className="text-xl font-black text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-orange-500" /> Site Settings & Analytics Configuration
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Connect Google Analytics, configure top header social links, set download countdown timer, and update admin security credentials.
        </p>
      </div>

      {message && (
        <div className="bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold p-4 rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {message}
        </div>
      )}

      {/* Google Analytics Section */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
          <BarChart3 className="w-4 h-4 text-emerald-400" /> Google Analytics Integration
        </h3>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">
            Google Analytics Measurement ID
          </label>
          <input
            type="text"
            value={gaId}
            onChange={e => setGaId(e.target.value)}
            placeholder="G-XXXXXXXXXX"
            className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-emerald-400 font-mono focus:border-orange-500 outline-none"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Enter your Measurement ID starting with G- to automatically inject real-time Google Analytics tracking into all site pages.
          </p>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
          <Share2 className="w-4 h-4 text-orange-400" /> Header Social Media Channels
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">TikTok Channel URL</label>
            <input
              type="url"
              value={tiktok}
              onChange={e => setTiktok(e.target.value)}
              placeholder="https://tiktok.com/@yourchannel"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Instagram Page URL</label>
            <input
              type="url"
              value={instagram}
              onChange={e => setInstagram(e.target.value)}
              placeholder="https://instagram.com/yourpage"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Facebook Page URL</label>
            <input
              type="url"
              value={facebook}
              onChange={e => setFacebook(e.target.value)}
              placeholder="https://facebook.com/yourpage"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Telegram Channel URL</label>
            <input
              type="url"
              value={telegram}
              onChange={e => setTelegram(e.target.value)}
              placeholder="https://t.me/yourchannel"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Security & Features */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
          <Shield className="w-4 h-4 text-red-400" /> Security & Interstitial Landing Settings
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Download Timer Countdown (Seconds)</label>
            <input
              type="number"
              min={1}
              max={60}
              value={countdownSeconds}
              onChange={e => setCountdownSeconds(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
            />
            <p className="text-[11px] text-slate-500 mt-1">Default: 10 seconds before generating direct download link.</p>
          </div>

          <div className="flex items-center pt-4">
            <label className="flex items-center gap-3 text-xs font-bold text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={adblockProtection}
                onChange={e => setAdblockProtection(e.target.checked)}
                className="w-4 h-4 accent-orange-500 rounded"
              />
              Enable Anti-AdBlocker Detection Overlay
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <label className="block text-xs font-bold text-slate-300 mb-1">Update Admin Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="Leave blank to keep existing password (default: admin123)"
            className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSaving}
        className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs py-3 px-8 rounded-xl flex items-center gap-2 shadow-lg cursor-pointer"
      >
        <Save className="w-4 h-4" /> {isSaving ? 'Saving Changes...' : 'Save All Settings'}
      </button>
    </form>
  );
};

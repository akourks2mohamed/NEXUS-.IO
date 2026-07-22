import React from 'react';
import { Category, SocialLinks } from '../types';
import { Gamepad2, Lock, Send, ShieldCheck } from 'lucide-react';

interface FooterProps {
  categories: Category[];
  onSelectCategory: (cat: string) => void;
  socialLinks?: SocialLinks;
  onOpenAdminModal: () => void;
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  categories, 
  onSelectCategory, 
  socialLinks, 
  onOpenAdminModal,
  onOpenLegalModal
}) => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-12 mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-orange-600 flex items-center justify-center text-white shadow font-black italic">
                <Gamepad2 className="w-4 h-4" />
              </div>
              <span className="font-black text-xl tracking-tighter text-slate-900 dark:text-white italic">
                NEXUS<span className="text-orange-500 not-italic">.IO</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Your premier independent magazine for mobile gaming benchmarks, code releases, hardware optimization guides, and verified utility downloads.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/50 px-2.5 py-1 rounded font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> Core Web Vitals & GDPR Compliant
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-xs text-slate-900 dark:text-slate-300 uppercase tracking-widest mb-4">
              Categories
            </h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
              {categories.map(cat => (
                <li key={cat.id}>
                  <button 
                    onClick={() => onSelectCategory(cat.name)}
                    className="text-slate-600 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Channels */}
          <div>
            <h4 className="font-bold text-xs text-slate-900 dark:text-slate-300 uppercase tracking-widest mb-4">
              Social Media & Channels
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {socialLinks?.tiktok && (
                <li>
                  <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span> TikTok Official
                  </a>
                </li>
              )}
              {socialLinks?.instagram && (
                <li>
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span> Instagram Feed
                  </a>
                </li>
              )}
              {socialLinks?.facebook && (
                <li>
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span> Facebook Page
                  </a>
                </li>
              )}
              {socialLinks?.telegram && (
                <li>
                  <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors flex items-center gap-2 font-bold text-sky-500">
                    <Send className="w-3 h-3" /> Telegram Channel
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Editorial Guidelines & Admin Lock */}
          <div>
            <h4 className="font-bold text-xs text-slate-900 dark:text-slate-300 uppercase tracking-widest mb-4">
              Editorial Policy
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              All guides and download recommendations are independently tested by our editorial benchmark team.
            </p>

            <button
              onClick={onOpenAdminModal}
              className="inline-flex items-center gap-2 text-[11px] text-slate-500 hover:text-orange-600 dark:hover:text-orange-400 font-mono transition-colors pt-2 border-t border-slate-200 dark:border-slate-900"
            >
              <Lock className="w-3 h-3" /> Staff Portal Access
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar without Sitemap */}
      <div className="bg-slate-200 dark:bg-slate-900 border-t border-slate-300 dark:border-slate-800 py-4 px-6 flex flex-col md:flex-row items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-500 gap-2">
        <p>© {new Date().getFullYear()} NEXUS GAMING Magazine. All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onOpenLegalModal('privacy')} 
            className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors"
          >
            Privacy Policy
          </button>
          <span>•</span>
          <button 
            onClick={() => onOpenLegalModal('terms')} 
            className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors"
          >
            Terms of Service
          </button>
        </div>
      </div>
    </footer>
  );
};

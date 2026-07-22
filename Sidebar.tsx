import React from 'react';
import { CpaOffer, Article, Category, AdConfig } from '../types';
import { AdPlacement } from './AdPlacement';
import { Gift, Flame, ExternalLink } from 'lucide-react';

interface SidebarProps {
  cpaOffers: CpaOffer[];
  popularArticles: Article[];
  categories?: Category[];
  activeCategory?: string;
  ads?: AdConfig[];
  onSelectCategory?: (catName: string) => void;
  onSelectArticle: (article: Article) => void;
  onOfferClick?: (offer: CpaOffer) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  cpaOffers,
  popularArticles,
  ads = [],
  onSelectArticle,
  onOfferClick
}) => {
  const sidebarAd = ads.find(a => a.location === 'sidebar' && a.active);

  return (
    <aside id="sidebar-widgets" className="space-y-6">
      {/* CPA Featured Offers Widget */}
      <div className="bg-gradient-to-br from-orange-600 via-rose-600 to-red-600 border border-orange-500/30 rounded-xl p-5 text-white shadow-xl">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/20">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-orange-200" />
            <h3 className="font-extrabold text-xs uppercase tracking-widest text-orange-100">
              Featured Rewards
            </h3>
          </div>
          <span className="text-[10px] text-orange-200 font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded">
            RECOMMENDED
          </span>
        </div>

        <div className="space-y-3">
          {cpaOffers.filter(o => o.active).slice(0, 3).map(offer => (
            <div 
              key={offer.id}
              className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-lg flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="bg-orange-500/20 text-orange-400 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  {offer.badge_text || 'VERIFIED APP'}
                </span>
                <span className="text-emerald-400 font-bold text-xs">
                  ${offer.payout.toFixed(2)} Bonus
                </span>
              </div>

              <h4 className="font-bold text-xs text-white line-clamp-2">
                {offer.name}
              </h4>

              <button 
                onClick={() => onOfferClick ? onOfferClick(offer) : window.open(`/go/${offer.id}`, '_blank')}
                className="inline-flex items-center justify-center gap-1.5 w-full bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-wider py-2 px-3 rounded shadow transition-all mt-1 cursor-pointer"
              >
                <span>Get App / Redeem</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Ad Placement Widget */}
      <AdPlacement ad={sidebarAd} location="sidebar" />

      {/* Popular Articles Widget */}
      <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-500" /> Trending Content
          </h3>
          <span className="text-[10px] text-slate-400 uppercase">WEEKLY TOP</span>
        </div>

        <div className="space-y-4">
          {popularArticles.slice(0, 4).map((art, idx) => (
            <div 
              key={art.id}
              onClick={() => onSelectArticle(art)}
              className="flex items-start gap-3 group cursor-pointer"
            >
              <span className="text-3xl font-black text-slate-300 dark:text-slate-800 leading-none group-hover:text-orange-500 transition-colors w-7 shrink-0 text-right font-mono">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 line-clamp-2 leading-tight transition-colors mb-1">
                  {art.title}
                </h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-tight">
                  {art.views.toLocaleString()} Views • {art.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

import React from 'react';
import { AdConfig } from '../types';
import { ExternalLink, Sparkles } from 'lucide-react';

interface AdPlacementProps {
  ad?: AdConfig | null;
  location?: 'header' | 'sidebar' | 'article_top' | 'article_bottom' | 'landing' | 'footer';
  fallbackTitle?: string;
  fallbackImageUrl?: string;
  fallbackTargetUrl?: string;
}

export const AdPlacement: React.FC<AdPlacementProps> = ({
  ad,
  location = 'sidebar',
  fallbackTitle = 'ROG Phone 8 Pro - Ultimate 165Hz Mobile Gaming Smartphone',
  fallbackImageUrl = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
  fallbackTargetUrl = 'https://rog.asus.com'
}) => {
  // If ad is provided but inactive, return null
  if (ad && !ad.active) return null;

  // If ad is type 'code' with custom HTML/JS snippet
  if (ad && ad.type === 'code' && ad.html_code) {
    return (
      <div 
        id={`ad-code-placement-${location}`}
        className="my-4 p-2 bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden flex justify-center items-center min-h-[90px]"
        dangerouslySetInnerHTML={{ __html: ad.html_code }}
      />
    );
  }

  // Display banner ad (custom or fallback)
  const title = ad?.title || fallbackTitle;
  const imageUrl = ad?.image_url || fallbackImageUrl;
  const targetUrl = ad?.target_url || fallbackTargetUrl;

  if (location === 'sidebar') {
    return (
      <div id="ad-placement-sidebar" className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg text-slate-100 relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-bold text-orange-400 uppercase tracking-widest mb-2 font-mono">
          <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> ADVERTISEMENT</span>
          <span>SPONSORED</span>
        </div>
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-36 object-cover rounded-lg mb-3 border border-slate-800"
          loading="lazy"
        />
        <h4 className="font-bold text-xs leading-snug mb-2 text-slate-100 line-clamp-2">
          {title}
        </h4>
        <a 
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-full bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs py-2 px-3 rounded uppercase tracking-wider transition-colors shadow"
        >
          <span>Learn More</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div id={`ad-placement-${location}`} className="my-6 p-4 bg-slate-900/80 border border-slate-800 rounded-xl flex flex-col sm:flex-row items-center gap-4">
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full sm:w-36 h-24 object-cover rounded-lg border border-slate-800 flex-shrink-0"
        loading="lazy"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2 text-[10px] font-bold text-orange-400 font-mono uppercase tracking-widest mb-1">
          <span className="bg-orange-600/20 px-2 py-0.5 rounded text-orange-400 border border-orange-500/30">SPONSORED AD</span>
        </div>
        <h4 className="font-bold text-sm text-slate-100 mb-1">
          {title}
        </h4>
        <p className="text-xs text-slate-400">
          Exclusive hardware and app offers verified for mobile gamers.
        </p>
      </div>
      <a 
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto text-center whitespace-nowrap bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs py-2.5 px-4 rounded uppercase tracking-wider shadow transition-all flex items-center justify-center gap-1.5"
      >
        <span>View Offer</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};

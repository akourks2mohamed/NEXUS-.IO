import React from 'react';
import { Article, CpaOffer } from '../types';
import { Clock, Eye, ShieldAlert, Sparkles } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  cpaOffer?: CpaOffer | null;
  onSelectArticle: (article: Article) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, cpaOffer, onSelectArticle }) => {
  return (
    <article 
      id={`article-card-${article.id}`}
      onClick={() => onSelectArticle(article)}
      className="group bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:border-orange-500/50 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-950">
        <img 
          src={article.cover_image} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 dark:opacity-80 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest shadow-sm">
            {article.category}
          </span>
          {article.status === 'draft' && (
            <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded flex items-center gap-1 shadow">
              <ShieldAlert className="w-3 h-3" /> DRAFT
            </span>
          )}
        </div>

        {cpaOffer && (
          <div className="absolute bottom-2 right-2 bg-gradient-to-r from-orange-600 to-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow flex items-center gap-1 uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-orange-200" /> {cpaOffer.badge_text || 'BONUS OFFER'}
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase mb-2">
            <span className="flex items-center gap-1 text-orange-600 dark:text-orange-400 font-bold">
              <Clock className="w-3 h-3" />
              {article.read_time}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {article.views.toLocaleString()} VIEWS
            </span>
          </div>

          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-2 leading-snug mb-2">
            {article.title}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {article.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            By {article.author.split('(')[0].trim()}
          </span>

          <span className="text-xs font-bold text-orange-600 dark:text-orange-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 uppercase tracking-wider">
            Read Story →
          </span>
        </div>
      </div>
    </article>
  );
};

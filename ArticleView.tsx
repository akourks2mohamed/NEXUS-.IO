import React, { useMemo } from 'react';
import { Article, CpaOffer, AdConfig } from '../types';
import { SeoMetaHead } from './SeoMetaHead';
import { AdPlacement } from './AdPlacement';
import { 
  ArrowLeft, Clock, Eye, Share2, Sparkles, ExternalLink, 
  BookOpen, Calendar, User, Tag, CheckCircle2 
} from 'lucide-react';

interface ArticleViewProps {
  article: Article;
  cpaOffer?: CpaOffer | null;
  ads?: AdConfig[];
  onBack: () => void;
  onSelectCategory: (cat: string) => void;
  onOfferClick?: (offer: CpaOffer) => void;
}

export const ArticleView: React.FC<ArticleViewProps> = ({
  article,
  cpaOffer,
  ads = [],
  onBack,
  onSelectCategory,
  onOfferClick
}) => {
  const articleTopAd = ads.find(a => a.location === 'article_top' && a.active);
  const articleBottomAd = ads.find(a => a.location === 'article_bottom' && a.active);

  // Parse headers from markdown for Table of Contents
  const tableOfContents = useMemo(() => {
    const lines = article.content.split('\n');
    const toc: { id: string; text: string; level: number }[] = [];

    lines.forEach(line => {
      if (line.startsWith('## ')) {
        const text = line.replace('## ', '').trim();
        toc.push({ id: text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-'), text, level: 2 });
      } else if (line.startsWith('### ')) {
        const text = line.replace('### ', '').trim();
        toc.push({ id: text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-'), text, level: 3 });
      }
    });

    return toc;
  }, [article.content]);

  // Format markdown content into clean JSX elements
  const renderedContent = useMemo(() => {
    const paragraphs = article.content.split('\n\n');

    return paragraphs.map((block, idx) => {
      if (block.startsWith('## ')) {
        const text = block.replace('## ', '').trim();
        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
        return (
          <h2 key={idx} id={id} className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-8 mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">
            {text}
          </h2>
        );
      }
      if (block.startsWith('### ')) {
        const text = block.replace('### ', '').trim();
        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
        return (
          <h3 key={idx} id={id} className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-6 mb-3">
            {text}
          </h3>
        );
      }
      if (block.startsWith('- ')) {
        const items = block.split('\n- ').map(i => i.replace(/^- /, ''));
        return (
          <ul key={idx} className="my-4 space-y-2 text-slate-700 dark:text-slate-300">
            {items.map((item, iIdx) => (
              <li key={iIdx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={idx} className="text-base md:text-lg leading-relaxed text-slate-800 dark:text-slate-200 my-4">
          {block}
        </p>
      );
    });
  }, [article.content]);

  return (
    <main id="article-reader" className="max-w-4xl mx-auto px-4 py-8">
      {/* Dynamic SEO Meta Tags */}
      <SeoMetaHead 
        title={article.meta_title || article.title}
        description={article.meta_description || article.summary}
        ogImage={article.cover_image}
        type="article"
        author={article.author}
        publishedTime={article.published_at}
        tags={article.tags}
      />

      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-orange-500 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to News & Downloads
      </button>

      {/* In-Article Top Ad */}
      <AdPlacement ad={articleTopAd} location="article_top" />

      {/* Article Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <button
            onClick={() => onSelectCategory(article.category)}
            className="bg-orange-600 text-white text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-widest hover:bg-orange-700 transition-colors"
          >
            {article.category}
          </button>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white italic tracking-tight leading-snug mb-4">
          {article.title}
        </h1>

        <p className="text-base md:text-xl text-slate-700 dark:text-slate-300 mb-6 font-medium leading-relaxed">
          {article.summary}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase">
            <span className="flex items-center gap-1.5 font-bold text-orange-600 dark:text-orange-400">
              <User className="w-3.5 h-3.5" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {new Date(article.published_at).toLocaleDateString('en-US', { dateStyle: 'medium' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {article.read_time}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              {article.views.toLocaleString()} VIEWS
            </span>
          </div>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: article.title, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Article URL copied to clipboard!');
              }
            }}
            className="flex items-center gap-1.5 text-orange-600 dark:text-orange-400 font-bold uppercase tracking-wider text-[11px] hover:underline cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" /> Share Article
          </button>
        </div>
      </header>

      {/* Cover Image */}
      <div className="mb-8 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl max-h-[450px]">
        <img 
          src={article.cover_image} 
          alt={article.title} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Table of Contents */}
      {tableOfContents.length > 0 && (
        <nav className="mb-8 p-5 bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-3 text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wide">
            <BookOpen className="w-4 h-4 text-orange-500" />
            Table of Contents
          </div>
          <ul className="space-y-2 text-sm">
            {tableOfContents.map((item, idx) => (
              <li key={idx} style={{ paddingLeft: `${(item.level - 2) * 16}px` }}>
                <a 
                  href={`#${item.id}`}
                  className="text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 font-medium transition-colors"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Article Body */}
      <div className="prose dark:prose-invert max-w-none mb-10">
        {renderedContent}
      </div>

      {/* Strategic CTA Download / Offer Button */}
      {cpaOffer && (
        <section id="cpa-strategic-cta" className="my-10 p-6 bg-gradient-to-br from-orange-600 via-rose-600 to-red-600 border border-orange-500/30 rounded-xl text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-slate-950 text-orange-400 font-black text-[10px] px-3 py-1 rounded-bl-lg uppercase tracking-widest flex items-center gap-1 border-l border-b border-orange-500/30">
            <Sparkles className="w-3 h-3 text-orange-400" /> {cpaOffer.badge_text || 'VERIFIED DOWNLOAD'}
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 pt-2">
            <div className="flex-1">
              <span className="text-orange-200 text-xs font-black uppercase tracking-widest">
                DIRECT DOWNLOAD LINK
              </span>
              <h3 className="text-2xl font-black text-white mt-1 mb-2 leading-snug tracking-tight">
                {cpaOffer.name}
              </h3>
              <p className="text-orange-100 text-xs mb-4 leading-relaxed">
                {cpaOffer.description}
              </p>
              <div className="flex items-center gap-2 text-white/90 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Direct Link • 100% Malware Free
              </div>
            </div>

            <button
              onClick={() => onOfferClick ? onOfferClick(cpaOffer) : window.open(`/go/${cpaOffer.id}`, '_blank')}
              className="w-full md:w-auto whitespace-nowrap bg-slate-950 text-white font-black text-xs uppercase tracking-widest py-3.5 px-6 rounded-lg shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 border border-slate-800 cursor-pointer"
            >
              <span>Proceed to Download Gateway</span>
              <ExternalLink className="w-4 h-4 text-orange-400" />
            </button>
          </div>
        </section>
      )}

      {/* In-Article Bottom Ad */}
      <AdPlacement ad={articleBottomAd} location="article_bottom" />

      {/* Tags */}
      <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
          <Tag className="w-3.5 h-3.5 text-orange-500" /> Keywords & Tags:
        </span>
        {article.tags.map((t, idx) => (
          <span 
            key={idx}
            className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs px-2.5 py-1 rounded-lg font-medium border border-slate-200 dark:border-slate-800"
          >
            #{t}
          </span>
        ))}
      </footer>
    </main>
  );
};

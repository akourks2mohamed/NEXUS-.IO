import React, { useState } from 'react';
import { Article, Category, CpaOffer } from '../../types';
import { 
  FileEdit, Plus, Trash2, CheckCircle2, ShieldAlert, Sparkles, 
  Search, ArrowLeft, Save, Eye 
} from 'lucide-react';

interface ArticleEditorProps {
  articles: Article[];
  categories: Category[];
  cpaOffers: CpaOffer[];
  onSaveArticle: (article: Partial<Article>) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onToggleStatus: (article: Article) => Promise<void>;
}

export const ArticleEditor: React.FC<ArticleEditorProps> = ({
  articles,
  categories,
  cpaOffers,
  onSaveArticle,
  onDeleteArticle,
  onToggleStatus
}) => {
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateNew = () => {
    setEditingArticle({
      title: '',
      slug: '',
      summary: '',
      content: '',
      category: categories[0]?.name || 'Mobile Games',
      tags: ['Gaming', 'Mobile'],
      cover_image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
      meta_title: '',
      meta_description: '',
      status: 'draft',
      cpa_offer_id: cpaOffers[0]?.id || ''
    });
  };

  const handleTitleChange = (newTitle: string) => {
    if (!editingArticle) return;
    const generatedSlug = newTitle
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    setEditingArticle(prev => prev ? ({
      ...prev,
      title: newTitle,
      slug: prev.slug ? prev.slug : generatedSlug,
      meta_title: prev.meta_title ? prev.meta_title : `${newTitle} | Nexus Gaming News`
    }) : null);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title || !editingArticle.content) {
      alert('Title and Content are required!');
      return;
    }

    try {
      setIsSubmitting(true);
      await onSaveArticle(editingArticle);
      setEditingArticle(null);
    } catch (err: unknown) {
      alert((err as Error).message || 'Failed to save article.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filtered List
  const filteredList = articles.filter(a => {
    const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
    const matchesSearch = a.title.toLowerCase().includes(filterQuery.toLowerCase()) || 
                          a.tags.some(t => t.toLowerCase().includes(filterQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div id="article-manager-view" className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileEdit className="w-5 h-5 text-indigo-500" /> Article & Editorial Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Publish SEO optimized blog posts, attach CPA offers, and manage draft workflow.
          </p>
        </div>

        {!editingArticle && (
          <button
            onClick={handleCreateNew}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Create New Article
          </button>
        )}
      </div>

      {/* Editor Form View */}
      {editingArticle ? (
        <form onSubmit={handleSubmitForm} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-5 shadow-lg">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setEditingArticle(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Articles Table
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Publication Status:</span>
              <button
                type="button"
                onClick={() => setEditingArticle(prev => prev ? ({ ...prev, status: prev.status === 'published' ? 'draft' : 'published' }) : null)}
                className={`text-xs font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  editingArticle.status === 'published'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-amber-500 text-slate-950'
                }`}
              >
                {editingArticle.status === 'published' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                {editingArticle.status?.toUpperCase()}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Article Title *</label>
              <input 
                type="text"
                required
                value={editingArticle.title || ''}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Top 10 Mobile Games Coming in 2026"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">URL Slug (Friendly ID) *</label>
              <input 
                type="text"
                required
                value={editingArticle.slug || ''}
                onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, slug: e.target.value }) : null)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-mono text-indigo-600 dark:text-indigo-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select
                value={editingArticle.category || 'Mobile Games'}
                onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, category: e.target.value }) : null)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 dark:text-white"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Attached CPA Offer (Monetization)</label>
              <select
                value={editingArticle.cpa_offer_id || ''}
                onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, cpa_offer_id: e.target.value }) : null)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-amber-600 dark:text-amber-400"
              >
                <option value="">-- No CPA Offer --</option>
                {cpaOffers.map(o => (
                  <option key={o.id} value={o.id}>{o.name} (${o.payout.toFixed(2)})</option>
                ))}
              </select>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Cover Image URL</label>
              <input 
                type="url"
                value={editingArticle.cover_image || ''}
                onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, cover_image: e.target.value }) : null)}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">SEO Focus Keywords (الكلمات المفتاحية)</label>
              <input 
                type="text"
                value={editingArticle.meta_keywords || ''}
                onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, meta_keywords: e.target.value }) : null)}
                placeholder="العاب موبايل, ببجي, فري فاير, تحميل مباشر, 2026"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white font-mono"
              />
            </div>
          </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Meta Description / Summary (SEO)</label>
            <textarea 
              rows={2}
              value={editingArticle.summary || ''}
              onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, summary: e.target.value, meta_description: e.target.value }) : null)}
              placeholder="Search engine meta description snippet..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Article Body Content (Markdown Supported) *</label>
            <textarea 
              rows={12}
              required
              value={editingArticle.content || ''}
              onChange={(e) => setEditingArticle(prev => prev ? ({ ...prev, content: e.target.value }) : null)}
              placeholder="Use ## for H2 section titles, ### for H3 titles, and - for bullet lists..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-xs font-mono text-slate-900 dark:text-slate-100 leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setEditingArticle(null)}
              className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs py-2.5 px-6 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {isSubmitting ? 'Saving...' : 'Save Article'}
            </button>
          </div>
        </form>
      ) : (
        /* Articles Table View */
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
          
          {/* Controls Bar */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Search className="w-4 h-4 text-slate-400" />
              <input 
                type="text"
                placeholder="Filter by title or tag..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-400 font-medium">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white"
              >
                <option value="All">All Categories</option>
                {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-700">
                <tr>
                  <th className="p-3.5">Article</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Monetization</th>
                  <th className="p-3.5">Views</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
                {filteredList.map(art => {
                  const linkedCpa = cpaOffers.find(c => c.id === art.cpa_offer_id);
                  return (
                    <tr key={art.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                      <td className="p-3.5 max-w-xs">
                        <div className="flex items-center gap-3">
                          <img 
                            src={art.cover_image} 
                            alt="" 
                            className="w-10 h-10 object-cover rounded-lg flex-shrink-0 border border-slate-200 dark:border-slate-700"
                          />
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white line-clamp-1 block">
                              {art.title}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              /{art.slug}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className="bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold px-2 py-0.5 rounded">
                          {art.category}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <button
                          onClick={() => onToggleStatus(art)}
                          className={`font-extrabold text-[10px] px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1 transition-transform active:scale-95 ${
                            art.status === 'published'
                              ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                              : 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {art.status === 'published' ? <CheckCircle2 className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                          {art.status}
                        </button>
                      </td>

                      <td className="p-3.5">
                        {linkedCpa ? (
                          <span className="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-[10px] px-2 py-0.5 rounded flex items-center gap-1 w-max">
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            {linkedCpa.name.split('-')[0]} (${linkedCpa.payout.toFixed(2)})
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[10px]">None</span>
                        )}
                      </td>

                      <td className="p-3.5 font-bold text-slate-700 dark:text-slate-300">
                        {art.views.toLocaleString()}
                      </td>

                      <td className="p-3.5 text-right space-x-2">
                        <button
                          onClick={() => setEditingArticle(art)}
                          className="p-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-indigo-500 rounded-lg transition-colors"
                          title="Edit Article"
                        >
                          <FileEdit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete article "${art.title}"?`)) onDeleteArticle(art.id);
                          }}
                          className="p-1.5 bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white rounded-lg transition-colors"
                          title="Delete Article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

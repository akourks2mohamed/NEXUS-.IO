import React, { useState } from 'react';
import { CpaOffer } from '../../types';
import { 
  Gift, Plus, Trash2, ExternalLink, MousePointerClick, 
  DollarSign, CheckCircle2, ShieldAlert, Sparkles 
} from 'lucide-react';

interface CpaManagerProps {
  cpaOffers: CpaOffer[];
  onSaveOffer: (offer: Partial<CpaOffer>) => Promise<void>;
  onDeleteOffer: (id: string) => Promise<void>;
}

export const CpaManager: React.FC<CpaManagerProps> = ({
  cpaOffers,
  onSaveOffer,
  onDeleteOffer
}) => {
  const [editingOffer, setEditingOffer] = useState<Partial<CpaOffer> | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateNew = () => {
    setEditingOffer({
      name: '',
      target_url: 'https://',
      payout: 2.50,
      category: 'Mobile Games',
      badge_text: 'LIMITED DEAL',
      description: '',
      active: true,
      conversion_rate: 15.0
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOffer || !editingOffer.name || !editingOffer.target_url) {
      alert('Offer Name and Target URL are required.');
      return;
    }

    try {
      setIsSubmitting(true);
      await onSaveOffer(editingOffer);
      setEditingOffer(null);
    } catch (err: unknown) {
      alert((err as Error).message || 'Failed to save offer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="cpa-manager-view" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-500" /> CPA Offer Link Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Create tracking offers, set payout rates, and test internal <code className="text-amber-500 font-mono">/go/:offer_id</code> redirect controllers.
          </p>
        </div>

        {!editingOffer && (
          <button
            onClick={handleCreateNew}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs py-2.5 px-4 rounded-xl shadow transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add New CPA Offer
          </button>
        )}
      </div>

      {/* Editor Modal/Form */}
      {editingOffer ? (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-lg">
          <h3 className="text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-700">
            {editingOffer.id ? 'Edit CPA Offer' : 'Add New CPA Offer'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Offer Name *</label>
              <input 
                type="text"
                required
                value={editingOffer.name || ''}
                onChange={(e) => setEditingOffer(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                placeholder="e.g. Raid Shadow Legends Free Epic Pack"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Target CPA Destination URL *</label>
              <input 
                type="url"
                required
                value={editingOffer.target_url || ''}
                onChange={(e) => setEditingOffer(prev => prev ? ({ ...prev, target_url: e.target.value }) : null)}
                placeholder="https://affiliate-network.com/click?id=123"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-indigo-600 dark:text-indigo-400 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Payout ($ USD per conversion)</label>
              <input 
                type="number"
                step="0.10"
                value={editingOffer.payout || 1.0}
                onChange={(e) => setEditingOffer(prev => prev ? ({ ...prev, payout: parseFloat(e.target.value) || 0 }) : null)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-bold text-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Badge Text</label>
              <input 
                type="text"
                value={editingOffer.badge_text || ''}
                onChange={(e) => setEditingOffer(prev => prev ? ({ ...prev, badge_text: e.target.value }) : null)}
                placeholder="EXCLUSIVE DEAL"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <input 
                type="text"
                value={editingOffer.category || 'Mobile Games'}
                onChange={(e) => setEditingOffer(prev => prev ? ({ ...prev, category: e.target.value }) : null)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Offer Description / Pitch</label>
            <textarea 
              rows={2}
              value={editingOffer.description || ''}
              onChange={(e) => setEditingOffer(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setEditingOffer(null)}
              className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs py-2 px-5 rounded-xl shadow transition-all"
            >
              {isSubmitting ? 'Saving...' : 'Save Offer'}
            </button>
          </div>
        </form>
      ) : null}

      {/* Offers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cpaOffers.map(offer => (
          <div 
            key={offer.id}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm hover:border-indigo-500/50 transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="bg-amber-400/20 text-amber-600 dark:text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" /> {offer.badge_text || 'ACTIVE OFFER'}
                </span>
                <span className="text-emerald-500 font-extrabold text-sm flex items-center gap-0.5">
                  <DollarSign className="w-4 h-4" /> {offer.payout.toFixed(2)} / conversion
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                {offer.name}
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                {offer.description}
              </p>

              <div className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2">
                <span className="truncate">Internal Route: /go/{offer.id}</span>
                <a 
                  href={`/go/${offer.id}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-indigo-500 hover:underline font-bold flex items-center gap-1 flex-shrink-0"
                >
                  Test Redirect <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                <MousePointerClick className="w-3.5 h-3.5 text-amber-500" /> {offer.total_clicks} Tracked Clicks
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditingOffer(offer)}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-lg text-[11px]"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete offer "${offer.name}"?`)) onDeleteOffer(offer.id);
                  }}
                  className="p-1 text-rose-500 hover:text-rose-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

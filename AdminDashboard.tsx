import React from 'react';
import { AnalyticsData } from '../../types';
import { 
  FileText, CheckCircle2, FileEdit, MousePointerClick, 
  DollarSign, TrendingUp, Sparkles, Activity, ShieldCheck, Cpu 
} from 'lucide-react';

interface AdminDashboardProps {
  analytics: AnalyticsData | null;
  onNavigate: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ analytics, onNavigate }) => {
  if (!analytics) {
    return <div className="p-8 text-center text-slate-500">Loading analytics data...</div>;
  }

  return (
    <div id="admin-dashboard-view" className="space-y-6">
      
      {/* Devise Admin Status Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-black text-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-lg text-white">Devise Admin Dashboard</h2>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                AUTHENTICATED
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Welcome back, super_admin@gamingnews.com • Managing SEO articles, CPA link redirects, and n8n webhooks.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => onNavigate('editor')}
            className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow flex items-center justify-center gap-1.5"
          >
            <FileEdit className="w-4 h-4" /> New Article
          </button>
          <button
            onClick={() => onNavigate('n8n')}
            className="flex-1 md:flex-none bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5"
          >
            <Cpu className="w-4 h-4 text-amber-400" /> n8n Webhook
          </button>
        </div>
      </div>

      {/* Analytics KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Articles */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Articles
            </span>
            <div className="p-2 bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {analytics.total_articles}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-2">
            <span className="text-emerald-500 font-bold flex items-center gap-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> {analytics.published_articles} Published
            </span>
            <span>•</span>
            <span className="text-amber-500 font-bold">
              {analytics.draft_articles} Drafts
            </span>
          </div>
        </div>

        {/* Total CPA Clicks */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              CPA Offer Clicks
            </span>
            <div className="p-2 bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-xl">
              <MousePointerClick className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {analytics.total_clicks.toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Tracked via internal <code className="text-amber-500 font-mono">/go/:offer_id</code>
          </p>
        </div>

        {/* Est. Revenue */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Est. CPA Revenue
            </span>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            ${analytics.total_payout_est.toFixed(2)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Based on active offer conversion payouts
          </p>
        </div>

        {/* n8n Auto Status */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              n8n API Status
            </span>
            <div className="p-2 bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 rounded-xl">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            ACTIVE WEBHOOK
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Endpoint: <code className="text-indigo-400 font-mono">/api/v1/articles</code>
          </p>
        </div>
      </div>

      {/* Top Performing CPA Offers & Recent Clicks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Offers Table */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-500" /> Top Performing CPA Offers
            </h3>
            <button 
              onClick={() => onNavigate('cpa')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Manage Offers →
            </button>
          </div>

          <div className="space-y-3">
            {analytics.top_offers.map((offer, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                    {offer.name}
                  </h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    Payout: ${offer.payout.toFixed(2)} per conversion
                  </span>
                </div>

                <div className="text-right">
                  <span className="font-black text-sm text-amber-500 block">
                    {offer.clicks} Clicks
                  </span>
                  <span className="text-[10px] text-emerald-500 font-semibold">
                    ~${(offer.clicks * offer.payout * 0.15).toFixed(2)} est.
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Click Stream Log */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" /> Recent Click Logs (/go/:id)
            </h3>
            <button 
              onClick={() => onNavigate('analytics')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View All Logs →
            </button>
          </div>

          <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
            {analytics.recent_clicks.map(log => (
              <div 
                key={log.id}
                className="p-2.5 bg-slate-50 dark:bg-slate-700/40 rounded-xl text-xs flex items-center justify-between border border-slate-100 dark:border-slate-700/60"
              >
                <div className="min-w-0 flex-1 pr-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100 block truncate">
                    {log.offer_name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    IP: {log.ip_address}
                  </span>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] text-slate-400 block">
                    {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-extrabold px-1.5 py-0.5 rounded">
                    HTTP 302
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

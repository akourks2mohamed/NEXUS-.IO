import React, { useState } from 'react';
import { AnalyticsData } from '../../types';
import { MousePointerClick, ExternalLink, ShieldCheck, Activity, Search } from 'lucide-react';

interface ClickAnalyticsProps {
  analytics: AnalyticsData | null;
  onRefresh: () => void;
}

export const ClickAnalytics: React.FC<ClickAnalyticsProps> = ({ analytics, onRefresh }) => {
  const [ipFilter, setIpFilter] = useState('');
  const [testResult, setTestResult] = useState<string | null>(null);

  if (!analytics) {
    return <div className="p-8 text-center text-slate-500">Loading click logs...</div>;
  }

  const logs = analytics.recent_clicks.filter(l => 
    l.offer_name.toLowerCase().includes(ipFilter.toLowerCase()) || 
    l.ip_address.includes(ipFilter) ||
    l.user_agent.toLowerCase().includes(ipFilter.toLowerCase())
  );

  const handleTestRedirect = async (offerId: string) => {
    try {
      const res = await fetch(`/go/${offerId}`, { headers: { 'Accept': 'application/json' } });
      const data = await res.json();
      setTestResult(`✅ Click logged successfully! IP: ${data.tracked_ip} -> Redirecting to: ${data.redirect_url}`);
      onRefresh();
    } catch (err: unknown) {
      setTestResult(`❌ Redirect test failed: ${(err as Error).message}`);
    }
  };

  return (
    <div id="click-analytics-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MousePointerClick className="w-5 h-5 text-amber-500" /> CPA Click Analytics & Visitor Audit Log
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time tracking of IP addresses, user agents, timestamps, and HTTP 302 redirects executed via <code className="text-amber-500 font-mono">/go/:offer_id</code>.
          </p>
        </div>

        <button
          onClick={onRefresh}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-4 rounded-xl shadow flex items-center gap-1.5"
        >
          <Activity className="w-4 h-4" /> Refresh Live Stream
        </button>
      </div>

      {testResult && (
        <div className="p-3 bg-slate-900 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-mono">
          {testResult}
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase block mb-1">
            Total Click Events Logged
          </span>
          <span className="text-2xl font-black text-slate-900 dark:text-white">
            {analytics.total_clicks}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase block mb-1">
            Active Monetized Offers
          </span>
          <span className="text-2xl font-black text-amber-500">
            {analytics.top_offers.length}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase block mb-1">
            Tracking Controller Status
          </span>
          <span className="text-xs font-black text-emerald-500 flex items-center gap-1 mt-2">
            <ShieldCheck className="w-4 h-4" /> HTTP 302 REDIRECT READY
          </span>
        </div>
      </div>

      {/* Log Table */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
        
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search logs by IP, offer name, or user agent..."
            value={ipFilter}
            onChange={(e) => setIpFilter(e.target.value)}
            className="w-full sm:w-80 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="p-3.5">Timestamp</th>
                <th className="p-3.5">CPA Offer</th>
                <th className="p-3.5">Visitor IP Address</th>
                <th className="p-3.5">User Agent Device</th>
                <th className="p-3.5 text-right">Test Direct</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 font-mono">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                  <td className="p-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {new Date(log.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'medium' })}
                  </td>
                  <td className="p-3.5 font-bold text-amber-600 dark:text-amber-400 max-w-xs truncate font-sans">
                    {log.offer_name}
                  </td>
                  <td className="p-3.5 text-indigo-600 dark:text-indigo-400 font-bold">
                    {log.ip_address}
                  </td>
                  <td className="p-3.5 text-slate-600 dark:text-slate-300 max-w-xs truncate text-[11px]">
                    {log.user_agent}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => handleTestRedirect(log.offer_id)}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans font-bold text-[10px] rounded-md shadow inline-flex items-center gap-1"
                    >
                      Trigger /go/{log.offer_id} <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

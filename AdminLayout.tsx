import React, { useState } from 'react';
import { AnalyticsData, Article, Category, CpaOffer, AdConfig, SiteSettings } from '../../types';
import { AdminDashboard } from './AdminDashboard';
import { ArticleEditor } from './ArticleEditor';
import { CpaManager } from './CpaManager';
import { ClickAnalytics } from './ClickAnalytics';
import { AdManager } from './AdManager';
import { SiteSettingsManager } from './SiteSettingsManager';
import { N8nWebhookDoc } from './N8nWebhookDoc';
import { RailsGuideViewer } from './RailsGuideViewer';
import { 
  LayoutDashboard, FileText, Gift, MousePointerClick, 
  Cpu, Terminal, ArrowLeft, ShieldCheck, Layout, Settings 
} from 'lucide-react';

interface AdminLayoutProps {
  analytics: AnalyticsData | null;
  articles: Article[];
  categories: Category[];
  cpaOffers: CpaOffer[];
  ads: AdConfig[];
  siteSettings: SiteSettings;
  onRefreshData: () => void;
  onSaveArticle: (art: Partial<Article>) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onToggleStatus: (art: Article) => Promise<void>;
  onSaveCpaOffer: (offer: Partial<CpaOffer>) => Promise<void>;
  onDeleteCpaOffer: (id: string) => Promise<void>;
  onSaveAd: (ad: Partial<AdConfig>) => Promise<void>;
  onDeleteAd: (id: string) => Promise<void>;
  onSaveSettings: (settings: Partial<SiteSettings> & { admin_password?: string }) => Promise<void>;
  onCloseAdmin: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  analytics,
  articles,
  categories,
  cpaOffers,
  ads,
  siteSettings,
  onRefreshData,
  onSaveArticle,
  onDeleteArticle,
  onToggleStatus,
  onSaveCpaOffer,
  onDeleteCpaOffer,
  onSaveAd,
  onDeleteAd,
  onSaveSettings,
  onCloseAdmin
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'editor' | 'cpa' | 'ads' | 'settings' | 'analytics' | 'n8n' | 'rails'>('dashboard');

  return (
    <div id="admin-panel-shell" className="min-h-screen bg-slate-950 text-slate-100 transition-colors pb-12">
      
      {/* Admin Topbar */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center font-black">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-wide text-white block leading-tight">
                NEXUS ADMIN PANEL
              </span>
              <span className="text-[10px] text-orange-400 font-mono block">
                Protected CMS & Ads Controller
              </span>
            </div>
          </div>

          <button
            onClick={onCloseAdmin}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 px-3.5 rounded-xl border border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> العودة للموقع (Exit Admin)
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto scrollbar-none pb-2 pt-1 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'dashboard'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> نظرة عامة
          </button>

          <button
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'editor'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" /> المقالات ({articles.length})
          </button>

          <button
            onClick={() => setActiveTab('ads')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'ads'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layout className="w-4 h-4" /> إدار الإعلانات ({ads.length})
          </button>

          <button
            onClick={() => setActiveTab('cpa')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'cpa'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Gift className="w-4 h-4" /> العروض والروابط ({cpaOffers.length})
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'settings'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Settings className="w-4 h-4" /> إحصائيات جوجل والإعدادات
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <MousePointerClick className="w-4 h-4" /> سجل النقرات
          </button>

          <button
            onClick={() => setActiveTab('n8n')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'n8n'
                ? 'bg-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Cpu className="w-4 h-4" /> الربط الآلي (n8n API)
          </button>
        </div>
      </header>

      {/* Main Admin Content Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <AdminDashboard analytics={analytics} onNavigate={(tab) => setActiveTab(tab as any)} />
        )}

        {activeTab === 'editor' && (
          <ArticleEditor 
            articles={articles}
            categories={categories}
            cpaOffers={cpaOffers}
            onSaveArticle={onSaveArticle}
            onDeleteArticle={onDeleteArticle}
            onToggleStatus={onToggleStatus}
          />
        )}

        {activeTab === 'ads' && (
          <AdManager 
            ads={ads}
            onSaveAd={onSaveAd}
            onDeleteAd={onDeleteAd}
          />
        )}

        {activeTab === 'cpa' && (
          <CpaManager 
            cpaOffers={cpaOffers}
            onSaveOffer={onSaveCpaOffer}
            onDeleteOffer={onDeleteCpaOffer}
          />
        )}

        {activeTab === 'settings' && (
          <SiteSettingsManager
            settings={siteSettings}
            onSaveSettings={onSaveSettings}
          />
        )}

        {activeTab === 'analytics' && (
          <ClickAnalytics analytics={analytics} onRefresh={onRefreshData} />
        )}

        {activeTab === 'n8n' && (
          <N8nWebhookDoc />
        )}

        {activeTab === 'rails' && (
          <RailsGuideViewer />
        )}
      </main>

    </div>
  );
};

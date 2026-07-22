import React, { useState, useEffect } from 'react';
import { Article, Category, CpaOffer, AnalyticsData, AdConfig, SiteSettings } from './types';
import { 
  fetchArticles, fetchArticleBySlug, fetchCpaOffers, fetchCategories, 
  fetchAnalytics, updateArticle, deleteArticle, createArticle, 
  createCpaOffer, updateCpaOffer, deleteCpaOffer,
  fetchSiteSettings, saveSiteSettings, fetchAds, saveAd, deleteAd
} from './services/api';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArticleCard } from './components/ArticleCard';
import { ArticleView } from './components/ArticleView';
import { Sidebar } from './components/Sidebar';
import { AdminLayout } from './components/Admin/AdminLayout';
import { SeoMetaHead } from './components/SeoMetaHead';
import { AdBlockDetector } from './components/AdBlockDetector';
import { InterstitialLanding } from './components/InterstitialLanding';
import { AdminLoginModal } from './components/AdminLoginModal';
import { LegalPagesModal } from './components/LegalPagesModal';
import { Search, Flame } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cpaOffers, setCpaOffers] = useState<CpaOffer[]>([]);
  const [ads, setAds] = useState<AdConfig[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    ga_id: '',
    social_links: {},
    adblock_protection: true,
    landing_countdown_seconds: 10
  });
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedArticleCpa, setSelectedArticleCpa] = useState<CpaOffer | null>(null);

  // State for Interstitial 10-second download landing
  const [interstitialOffer, setInterstitialOffer] = useState<CpaOffer | null>(null);

  // Legal Modal State (privacy | terms | null)
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  // Admin access state
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize Dark Mode class on html tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Dynamically inject Google Analytics script when ga_id is set
  useEffect(() => {
    if (siteSettings.ga_id && siteSettings.ga_id.startsWith('G-')) {
      const existingScript = document.getElementById('ga-script');
      if (!existingScript) {
        const script1 = document.createElement('script');
        script1.id = 'ga-script';
        script1.async = true;
        script1.src = `https://www.googletagmanager.com/gtag/js?id=${siteSettings.ga_id}`;
        document.head.appendChild(script1);

        const script2 = document.createElement('script');
        script2.id = 'ga-gtag-init';
        script2.innerHTML = `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${siteSettings.ga_id}');
        `;
        document.head.appendChild(script2);
      }
    }
  }, [siteSettings.ga_id]);

  // Load initial data from backend API
  const loadData = async () => {
    try {
      setLoading(true);
      const [artData, catData, cpaData, analyticsData, settingsData, adsData] = await Promise.all([
        fetchArticles({ status: isAdminOpen ? undefined : 'published' }),
        fetchCategories(),
        fetchCpaOffers(),
        fetchAnalytics(),
        fetchSiteSettings(),
        fetchAds()
      ]);

      setArticles(artData);
      setCategories(catData);
      setCpaOffers(cpaData);
      setAnalytics(analyticsData);
      setSiteSettings(settingsData);
      setAds(adsData);
    } catch (err) {
      console.error('Failed to load blog data from API:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [isAdminOpen]);

  // Handle selecting an article to read
  const handleSelectArticle = async (art: Article) => {
    try {
      const data = await fetchArticleBySlug(art.slug);
      setSelectedArticle(data.article);
      setSelectedArticleCpa(data.cpa_offer);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Error fetching article detail:', err);
      setSelectedArticle(art);
      const matchedOffer = cpaOffers.find(c => c.id === art.cpa_offer_id) || null;
      setSelectedArticleCpa(matchedOffer);
    }
  };

  // Article Admin Operations
  const handleSaveArticle = async (payload: Partial<Article>) => {
    if (payload.id) {
      await updateArticle(payload.id, payload);
    } else {
      await createArticle(payload);
    }
    await loadData();
  };

  const handleDeleteArticle = async (id: string) => {
    await deleteArticle(id);
    if (selectedArticle?.id === id) setSelectedArticle(null);
    await loadData();
  };

  const handleToggleStatus = async (art: Article) => {
    const nextStatus = art.status === 'published' ? 'draft' : 'published';
    await updateArticle(art.id, { status: nextStatus });
    await loadData();
  };

  // CPA Admin Operations
  const handleSaveCpaOffer = async (payload: Partial<CpaOffer>) => {
    if (payload.id) {
      await updateCpaOffer(payload.id, payload);
    } else {
      await createCpaOffer(payload);
    }
    await loadData();
  };

  const handleDeleteCpaOffer = async (id: string) => {
    await deleteCpaOffer(id);
    await loadData();
  };

  // Ads Admin Operations
  const handleSaveAd = async (payload: Partial<AdConfig>) => {
    await saveAd(payload);
    await loadData();
  };

  const handleDeleteAd = async (id: string) => {
    await deleteAd(id);
    await loadData();
  };

  // Site Settings Admin Operations
  const handleSaveSettings = async (payload: Partial<SiteSettings> & { admin_password?: string }) => {
    const updated = await saveSiteSettings(payload);
    setSiteSettings(updated);
    await loadData();
  };

  // Filtered Articles for Homepage Grid
  const filteredArticles = articles.filter(a => {
    const matchesCat = activeCategory === 'All' || a.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = searchQuery.trim() === '' || 
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // In public mode, only show published articles
    const matchesStatus = isAdminOpen || a.status === 'published';

    return matchesCat && matchesSearch && matchesStatus;
  });

  const featuredArticle = filteredArticles[0] || null;
  const remainingArticles = filteredArticles.slice(1);

  if (isAdminOpen) {
    return (
      <AdminLayout 
        analytics={analytics}
        articles={articles}
        categories={categories}
        cpaOffers={cpaOffers}
        ads={ads}
        siteSettings={siteSettings}
        onRefreshData={loadData}
        onSaveArticle={handleSaveArticle}
        onDeleteArticle={handleDeleteArticle}
        onToggleStatus={handleToggleStatus}
        onSaveCpaOffer={handleSaveCpaOffer}
        onDeleteCpaOffer={handleDeleteCpaOffer}
        onSaveAd={handleSaveAd}
        onDeleteAd={handleDeleteAd}
        onSaveSettings={handleSaveSettings}
        onCloseAdmin={() => setIsAdminOpen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col font-sans">
      
      {/* Anti-AdBlock Detector Overlay */}
      <AdBlockDetector enabled={siteSettings.adblock_protection} />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccess={() => setIsAdminOpen(true)}
      />

      {/* Legal Pages Modal (Privacy Policy & Terms of Service) */}
      <LegalPagesModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Global SEO Meta Head for Homepage */}
      {!selectedArticle && !interstitialOffer && (
        <SeoMetaHead 
          title="NEXUS Gaming & Mobile Apps Magazine | Reviews & Downloads"
          description="Latest iOS & Android gaming news, emulator benchmarks, high graphics game reviews, and verified app downloads."
          ogImage="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
          type="website"
        />
      )}

      {/* Top Navigation */}
      <Navbar 
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setSelectedArticle(null);
          setInterstitialOffer(null);
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setSelectedArticle(null);
          setInterstitialOffer(null);
        }}
        socialLinks={siteSettings.social_links}
      />

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Interstitial Landing View (10-second Download Gateway) */}
        {interstitialOffer ? (
          <InterstitialLanding
            offer={interstitialOffer}
            ads={ads}
            countdownDuration={siteSettings.landing_countdown_seconds}
            onBack={() => setInterstitialOffer(null)}
          />
        ) : selectedArticle ? (
          /* Article Reader View */
          <ArticleView 
            article={selectedArticle}
            cpaOffer={selectedArticleCpa}
            ads={ads}
            onBack={() => setSelectedArticle(null)}
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              setSelectedArticle(null);
            }}
            onOfferClick={(offer) => setInterstitialOffer(offer)}
          />
        ) : (
          /* Blog Feed View */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Feed Column (2 cols wide) */}
            <main className="lg:col-span-2 space-y-8">
              
              {/* Category Filter Title Banner */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-orange-600/20 text-orange-600 dark:text-orange-400 text-[10px] font-bold uppercase tracking-widest rounded border border-orange-500/30">
                      EDITORIAL ARTICLES
                    </span>
                    <span className="text-[10px] text-slate-500 uppercase font-mono">
                      Real-time Feed
                    </span>
                  </div>
                  <h1 className="text-xl md:text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500" />
                    {activeCategory === 'All' ? 'Latest Gaming News & Mobile Guides' : `${activeCategory} Feed`}
                  </h1>
                </div>

                <span className="bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-orange-600 dark:text-orange-400 text-xs font-mono font-bold px-3 py-1 rounded">
                  {filteredArticles.length} ARTICLES
                </span>
              </div>

              {/* Featured Hero Cover Article */}
              {featuredArticle && !searchQuery && activeCategory === 'All' && (
                <div 
                  onClick={() => handleSelectArticle(featuredArticle)}
                  className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl cursor-pointer hover:border-orange-500/60 transition-all duration-300"
                >
                  <div className="aspect-[21/9] w-full overflow-hidden relative">
                    <img 
                      src={featuredArticle.cover_image} 
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="bg-orange-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                        COVER STORY
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono uppercase">
                        {featuredArticle.category} • {featuredArticle.read_time}
                      </span>
                    </div>

                    <h2 className="text-2xl md:text-4xl font-black text-white leading-tight tracking-tight italic group-hover:text-orange-400 transition-colors">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-xs md:text-sm text-slate-300 line-clamp-2 leading-relaxed font-medium">
                      {featuredArticle.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* Articles Grid */}
              {loading ? (
                <div className="py-16 text-center text-slate-500 animate-pulse font-mono">
                  Loading articles...
                </div>
              ) : filteredArticles.length === 0 ? (
                <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
                  <Search className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-3" />
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">No articles found</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">Try clearing your search query or selecting another category.</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                    className="bg-orange-600 text-white font-bold text-xs py-2 px-4 rounded-xl"
                  >
                    Reset Search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {(activeCategory === 'All' && !searchQuery ? remainingArticles : filteredArticles).map(article => {
                    const matchedCpa = cpaOffers.find(c => c.id === article.cpa_offer_id);
                    return (
                      <ArticleCard 
                        key={article.id}
                        article={article}
                        cpaOffer={matchedCpa}
                        onSelectArticle={handleSelectArticle}
                      />
                    );
                  })}
                </div>
              )}

            </main>

            {/* Sidebar Column */}
            <Sidebar 
              cpaOffers={cpaOffers}
              popularArticles={articles}
              categories={categories}
              activeCategory={activeCategory}
              ads={ads}
              onSelectCategory={(cat) => {
                setActiveCategory(cat);
                setSelectedArticle(null);
              }}
              onSelectArticle={handleSelectArticle}
              onOfferClick={(offer) => setInterstitialOffer(offer)}
            />

          </div>
        )}

      </div>

      {/* Footer */}
      <Footer 
        categories={categories} 
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setSelectedArticle(null);
          setInterstitialOffer(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        socialLinks={siteSettings.social_links}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        onOpenLegalModal={(type) => setLegalModalType(type)}
      />

    </div>
  );
}

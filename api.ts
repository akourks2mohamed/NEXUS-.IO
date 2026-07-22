import { Article, Category, CpaOffer, AnalyticsData, AdConfig, SiteSettings } from '../types';

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const res = await fetch('/api/v1/site-settings');
    if (!res.ok) throw new Error('Failed to fetch settings');
    const data = await res.json();
    return data.settings;
  } catch (err) {
    return {
      site_name: 'NEXUS GAMING',
      ga_id: 'G-XXXXXXXXXX',
      admin_password_hash: 'admin123',
      social_links: {
        tiktok: 'https://tiktok.com/@nexusgaming',
        instagram: 'https://instagram.com/nexusgaming_official',
        facebook: 'https://facebook.com/nexusgamingnews',
        telegram: 'https://t.me/nexusgaming_news'
      },
      adblock_protection: true,
      landing_countdown_seconds: 10
    };
  }
}

export async function updateSiteSettings(payload: Partial<SiteSettings> & { admin_password?: string }): Promise<SiteSettings> {
  const res = await fetch('/api/v1/site-settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update settings');
  return data.settings;
}

export const saveSiteSettings = updateSiteSettings;

export async function verifyAdminPassword(password: string): Promise<boolean> {
  try {
    const res = await fetch('/api/v1/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    const data = await res.json();
    return data.authenticated === true;
  } catch (err) {
    return password === 'admin123';
  }
}

export async function fetchAds(): Promise<AdConfig[]> {
  try {
    const res = await fetch('/api/v1/ads');
    if (!res.ok) throw new Error('Failed to fetch ads');
    const data = await res.json();
    return data.ads;
  } catch (err) {
    return [];
  }
}

export async function saveAd(payload: Partial<AdConfig>): Promise<AdConfig> {
  const res = await fetch('/api/v1/ads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to save ad');
  return data.ad;
}

export async function deleteAd(id: string): Promise<void> {
  const res = await fetch(`/api/v1/ads/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete ad');
}

export async function fetchArticles(params?: { category?: string; search?: string; tag?: string; status?: string }): Promise<Article[]> {
  const query = new URLSearchParams();
  if (params?.category) query.append('category', params.category);
  if (params?.search) query.append('search', params.search);
  if (params?.tag) query.append('tag', params.tag);
  if (params?.status) query.append('status', params.status);

  const res = await fetch(`/api/v1/articles?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch articles');
  const data = await res.json();
  return data.articles;
}

export async function fetchArticleBySlug(slug: string): Promise<{ article: Article; cpa_offer: CpaOffer | null }> {
  const res = await fetch(`/api/v1/articles/${slug}`);
  if (!res.ok) throw new Error('Article not found');
  return await res.json();
}

export async function createArticle(payload: Partial<Article>, apiToken?: string): Promise<Article> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiToken) {
    headers['Authorization'] = `Bearer ${apiToken}`;
  }

  const res = await fetch('/api/v1/articles', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create article');
  return data.article;
}

export async function updateArticle(id: string, payload: Partial<Article>): Promise<Article> {
  const res = await fetch(`/api/v1/articles/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update article');
  return data.article;
}

export async function deleteArticle(id: string): Promise<void> {
  const res = await fetch(`/api/v1/articles/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete article');
}

export async function fetchCpaOffers(): Promise<CpaOffer[]> {
  const res = await fetch('/api/v1/cpa-offers');
  if (!res.ok) throw new Error('Failed to fetch CPA offers');
  const data = await res.json();
  return data.cpa_offers;
}

export async function createCpaOffer(payload: Partial<CpaOffer>): Promise<CpaOffer> {
  const res = await fetch('/api/v1/cpa-offers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create CPA offer');
  return data.offer;
}

export async function updateCpaOffer(id: string, payload: Partial<CpaOffer>): Promise<CpaOffer> {
  const res = await fetch(`/api/v1/cpa-offers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update CPA offer');
  return data.offer;
}

export async function deleteCpaOffer(id: string): Promise<void> {
  const res = await fetch(`/api/v1/cpa-offers/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete CPA offer');
}

export async function fetchAnalytics(): Promise<AnalyticsData> {
  const res = await fetch('/api/v1/analytics');
  if (!res.ok) throw new Error('Failed to fetch analytics');
  return await res.json();
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch('/api/v1/categories');
  if (!res.ok) throw new Error('Failed to fetch categories');
  const data = await res.json();
  return data.categories;
}

export async function getApiToken(): Promise<string> {
  const res = await fetch('/api/v1/settings/api-token');
  if (!res.ok) return 'n8n_secret_token_12345';
  const data = await res.json();
  return data.token;
}

export async function updateApiToken(token: string): Promise<string> {
  const res = await fetch('/api/v1/settings/api-token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update API token');
  return data.token;
}

export async function triggerCpaRedirect(offerId: string): Promise<{ redirect_url: string; offer_name: string }> {
  const res = await fetch(`/go/${offerId}`, {
    headers: { 'Accept': 'application/json' }
  });
  if (!res.ok) throw new Error('CPA offer redirect failed');
  return await res.json();
}

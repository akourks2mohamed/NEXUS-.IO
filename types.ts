export interface CpaOffer {
  id: string;
  name: string;
  slug: string;
  target_url: string;
  payout: number;
  category: string;
  badge_text?: string;
  description: string;
  active: boolean;
  total_clicks: number;
  conversion_rate: number;
  created_at: string;
}

export interface ClickLog {
  id: string;
  offer_id: string;
  offer_name: string;
  ip_address: string;
  user_agent: string;
  referrer: string;
  created_at: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string; // Markdown / HTML supported
  category: string;
  tags: string[];
  cover_image: string;
  meta_title: string;
  meta_description: string;
  meta_keywords?: string;
  status: 'draft' | 'published';
  cpa_offer_id?: string;
  views: number;
  published_at: string;
  author: string;
  read_time: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon_name: string;
  description: string;
}

export interface AdConfig {
  id: string;
  title: string;
  location: 'header' | 'sidebar' | 'article_top' | 'article_bottom' | 'landing' | 'footer';
  type: 'code' | 'banner';
  html_code?: string;
  image_url?: string;
  target_url?: string;
  start_date?: string;
  end_date?: string;
  active: boolean;
}

export interface SocialLinks {
  tiktok: string;
  instagram: string;
  facebook: string;
  telegram: string;
  youtube?: string;
  twitter?: string;
}

export interface SiteSettings {
  site_name: string;
  ga_id: string;
  admin_password_hash: string;
  social_links: SocialLinks;
  adblock_protection: boolean;
  landing_countdown_seconds: number;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'super_admin' | 'editor';
  api_token: string;
}

export interface AnalyticsData {
  total_articles: number;
  published_articles: number;
  draft_articles: number;
  total_clicks: number;
  total_payout_est: number;
  top_offers: {
    name: string;
    clicks: number;
    payout: number;
  }[];
  recent_clicks: ClickLog[];
}

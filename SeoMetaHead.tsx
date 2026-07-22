import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  type?: 'website' | 'article';
  author?: string;
  publishedTime?: string;
  tags?: string[];
}

export function SeoMetaHead({
  title,
  description,
  canonicalUrl,
  ogImage = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
  type = 'website',
  author = 'Nexus Gaming News',
  publishedTime,
  tags = []
}: SeoProps) {
  useEffect(() => {
    // Update Title
    document.title = title;

    // Helper to update or create meta tags
    const setMetaTag = (nameAttr: string, keyName: string, contentVal: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${keyName}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, keyName);
        document.head.appendChild(element);
      }
      element.setAttribute('content', contentVal);
    };

    // Standard Meta
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', ['Gaming News', 'Mobile Games', 'App Reviews', ...tags].join(', '));
    setMetaTag('name', 'author', author);

    // OpenGraph
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:site_name', 'Nexus Gaming & Apps News');

    // Twitter
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // Canonical link
    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    // JSON-LD Structured Data Schema for Google News / Articles
    if (type === 'article') {
      const jsonLdScriptId = 'article-json-ld';
      let scriptElem = document.getElementById(jsonLdScriptId);
      if (!scriptElem) {
        scriptElem = document.createElement('script');
        scriptElem.id = jsonLdScriptId;
        scriptElem.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptElem);
      }

      const schemaData = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        'headline': title,
        'description': description,
        'image': [ogImage],
        'datePublished': publishedTime || new Date().toISOString(),
        'dateModified': publishedTime || new Date().toISOString(),
        'author': [{
          '@type': 'Person',
          'name': author
        }],
        'publisher': {
          '@type': 'Organization',
          'name': 'Nexus Gaming & Mobile Apps News',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://images.unsplash.com/photo-1550745165-9bc0b252726f'
          }
        }
      };

      scriptElem.textContent = JSON.stringify(schemaData);
    }
  }, [title, description, canonicalUrl, ogImage, type, author, publishedTime, tags]);

  return null;
}

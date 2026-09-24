import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_TITLE = 'OmniStack — Build Faster. Scale Smarter.';
const DEFAULT_DESC = 'We engineer high-performance web applications, custom software, and intelligent AI automations that transform ambitious ideas into market-leading products.';
const BASE_URL = 'https://omnistack.dev';

export default function SEO({
  title,
  description = DEFAULT_DESC,
  keywords,
  image = `${BASE_URL}/images/hero-reference.png`,
  schema = null,
  type = 'website',
}) {
  const location = useLocation();
  const currentUrl = `${BASE_URL}${location.pathname}`;
  const fullTitle = title ? `${title} | OmniStack` : DEFAULT_TITLE;

  useEffect(() => {
    // 1. Title
    document.title = fullTitle;

    // 2. Helper to set or create meta tag
    const setMeta = (attr, key, content) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta
    setMeta('name', 'description', description);
    if (keywords) setMeta('name', 'keywords', keywords);

    // OpenGraph
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', currentUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', image);

    // Twitter
    setMeta('property', 'twitter:title', fullTitle);
    setMeta('property', 'twitter:description', description);
    setMeta('property', 'twitter:image', image);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // JSON-LD Structured Data
    let schemaScript = document.getElementById('dynamic-page-schema');
    if (schema) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'dynamic-page-schema';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema);
    } else if (schemaScript) {
      schemaScript.remove();
    }
  }, [fullTitle, description, keywords, currentUrl, image, type, schema]);

  return null;
}

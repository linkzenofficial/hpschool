import { useEffect } from 'react';
import { ENV } from '../config/env';

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url) {
  if (!url) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Dynamically updates document title, canonical URL (pointing to ENV.SITE_URL),
 * robots directive, standard meta tags, Open Graph tags, and Twitter Card metadata.
 */
export function useSeo({
  title,
  pageTitle,
  description,
  keywords,
  ogImage,
  robots = DEFAULT_ROBOTS,
} = {}) {
  useEffect(() => {
    const baseTitle = pageTitle || title;
    const fullTitle = baseTitle
      ? `${baseTitle} | ${ENV.SCHOOL_NAME}`
      : `${ENV.SCHOOL_NAME} | ${ENV.ADDRESS}`;

    document.title = fullTitle;

    const rawPath =
      typeof window !== 'undefined' && window.location?.pathname
        ? window.location.pathname
        : '/';
    const normalizedPath = rawPath === ENV.URL_ALIAS ? '/' : rawPath;
    const canonicalUrl = `${ENV.SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('name', 'twitter:title', fullTitle);

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    if (ogImage) {
      const absoluteImg = ogImage.startsWith('http') ? ogImage : `${ENV.SITE_URL}${ogImage}`;
      upsertMeta('property', 'og:image', absoluteImg);
      upsertMeta('name', 'twitter:image', absoluteImg);
    }
  }, [title, pageTitle, description, keywords, ogImage, robots]);
}

/**
 * Injects or updates a named JSON-LD structured data script tag in <head>.
 */
export function useJsonLd(id, schemaObject) {
  useEffect(() => {
    if (!id || !schemaObject) return undefined;
    const scriptId = `jsonld-${id}`;
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaObject);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [id, schemaObject]);
}

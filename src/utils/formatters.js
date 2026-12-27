export function getInitials(name = '', surname = '') {
  const full = `${name || ''} ${surname || ''}`.trim();
  if (!full) return 'HP';
  const parts = full.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatDate(dateStr, options = {}) {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return String(dateStr);
  }
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  });
}

export function stripHtml(html) {
  if (!html) return '';
  if (typeof window !== 'undefined' && 'DOMParser' in window) {
    const doc = new DOMParser().parseFromString(String(html), 'text/html');
    return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  }
  return String(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function truncateText(text, maxLength = 150) {
  const clean = stripHtml(text);
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Basic client-side HTML sanitizer for CMS rich-text fields
 * (descriptions, terms, principal message, marksheet_html).
 */
export function sanitizeHtml(html) {
  if (!html) return '';
  if (typeof window === 'undefined' || !('DOMParser' in window)) {
    return String(html);
  }

  const doc = new DOMParser().parseFromString(String(html), 'text/html');
  const blockedTags = ['script', 'object', 'embed', 'form', 'input', 'textarea', 'button'];
  blockedTags.forEach((tag) => {
    doc.querySelectorAll(tag).forEach((el) => el.remove());
  });

  doc.querySelectorAll('*').forEach((el) => {
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith('on')) {
        el.removeAttribute(attr.name);
      }
      if ((name === 'href' || name === 'src') && val.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
  });

  return doc.body.innerHTML;
}

/**
 * Safely extracts an embed URL from a Google Maps <iframe> snippet or raw URL.
 */
export function extractMapEmbedUrl(mapIframe) {
  if (!mapIframe) return null;
  const trimmed = String(mapIframe).trim();
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  const match = trimmed.match(/src=["']([^"']+)["']/i);
  if (match && match[1]) {
    const src = match[1].trim();
    if (src.startsWith('https://') || src.startsWith('http://') || src.startsWith('//')) {
      return src.startsWith('//') ? `https:${src}` : src;
    }
  }
  return null;
}

export function isValidImageUrl(url) {
  return typeof url === 'string' && url.trim().length > 0 && url.trim().toLowerCase() !== 'null';
}

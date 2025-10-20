export function assetUrl(src: string): string {
  if (!src) return '';

  // Leave external URLs and data URIs untouched
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;

  // In production/staging, we might need to use absolute URLs for CDN or different domains
  const appUrl = import.meta.env.VITE_APP_URL;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

  // For absolute paths (public folder assets)
  if (src.startsWith('/')) {
    // In development, use base URL
    if (import.meta.env.DEV) {
      return `${base}${src}`;
    }
    // In production/staging, ensure proper URL
    // If we have an app URL configured, we can use it for absolute references
    // Otherwise, use the base URL
    return `${base}${src}`;
  }

  // For already-bundled URLs (e.g., imported with ?url) or relative paths, return as-is
  return src;
}

export function bgUrl(src: string): string {
  return `url(${assetUrl(src)})`;
}

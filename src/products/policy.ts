import type { CmsItem } from '../wix/cms/types';

export const profileSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const publicIdPattern = /^[a-z0-9][a-z0-9-]{2,63}$/;

const productPath = /^\/(?:p\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/menu)?|stand\/[a-z0-9]+(?:-[a-z0-9]+)*|contact\/[a-z0-9]+(?:-[a-z0-9]+)*\.vcf)$/;
const demoPaths = new Set(['/perfil-gian', '/menu-demo']);

export function permanentDestination(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw !== raw.trim() || raw.length > 300) return null;
  // Portable redirects use only verified, canonical product paths on this host.
  if (productPath.test(raw) || demoPaths.has(raw)) return raw;
  return null;
}

export function text(value: unknown, limit: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  return value.trim().slice(0, limit) || undefined;
}

export function httpsMedia(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function publication(item: CmsItem | null, defaultIndexable = true) {
  const visibility = item?.visibility;
  const published = item?.active !== false && visibility !== 'unpublished';
  return {
    published,
    listed: published && visibility !== 'unlisted',
    indexable: published && (typeof item?.indexable === 'boolean' ? item.indexable : defaultIndexable),
  };
}

export function selectSeo(item: CmsItem | null, defaults: { title: string; description: string; image?: string }) {
  return {
    title: text(item?.seoTitle, 110) ?? defaults.title,
    description: text(item?.seoDescription, 250) ?? defaults.description,
    image: httpsMedia(item?.seoImage) ?? httpsMedia(defaults.image),
  };
}

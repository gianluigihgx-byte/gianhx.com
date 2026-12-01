import { publication } from '../products/policy';
import { brand } from './brand';
import { queryItems } from '../wix/cms/items';
import type { CmsItem } from '../wix/cms/types';

export const canonicalOrigin = brand.origin;

const siteHosts = new Set([
  new URL(canonicalOrigin).host,
  'headless-sjqidvfgbvl-gianluigighx-140c.wix-site-host.com',
  'headless-sjqidvfgbvl-gianluigihgx-140c.wix-site-host.com',
  'headless-htsxaegguur-gianluigihgx-140c.wix-site-host.com',
  'headless-htsxaegguur-gianluigighx-140c.wix-site-host.com'
]);
export function publicLink(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const u = new URL(value, canonicalOrigin);
    if (!['https:', 'http:'].includes(u.protocol)) return '';
    if (!siteHosts.has(u.host)) return u.href;
    const path = u.pathname.replace(/^\/index\.html$/, '/').replace(/\.html$/, '');
    return path + u.search + u.hash;
  } catch { return ''; }
}
export async function collection(name: 'GHXServices' | 'GHXProjects' | 'Profiles') {
  const items: CmsItem[] = [];
  try {
    let hasNext = true;
    while (hasNext) {
      const page = await queryItems(name, { limit: 100, skip: items.length,
        sort: [{ field: name === 'Profiles' ? 'name' : 'order' }, { field: '_id' }] });
      items.push(...page.items);
      hasNext = page.hasNext && page.items.length > 0;
    }
    const visible = name === 'Profiles'
      ? items.filter(item => item.active && publication(item).listed).sort((a, b) => (Number(a.order ?? 0) || 0) - (Number(b.order ?? 0) || 0))
      : items.filter(item => publication(item).listed);
    return { items: visible, error: false };
  } catch {
    console.error('Collection unavailable', name);
    return { items: [] as CmsItem[], error: true };
  }
}
export function projectGroups(item: CmsItem) {
  const text = String(item.category || '').toLowerCase();
  return [text.includes('web') && 'web', text.includes('nfc') && 'nfc',
    (text.includes('laboratorio') || isDemo(item)) && 'lab'].filter(Boolean).join(' ');
}
export function isDemo(item: CmsItem) {
  if (item.contentKind === 'client') return false;
  if (item.contentKind === 'demo' || item.contentKind === 'lab') return true;
  return /concept|demostr|demo|prototip|experiment/i.test(String(item.status || '') + ' ' + String(item.category || ''));
}

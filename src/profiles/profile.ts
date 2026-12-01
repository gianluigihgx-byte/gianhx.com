// Shared helpers for the digital profiles at /p/<slug> (CMS collection "Profiles").
// Additive layer: the historical templates in src/pages/p/[slug].astro keep their own logic;
// these helpers serve the GHX design, the inline vCard, the QR files and the tolerant lookup.
import { getItemBy, queryItems } from '../wix/cms/items';
import type { CmsItem } from '../wix/cms/types';

/** Public address printed in QR codes and vCards: the site's own domain. */
export const PUBLIC_ORIGIN = 'https://www.gianhx.com';

export const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
export const url = (v: unknown) => {
  try {
    const u = new URL(str(v));
    return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
  } catch {
    return '';
  }
};
export const digits = (v: unknown) => str(v).replace(/\D/g, '');
/** A dialable number: keeps a leading +, otherwise the digits as typed in the CMS. */
export const tel = (v: unknown) => {
  const d = digits(v);
  return d ? `+${d}` : '';
};

/** "Gianluigi Hernández" → "gianluigi-hernandez". */
export function slugify(v: unknown): string {
  return str(v)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** The URL slug of a profile: its Slug field, normalized; from its name when the field is empty. */
export const profileSlug = (p: CmsItem) => slugify(p.slug) || slugify(p.name);
export const profilePath = (p: CmsItem) => `/p/${profileSlug(p)}`;

/**
 * Finds a profile from the /p/<param> segment. The exact Slug match comes first, so every
 * address already delivered resolves exactly as before; only addresses that used to 404
 * (capitals, accents, an empty Slug field) fall through to the normalized comparison.
 */
export async function findProfile(param: string | undefined): Promise<CmsItem | null> {
  const raw = str(param);
  if (!raw) return null;
  const exact = await getItemBy('Profiles', 'slug', raw);
  if (exact) return exact;
  const wanted = slugify(raw);
  if (!wanted) return null;
  if (wanted !== raw) {
    const normalized = await getItemBy('Profiles', 'slug', wanted);
    if (normalized) return normalized;
  }
  for (let skip = 0; skip < 1000; skip += 100) {
    const page = await queryItems('Profiles', { limit: 100, skip });
    const hit = page.items.find((p) => profileSlug(p) === wanted);
    if (hit) return hit;
    if (!page.hasNext || page.items.length === 0) break;
  }
  return null;
}

export function locations(p: CmsItem) {
  return [1, 2, 3, 4]
    .map((n) => ({
      name: str(p[`location${n}Name`]),
      address: str(p[`location${n}Address`]),
      hours: str(p[`location${n}Hours`]),
      phone: tel(p[`location${n}Phone`]),
      phoneLabel: str(p[`location${n}Phone`]),
      map: url(p[`location${n}MapUrl`]),
    }))
    .filter((l) => l.name || l.address || l.hours || l.phone || l.map);
}

export function socials(p: CmsItem) {
  return [
    { label: 'Instagram', href: url(p.instagramUrl) },
    { label: 'Facebook', href: url(p.facebookUrl) },
    { label: 'LinkedIn', href: url(p.linkedinUrl) },
    { label: 'TikTok', href: url(p.tiktokUrl) },
    { label: str(p.otherSocialLabel) || 'Otro enlace', href: url(p.otherSocialUrl) },
  ].filter((s) => s.href);
}

/** "Ortopedia, Trauma • Deportiva" or one per line → ["Ortopedia", "Trauma", "Deportiva"]. */
export function listOf(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(str).filter(Boolean);
  return str(v)
    .split(/\r?\n|[,;•·|]/)
    .map((s) => s.replace(/^[-*\s]+/, '').trim())
    .filter(Boolean);
}

/** Plain CMS text → paragraphs (blank lines split paragraphs, single newlines stay as breaks). */
export function paragraphs(v: unknown): string[][] {
  return str(v)
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean))
    .filter((lines) => lines.length);
}

export function initialsOf(p: CmsItem): string {
  const given = str(p.initials).replace(/\s+/g, '').slice(0, 3).toUpperCase();
  if (given) return given;
  const words = str(p.name)
    .replace(/^(dr|dra|lic|licda|ing|arq|abg|msc|mba)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean);
  return (words.slice(0, 2).map((w) => w[0]).join('') || 'G').toUpperCase();
}

/** The accent colour from the CMS (#rrggbb), with a readable text colour for it. */
export function accentOf(p: CmsItem) {
  const raw = str(p.accentColor).replace(/^([0-9a-f]{6})$/i, '#$1');
  const accent = /^#[0-9a-f]{6}$/i.test(raw) ? raw.toLowerCase() : '#c8ff3d';
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return { accent, onAccent: lum > 0.35 ? '#070b0a' : '#ffffff' };
}

/** The WhatsApp link, with the CMS's predefined message when there is one. */
export function whatsappHref(p: CmsItem): string {
  const n = digits(p.whatsapp);
  if (!n) return '';
  const msg = str(p.whatsappMessage);
  return `https://wa.me/${n}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
}

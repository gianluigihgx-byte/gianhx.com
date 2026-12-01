import type { APIRoute } from 'astro';
import { brand } from '../portfolio/brand';
import { collection } from '../portfolio/catalog';
import { profileSlug, publication } from '../products/policy';

export const GET: APIRoute = async () => {
  const { items, error } = await collection('Profiles');
  if (error) return new Response('Sitemap temporalmente no disponible', { status: 503 });
  const paths = items
    .filter(item => typeof item.slug === 'string' && profileSlug.test(item.slug) && publication(item).indexable)
    .map(item => `${brand.origin}/p/${item.slug}`);
  const urls = [...new Set(paths)].map(url => `<url><loc>${url}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store' },
  });
};

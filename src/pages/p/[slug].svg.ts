// /p/<slug>.svg — the profile's QR code as a print-ready vector file. It always encodes the
// profile's public address on www.gianhx.com. Works for every published profile.
import type { APIRoute } from 'astro';
import { publication } from '../../products/policy';
import { findProfile, profilePath, profileSlug, PUBLIC_ORIGIN, str } from '../../profiles/profile';
import { qrSvgFile } from '../../profiles/qr';

export const GET: APIRoute = async ({ params }) => {
  let p = null;
  try {
    p = await findProfile(params.slug);
  } catch (error) {
    console.error('Profile unavailable', error);
  }
  if (!p || !p.active || !publication(p).published) return new Response('Perfil no disponible', { status: 404 });
  const svg = qrSvgFile(`${PUBLIC_ORIGIN}${profilePath(p)}`, { title: `${str(p.name)} · GIANHX` });
  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Content-Disposition': `attachment; filename="qr-${profileSlug(p)}.svg"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
};

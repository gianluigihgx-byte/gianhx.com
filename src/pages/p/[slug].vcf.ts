// /p/<slug>.vcf — the profile as a contact card. Served inline as text/vcard, so the phone
// opens its contacts app with a pre-filled "new contact" instead of saving a loose file.
// Works for every published profile, whatever template its page uses.
import type { APIRoute } from 'astro';
import { publication } from '../../products/policy';
import { imgSrc } from '../../wix/media';
import { findProfile, profilePath, profileSlug, PUBLIC_ORIGIN } from '../../profiles/profile';
import { buildVCard } from '../../profiles/vcard';

async function photoOf(value: unknown): Promise<{ base64: string; type: string } | null> {
  if (typeof value !== 'string' || !value) return null;
  try {
    const res = await fetch(imgSrc(value, 400, 400));
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') ?? '';
    if (!/jpe?g|png/.test(ct)) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length > 250_000) return null;
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return { base64: btoa(bin), type: ct.includes('png') ? 'PNG' : 'JPEG' };
  } catch {
    return null;
  }
}

export const GET: APIRoute = async ({ params }) => {
  let p = null;
  try {
    p = await findProfile(params.slug);
  } catch (error) {
    console.error('Profile unavailable', error);
  }
  if (!p || !p.active || !publication(p).published) return new Response('Perfil no disponible', { status: 404 });
  const card = buildVCard(p, { profileUrl: `${PUBLIC_ORIGIN}${profilePath(p)}`, photo: await photoOf(p.photo) });
  return new Response(card, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `inline; filename="${profileSlug(p) || 'contacto'}.vcf"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
};

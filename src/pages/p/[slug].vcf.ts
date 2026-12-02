// /p/<slug>.vcf — the profile as a contact card. Served inline as text/vcard, so the phone
// opens its contacts app with a pre-filled "new contact" instead of saving a loose file.
// Works for every published profile, whatever template its page uses.
import type { APIRoute } from 'astro';
import { publication } from '../../products/policy';
import { findProfile, profilePath, profileSlug, PUBLIC_ORIGIN } from '../../profiles/profile';
import { buildVCard } from '../../profiles/vcard';
import { photoOf } from '../../profiles/photo';
import { DOCTOR_SLUG, doctorCardResponse, doctorVCard } from '../../profiles/doctor-card';

export const GET: APIRoute = async ({ params, request }) => {
  let p = null;
  try {
    p = await findProfile(params.slug);
  } catch (error) {
    console.error('Profile unavailable', error);
  }
  if (!p || !p.active || !publication(p).published) return new Response('Perfil no disponible', { status: 404 });
  if (profileSlug(p) === DOCTOR_SLUG) {
    const full = doctorVCard(p, { profileUrl: `${PUBLIC_ORIGIN}${profilePath(p)}`, photo: await photoOf(p.photo) });
    return doctorCardResponse(full, request.headers.get('User-Agent') || '');
  }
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

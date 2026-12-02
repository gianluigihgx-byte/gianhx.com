import type { APIRoute } from 'astro';
import { httpsMedia, publication } from '../../products/policy';
import { getItemBy } from '../../wix/cms/items';
import { PUBLIC_ORIGIN } from '../../profiles/profile';
import { photoOf } from '../../profiles/photo';
import { DOCTOR_SLUG, doctorCardResponse, doctorVCard } from '../../profiles/doctor-card';

const safe = (value: unknown) => String(value ?? '').replace(/[\r\n;\\]/g, ' ').trim();
const digits = (value: unknown) => String(value ?? '').replace(/[^\d]/g, '');
export const GET: APIRoute = async ({ params, request }) => {
  const profile = await getItemBy('Profiles', 'slug', params.slug ?? '');
  if (!profile?.active || !publication(profile).published) return new Response('Contacto no disponible', { status: 404 });
  if (profile.slug === DOCTOR_SLUG) {
    // His full card, labels included (see profiles/doctor-card.ts).
    const full = doctorVCard(profile, { profileUrl: `${PUBLIC_ORIGIN}/p/${DOCTOR_SLUG}`, photo: await photoOf(profile.photo) });
    return doctorCardResponse(full, request.headers.get('User-Agent') || '');
  }
  const phone = digits(profile.whatsapp || profile.phone);
  const name = safe(profile.name);
  const [givenName, familyName, ...rest] = name.split(/\s+/);
  const structuredName = familyName && rest.length === 0 ? `${familyName};${givenName};;;` : `;${name};;;`;
  const isIfg = profile.style === 'ifg';
  const mobileImport = profile.style === 'seguros' || isIfg || profile.style === 'estela';
  const website = isIfg ? httpsMedia(profile.websiteUrl) : undefined;
  const appleBrowser = /iPhone|iPad|iPod|Macintosh/i.test(request.headers.get('User-Agent') || '');
  const disposition = mobileImport && appleBrowser ? 'inline' : 'attachment';
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    mobileImport ? `N:${structuredName.replaceAll(',', '\\,')}` : '',
    `FN:${mobileImport ? name.replaceAll(',', '\\,') : name}`,
    profile.role ? `TITLE:${safe(profile.role)}` : '',
    phone ? `TEL;TYPE=CELL,VOICE:+${phone}` : '',
    profile.email ? `EMAIL;TYPE=WORK:${safe(profile.email)}` : '',
    isIfg && profile.organization ? `ORG:${safe(profile.organization)}` : '',
    website ? `URL:${website}` : '',
    'END:VCARD',
  ].filter(Boolean);
  return new Response(`${lines.join('\r\n')}\r\n`, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `${disposition}; filename="${params.slug}.vcf"`,
      'Cache-Control': 'no-store',
      ...(mobileImport ? { Vary: 'User-Agent' } : {}),
    },
  });
};

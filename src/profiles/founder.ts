// Gianluigi Hernández's own contact card (the founder's profile is a page of its own, not a CMS
// profile). The card file is public/portfolio/gianluigi-hernandez.vcf (photo included); it is
// served by /p/gianluigi-hernandez.vcf as text/vcard, never cached, so a phone always gets the
// current one. On Android the save button opens Contacts' form filled in (insert-contact intent),
// falling back to that file.
import card from '../../public/portfolio/gianluigi-hernandez.vcf?raw';

export const FOUNDER_SLUG = 'gianluigi-hernandez';
export const founderCard = card;
/** The card in English: same person and numbers, title and note in English. */
export const founderCardEn = card
  .replace('TITLE:CEO y fundador', 'TITLE:CEO and founder')
  .replace('NOTE:Soluciones digitales creativas\\nPerfil digital:', 'NOTE:Creative digital solutions\\nDigital profile:')
  .replaceAll('https://www.gianhx.com/p/gianluigi-hernandez', 'https://www.gianhx.com/en/p/gianluigi-hernandez')
  .replace('URL;TYPE=WORK:https://www.gianhx.com/', 'URL;TYPE=WORK:https://www.gianhx.com/en');
export const founderVcf = '/p/gianluigi-hernandez.vcf?v=3';

const e = encodeURIComponent;
export function founderAndroidIntent(lang: 'es' | 'en' = 'es', fallback = 'https://www.gianhx.com' + founderVcf + (lang === 'en' ? '&lang=en' : '')): string {
  const en = lang === 'en';
  const extras: [string, string][] = [
    ['name', 'Gianluigi Hernández'],
    ['company', 'GIANHX'],
    ['job_title', en ? 'CEO and founder' : 'CEO y fundador'],
    ['phone', '+50362217476'],
    ['phone_type', en ? 'Mobile' : 'Celular'],
    ['email', 'gianluigi.ghx@gmail.com'],
    ['email_type', en ? 'Work' : 'Trabajo'],
    ['notes', en ? 'Digital profile: https://www.gianhx.com/en/p/gianluigi-hernandez\nWebsite: https://www.gianhx.com/en' : 'Perfil digital: https://www.gianhx.com/p/gianluigi-hernandez\nSitio web: https://www.gianhx.com'],
    ['browser_fallback_url', fallback],
  ];
  return `intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.dir/raw_contact;${extras.map(([k, v]) => `S.${k}=${e(v)}`).join(';')};end`;
}

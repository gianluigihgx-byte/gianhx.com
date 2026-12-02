// Contact card of Dr. Juan Carlos Hernández Guinea, as he keeps it in his own phone: every
// number and address under its own label. The labels, second e-mail, addresses, title and
// organization come from the contact files he sent (December 2026); the numbers, main e-mail,
// photo and social links come from his CMS record, so editing the CMS still updates the card.
//
// Each labelled value is written twice over: `itemN.X-ABLabel` is how iPhone (and Google
// Contacts) read a custom label, and `TYPE=X-<label>` is how Android's contacts importer does.
import type { CmsItem } from '../wix/cms/types';
import { str, tel, url } from './profile';

export const DOCTOR_SLUG = 'dr-juan-carlos-hernandez-guinea';

const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\;');
// Parameter values can't hold , ; : or quotes.
const param = (v: string) => v.replace(/[,;:"]/g, ' ').replace(/\s+/g, ' ').trim();

function fold(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out: string[] = [];
  let cur = '';
  let len = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (len + n > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = '';
      len = 0;
    }
    cur += ch;
    len += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

export function doctorVCard(p: CmsItem, opts: { profileUrl: string; photo?: { base64: string; type: string } | null }): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc('Hernández Guinea - Cirujano Ortopedista y Traumatólogo')};${esc('Juan Carlos')};;Dr.;`,
    `FN:${esc('Dr. Juan Carlos Hernández Guinea - Cirujano Ortopedista y Traumatólogo')}`,
    'ORG:GuineaOrtopeda',
    `TITLE:${esc('Cirujano ortopedista y traumatólogo')}`,
  ];
  let n = 0;
  const labelled = (prop: string, label: string, value: string) => {
    n += 1;
    lines.push(`item${n}.${prop};TYPE=X-${param(label)}:${value}`, `item${n}.X-ABLabel:${esc(label)}`);
  };
  const phones: [string, unknown][] = [
    ['Información y citas', p.whatsapp || p.phone],
    ['Emergencias y directo al Dr.', p.emergencyPhone],
    ['Clínicas Médicas', p.location1Phone],
    ['Clínica Santa Elena', p.location2Phone],
  ];
  const seen = new Set<string>();
  for (const [label, value] of phones) {
    const number = tel(value);
    if (!number || seen.has(number)) continue;
    seen.add(number);
    labelled('TEL', label, number);
  }
  const emails: [string, string][] = [
    ['Clínica', str(p.email) || 'clinica@guineaortopeda.com'],
    ['Asistente', 'asistente@guineaortopeda.com'],
  ];
  for (const [label, email] of emails) labelled('EMAIL', label, email);
  labelled(
    'ADR',
    'Clínica Santa Elena',
    `;;${esc('Clínicas De Santa Elena, Del Hospital Diagnóstico, Blvd Orden de Malta y avenida bella vista, lote #1 Urbanización Madre Selva, Local #20')};${esc('Antiguo Cuscatlán')};;;El Salvador`,
  );
  labelled(
    'ADR',
    'Clínicas Médicas',
    `;;${esc('Condominio Clínicas Médicas, 25 Avenida Norte, #640, Primera Planta, Local 9')};${esc('San Salvador')};;;El Salvador`,
  );
  const whatsapp = tel(p.whatsapp || p.phone).replace('+', '');
  if (whatsapp) labelled('URL', 'WhatsApp', `https://wa.me/${whatsapp}`);
  labelled('URL', 'Instagram', 'https://www.instagram.com/guineaortopeda/');
  labelled('URL', 'Perfil digital', opts.profileUrl);
  if (url(p.facebookUrl)) lines.push(`X-SOCIALPROFILE;TYPE=facebook:${url(p.facebookUrl)}`);
  if (url(p.tiktokUrl)) lines.push(`X-SOCIALPROFILE;TYPE=tiktok:${url(p.tiktokUrl)}`);
  if (opts.photo) lines.push(`PHOTO;ENCODING=b;TYPE=${opts.photo.type}:${opts.photo.base64}`);
  lines.push(`REV:${new Date().toISOString()}`, 'END:VCARD');
  return lines.map(fold).join('\r\n') + '\r\n';
}

/**
 * Android: a link that asks the phone to open Contacts' "new contact" form already filled in
 * (Android's insert-contact intent). The form takes three numbers and one address, each number
 * with its own label; the fourth number and the second address go in the notes. If the phone
 * refuses the link, Chrome falls back to the full card file.
 */
export function doctorAndroidIntent(p: CmsItem, fallbackUrl: string): string {
  const e = encodeURIComponent;
  const numbers: [string, string][] = [];
  const seen = new Set<string>();
  for (const [label, value] of [
    ['Información y citas', p.whatsapp || p.phone],
    ['Emergencias y directo al Dr.', p.emergencyPhone],
    ['Clínicas Médicas', p.location1Phone],
    ['Clínica Santa Elena', p.location2Phone],
  ] as [string, unknown][]) {
    const number = tel(value);
    if (number && !seen.has(number)) {
      seen.add(number);
      numbers.push([label, number]);
    }
  }
  const extras: [string, string][] = [
    ['name', 'Dr. Juan Carlos Hernández Guinea - Cirujano Ortopedista y Traumatólogo'],
    ['company', 'GuineaOrtopeda'],
    ['job_title', 'Cirujano ortopedista y traumatólogo'],
  ];
  const keys = ['', 'secondary_', 'tertiary_'];
  numbers.slice(0, 3).forEach(([label, number], i) => extras.push([`${keys[i]}phone`, number], [`${keys[i]}phone_type`, label]));
  extras.push(
    ['email', str(p.email) || 'clinica@guineaortopeda.com'],
    ['email_type', 'Clínica'],
    ['secondary_email', 'asistente@guineaortopeda.com'],
    ['secondary_email_type', 'Asistente'],
    ['postal', 'Condominio Clínicas Médicas, 25 Avenida Norte, #640, Primera Planta, Local 9, San Salvador, El Salvador'],
    ['postal_type', 'Clínicas Médicas'],
  );
  const notes = [
    ...numbers.slice(3).map(([label, number]) => `${label}: ${number}`),
    'Dirección Clínica Santa Elena: Clínicas De Santa Elena, Del Hospital Diagnóstico, Blvd Orden de Malta y avenida bella vista, lote #1 Urbanización Madre Selva, Local #20, Antiguo Cuscatlán',
    `WhatsApp: https://wa.me/${tel(p.whatsapp || p.phone).replace('+', '')}`,
    'Instagram: https://www.instagram.com/guineaortopeda/',
    `Perfil digital: https://www.gianhx.com/p/${DOCTOR_SLUG}`,
  ];
  extras.push(['notes', notes.join('\n')], ['browser_fallback_url', fallbackUrl]);
  return `intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.dir/raw_contact;${extras.map(([k, v]) => `S.${k}=${e(v)}`).join(';')};end`;
}

/** Apple opens an inline card as "Crear contacto nuevo"; Android needs the file to hand to Contacts. */
export function doctorCardResponse(card: string, userAgent: string): Response {
  const apple = /iPhone|iPad|iPod|Macintosh/i.test(userAgent);
  return new Response(card, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `${apple ? 'inline' : 'attachment'}; filename="${DOCTOR_SLUG}.vcf"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
      Vary: 'User-Agent',
    },
  });
}

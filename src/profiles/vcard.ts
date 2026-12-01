// vCard 3.0 for a profile: the format iOS and Android contacts apps open as a pre-filled
// "new contact" card when it is served inline as text/vcard.
import type { CmsItem } from '../wix/cms/types';
import { listOf, locations, socials, str, tel, url } from './profile';

const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

// Lines longer than 75 octets are folded with CRLF + space (RFC 2425), counted in bytes.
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

export function buildVCard(p: CmsItem, opts: { profileUrl: string; photo?: { base64: string; type: string } | null }): string {
  const name = str(p.name);
  const words = name.split(/\s+/).filter(Boolean);
  const first = str(p.firstName) || words[0] || name;
  const last = str(p.lastName) || (str(p.firstName) ? '' : words.slice(1).join(' '));
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${esc(last)};${esc(first)};;;`, `FN:${esc(name)}`];
  if (str(p.organization)) lines.push(`ORG:${esc(str(p.organization))}`);
  if (str(p.role)) lines.push(`TITLE:${esc(str(p.role))}`);
  const phone = tel(p.phone);
  const whatsapp = tel(p.whatsapp);
  const emergency = tel(p.emergencyPhone);
  if (phone) lines.push(`TEL;TYPE=CELL,VOICE,pref:${phone}`);
  if (whatsapp && whatsapp !== phone) lines.push(`TEL;TYPE=CELL:${whatsapp}`);
  if (emergency && emergency !== phone) lines.push(`TEL;TYPE=WORK,VOICE:${emergency}`);
  for (const l of locations(p)) if (l.phone && l.phone !== phone) lines.push(`TEL;TYPE=WORK,VOICE:${l.phone}`);
  if (str(p.email)) lines.push(`EMAIL;TYPE=INTERNET,WORK,pref:${str(p.email)}`);
  if (url(p.websiteUrl)) lines.push(`URL;TYPE=WORK:${url(p.websiteUrl)}`);
  lines.push(`URL:${opts.profileUrl}`);
  for (const s of socials(p)) lines.push(`X-SOCIALPROFILE;TYPE=${esc(s.label.toLowerCase())}:${s.href}`);
  const loc = locations(p).find((l) => l.address);
  if (loc) lines.push(`ADR;TYPE=WORK:;;${esc(loc.address)};;;;`);
  const services = listOf(p.services);
  const note = [str(p.tagline), services.length ? services.join(' · ') : '', `Perfil digital: ${opts.profileUrl}`].filter(Boolean).join('\n');
  lines.push(`NOTE:${esc(note)}`);
  if (opts.photo) lines.push(`PHOTO;ENCODING=b;TYPE=${opts.photo.type}:${opts.photo.base64}`);
  lines.push(`REV:${new Date().toISOString()}`, 'END:VCARD');
  return lines.map(fold).join('\r\n') + '\r\n';
}

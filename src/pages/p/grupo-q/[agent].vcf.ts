// /p/grupo-q/<agent>.vcf — the agent's contact card. Inline on Apple (opens "New contact"),
// a file elsewhere (Android hands it to Contacts).
import type { APIRoute } from 'astro';
import { agents } from '../../../profiles/grupoq';

const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\;');
export const GET: APIRoute = ({ params, request }) => {
  const a = agents[params.agent ?? ''];
  if (!a) return new Response('Contacto no disponible', { status: 404 });
  const [first, ...rest] = a.name.split(' ');
  const card = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `N:${esc(rest.join(' '))};${esc(first)};;;`, `FN:${esc(a.name)}`,
    'ORG:Grupo Q', `TITLE:${esc(a.role)}`,
    `item1.TEL;TYPE=X-Ventas Grupo Q:+${a.phone}`, 'item1.X-ABLabel:Ventas Grupo Q',
    `EMAIL;TYPE=INTERNET,WORK:${a.email}`,
    `URL:https://www.gianhx.com/p/grupo-q/${a.slug}`,
    'END:VCARD',
  ].join('\r\n') + '\r\n';
  const apple = /iPhone|iPad|iPod|Macintosh/i.test(request.headers.get('User-Agent') || '');
  return new Response(card, { headers: { 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': `${apple ? 'inline' : 'attachment'}; filename="${a.slug}-grupo-q.vcf"`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', Vary: 'User-Agent' } });
};

// The site in two languages. Spanish keeps every historical address; English lives under /en
// with English slugs. Every page in one language has its twin in the other (pairs below), which
// the language switcher and the hreflang links use. Anchors (#nfc, #planes, #solicitud…) are
// the same in both languages, so a link with a hash works on either version.
export type Lang = 'es' | 'en';

export const pairs: [es: string, en: string][] = [
  ['/', '/en'],
  ['/servicios', '/en/services'],
  ['/proyectos', '/en/projects'],
  ['/perfiles', '/en/profiles'],
  ['/sobre-mi', '/en/about'],
  ['/contacto', '/en/contact'],
  ['/solicitar-perfil', '/en/request-profile'],
  ['/perfil-gian', '/en/gian'],
  ['/p/gianluigi-hernandez', '/en/p/gianluigi-hernandez'],
];

const strip = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);
/** The same page in the other language (falls back to that language's home). */
export function twin(path: string): { lang: Lang; href: string } {
  const p = strip(path);
  const hit = pairs.find(([es, en]) => es === p || en === p);
  if (!hit) return p === '/en' || p.startsWith('/en/') ? { lang: 'es', href: '/' } : { lang: 'en', href: '/en' };
  return p === hit[1] ? { lang: 'es', href: hit[0] } : { lang: 'en', href: hit[1] };
}
export const langOf = (path: string): Lang => (strip(path) === '/en' || path.startsWith('/en/') ? 'en' : 'es');
/** A Spanish site path → its address in `lang` (keeps a #hash or ?query). */
export function to(lang: Lang, esPath: string): string {
  if (lang === 'es') return esPath;
  const m = esPath.match(/^([^?#]*)(.*)$/)!;
  const hit = pairs.find(([es]) => es === (strip(m[1]) || '/'));
  return (hit ? hit[1] : m[1]) + m[2];
}
export const ORIGIN = 'https://www.gianhx.com';

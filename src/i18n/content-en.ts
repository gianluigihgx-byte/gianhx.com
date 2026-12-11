// English for the content that lives in Spanish elsewhere: the CMS services and projects (by
// slug — a slug not listed here shows its Spanish text until it is added) and the offer
// (src/portfolio/offer.ts). Keep the two languages saying the same thing.
import type { CmsItem } from '../wix/cms/types';
import type { Lang } from './index';

export const servicesEn: Record<string, { title: string; summary: string }> = {
  nfc: { title: 'Profiles and NFC technology', summary: 'Cards, stands, digital profiles and intuitive contact experiences.' },
  web: { title: 'Websites and digital experiences', summary: 'Pages and experiences built to communicate better, earn trust and turn visits into clients.' },
  automatizaciones: { title: 'Chatbots, AI and automations', summary: 'Connected processes, assistants and automation tailored to each operation.' },
  branding: { title: 'Design, identity and branding', summary: 'Visual systems and pieces that give personality to projects, people and businesses.' },
  estrategia: { title: 'Communication and strategy', summary: 'Communication and consulting to turn complex ideas into clear actions.' },
  capacitaciones: { title: 'Digital implementation and training', summary: 'Choosing and setting up tools, hands-on support and practical training.' },
};

export const projectsEn: Record<string, { title: string; summary: string }> = {
  'marvin-rivas': { title: 'Lic. Marvin Rivas', summary: 'Professional website with an institutional narrative, visual direction and digital presence.' },
  'guinea-ortopeda': { title: 'Guinea Ortopeda | Digital profile', summary: 'Professional profile designed for easy access to contact details, clinics and social media.' },
  'guinea-stand-nfc': { title: 'Guinea Ortopeda | NFC stand', summary: 'A clinic experience with access to information and reviews for each location.' },
  'smart-menu-concepto': { title: 'Armónico Restobar | NFC digital menu', summary: 'Digital menu for Armónico Restobar, opened by NFC and QR from its table stand.' },
  'ghx-perfil-demo': { title: 'GHX | Digital profile', summary: 'Example of a digital business card adaptable to personal brands.' },
};
const tagEn: Record<string, string> = { 'Web': 'Web', 'Experiencia': 'Experience', 'NFC': 'NFC', 'Perfil digital': 'Digital profile', 'Interacción': 'Interaction', 'Demostración': 'Demo', 'Publicado': 'Published' };

/** A CMS service or project in `lang` (Spanish as stored when there is no translation). */
export function localize<T extends CmsItem>(item: T, lang: Lang, kind: 'service' | 'project'): T {
  if (lang === 'es') return item;
  const t = (kind === 'service' ? servicesEn : projectsEn)[String(item.slug)];
  const out = { ...item } as T & Record<string, unknown>;
  if (t) { out.title = t.title; out.summary = t.summary; }
  if (kind === 'project') {
    out.category = String(item.category || '').split('·').map((c) => tagEn[c.trim()] ?? c.trim()).join(' · ');
    if (item.status) out.status = tagEn[String(item.status)] ?? item.status;
  }
  return out;
}

export const offerEn = {
  plans: [
    { name: 'Standard', desc: 'Your NFC card with a simple profile: who you are and how to reach you.', features: ['NFC card with your design', 'Digital profile with your photo and details', 'One-tap button to save your contact', 'Social media and up to 5 links', 'QR code for your profile'] },
    { name: 'Plus', desc: 'A more complete, customizable profile that highlights what you offer.', features: ['Everything in the Standard plan', 'Up to 10 links', 'Your services and one main action featured', 'Profile design tailored to your brand'] },
  ],
  planNote: 'One-time payment. Later updates are quoted separately.',
  includes: {
    nfc: ['Cards and digital profiles', 'NFC stands for counters and clinics', 'Digital menus for restaurants'],
    web: ['Landing pages and professional websites', 'Portfolios and editorial sites', 'Interactive experiences and microsites'],
    automatizaciones: ['Chatbots and assistants', 'Connected forms, calendars and spreadsheets', 'Automatic flows for repetitive tasks'],
    branding: ['Visual identity and logo', 'Campaigns and social media content', 'Presentations and graphic pieces'],
    estrategia: ['A diagnosis of what you need', 'Communication and digital marketing', 'Clear messages for your brand'],
    capacitaciones: ['Choosing the right tools', 'Setting them up with you', 'Teaching your team to use them'],
  } as Record<string, string[]>,
  showcase: [
    { what: "The founder's profile: terminal, code rain and a card that flips.", tag: 'Personal brand' },
    { what: 'Sales advisor: the printed card flips and opens his profile.', tag: 'Sales team' },
    { what: 'Photographer: his portrait develops like in a darkroom.', tag: 'Creative' },
    { what: 'Doctor: clinics, emergencies and reviews for each location.', tag: 'Health' },
    { what: 'Restaurant: menu with photos and a card for each dish.', tag: 'Digital menu' },
    { what: 'Car dealership: manuals, requirements and test drives.', tag: 'Dealership' },
  ],
};

import './ghx-motion';
import './ghx-home';
import { brand } from '../portfolio/brand';
import { whatsapp } from '../portfolio/contact';
const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
// The page's language (<html lang>): the guide's own replies follow it; Spanish keeps its old addresses.
const EN = document.documentElement.lang === 'en';
const at = (es: string, en: string) => (EN ? en : es);
const menu = byId<HTMLButtonElement>('menu-toggle');
const nav = byId('nav-links');
function showMenu(open: boolean) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? at('Cerrar menú', 'Close menu') : at('Abrir menú', 'Open menu'));
  menu.textContent = open ? '×' : '☰';
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => showMenu(false));
if (location.pathname === '/' && location.hash === '#sectores') location.replace('/perfiles#sectores');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, {threshold: .04});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  const ticker = document.querySelector('.ticker');
  if (ticker) {
    const tickerObserver = new IntersectionObserver(([entry]) => {
      ticker.classList.toggle('in-view', entry.isIntersecting);
    });
    tickerObserver.observe(ticker);
  }
}
function activate(buttons: NodeListOf<HTMLButtonElement>, selected: HTMLButtonElement) {
  for (const b of buttons) {
    b.classList.toggle('active', b === selected);
    b.setAttribute('aria-pressed', String(b === selected));
  }
}
const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
for (const b of filters) b.addEventListener('click', () => {
  activate(filters, b);
  for (const card of document.querySelectorAll<HTMLElement>('.filterable')) {
    card.hidden = b.dataset.filter !== 'todos' && !card.dataset.category?.split(' ').includes(b.dataset.filter!);
  }
});
const dishes = document.querySelectorAll<HTMLButtonElement>('[data-demo-category]');
for (const b of dishes) {
  b.setAttribute('aria-pressed', String(b.classList.contains('active')));
  b.addEventListener('click', () => {
    activate(dishes, b);
    document.querySelectorAll<HTMLElement>('[data-dish-group]').forEach(el => el.hidden = el.dataset.dishGroup !== b.dataset.demoCategory);
  });
}
byId('copy-link')?.addEventListener('click', async event => {
  event.preventDefault();
  const button = event.currentTarget as HTMLElement;
  try { await navigator.clipboard.writeText(location.href); button.textContent = at('Enlace copiado', 'Link copied'); }
  catch { button.textContent = at('Copia la dirección del navegador', 'Copy the address from your browser'); }
});
const chat = byId('ghx-chat'), launch = byId<HTMLButtonElement>('chat-launch');
const messages = byId('chat-messages'), composer = byId<HTMLFormElement>('gian-input');
const field = byId<HTMLTextAreaElement>('gian-text'), note = byId('gian-note'), ai = byId('gian-ai');
let checked = false;
let mode: 'guide' | 'brief' | 'meeting' | 'ai' = 'guide';
let trigger: HTMLElement = launch;
function openChat(open: boolean, from?: HTMLElement) {
  if (from) trigger = from;
  chat.hidden = !open;
  chat.classList.toggle('open', open);
  launch.setAttribute('aria-expanded', String(open));
  if (open) {
    byId('chat-close').focus();
    if (!checked) {
      checked = true;
      fetch('/api/gian').then(r => r.ok ? r.json() : null).then(data => {ai.hidden = !data?.enabled;}).catch(() => {});
    }
  } else trigger.focus();
}
launch.addEventListener('click', () => openChat(chat.hidden, launch));
document.querySelectorAll<HTMLElement>('[data-open-gian]').forEach(b => b.addEventListener('click', () => openChat(true, b)));
byId('chat-close').addEventListener('click', () => openChat(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !chat.hidden) openChat(false);
  else if (e.key === 'Escape' && nav.classList.contains('open')) { showMenu(false); menu.focus(); }
});
function bubble(text: string, mine = false) {
  const el = document.createElement('div'); el.className = mine ? 'bubble me' : 'bubble';
  el.textContent = text; messages.append(el); messages.scrollTop = messages.scrollHeight;
  return el;
}
function link(el: HTMLElement, title: string, url: string) {
  const a = document.createElement('a'); a.className = 'text-link'; a.href = url; a.textContent = title + ' ↗';
  el.append(document.createElement('br'), a); messages.scrollTop = messages.scrollHeight;
}
const topics: Record<string, [string, string, string]> = EN ? {
  web: ["A website to present someone? See how we told Marvin Rivas's professional story.", 'See the Marvin Rivas case', '/en/projects#marvin-rivas'],
  nfc: ["The doctor's profile and his stand connect the physical card with his clinics. You can try both.", 'Explore NFC solutions', '/en/profiles'],
  bot: ['We can connect the tasks you do by hand today. A good start is to pick just one, like confirming appointments.', 'See automations', '/en/services#automatizacion'],
  work: ['Here you will find published work and concepts labeled as demos.', 'Explore projects', '/en/projects']
} : {
  web: ['¿Una web para presentar a alguien? Mira cómo contamos la trayectoria del Lic. Marvin Rivas.', 'Ver el caso de Marvin Rivas', '/proyectos#marvin-rivas'],
  nfc: ['El perfil del doctor y su stand conectan la tarjeta física con sus consultorios. Puedes probar ambos.', 'Explorar soluciones NFC', '/perfiles'],
  bot: ['Podemos conectar las tareas que hoy haces a mano. Un buen inicio es elegir una sola, como confirmar citas.', 'Ver automatizaciones', '/servicios#automatizacion'],
  work: ['Aquí encontrarás trabajos publicados y conceptos identificados como demostraciones.', 'Explorar proyectos', '/proyectos']
};
function inputMode(next: typeof mode) {
  mode = next; composer.hidden = mode === 'guide';
  byId('gian-mode').textContent = mode === 'ai' ? at('asistente con IA', 'AI assistant') : at('guía interactiva', 'interactive guide');
  note.textContent = mode === 'ai' ? at('Tu pregunta se envía a OpenAI. Omite datos personales.', 'Your question is sent to OpenAI. Leave out personal details.') : at('Guía con respuestas preparadas. La solicitud se envía cuando tú eliges un canal.', 'Guide with prepared answers. Your request is sent only when you choose a channel.');
  field.value = '';
  byId('gian-label').textContent = mode === 'ai' ? at(`Tu pregunta sobre ${brand.name}`, `Your question about ${brand.name}`) : mode === 'meeting' ? at('Tema, fecha, hora y zona horaria que prefieres', 'Topic, date, time and time zone you prefer') : at('¿Qué necesitas, para quién y para cuándo?', 'What do you need, for whom and by when?');
  if (!composer.hidden) field.focus();
}
chat.querySelectorAll<HTMLButtonElement>('[data-intent]').forEach(b => b.addEventListener('click', () => {
  const intent = b.dataset.intent!;
  bubble(b.textContent || '', true);
  if (intent === 'brief' || intent === 'meeting') { inputMode(intent); return; }
  inputMode('guide');
  const [text, title, url] = topics[intent]; link(bubble(text), title, url);
}));
ai.addEventListener('click', () => inputMode('ai'));
byId('gian-cancel').addEventListener('click', () => inputMode('guide'));
composer.addEventListener('submit', async e => {
  e.preventDefault(); const text = field.value.trim(); if (!text) return;
  if (mode !== 'ai') {
    const summary = (mode === 'meeting' ? at('Solicitud de reunión', 'Meeting request') : at('Solicitud de cotización', 'Quote request')) + ' · ' + text;
    const reply = bubble(summary);
    link(reply, at('Enviar por WhatsApp', 'Send on WhatsApp'), whatsapp + '?text=' + encodeURIComponent(summary));
    const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'mini-link'; copy.textContent = at('Copiar para el formulario', 'Copy for the form');
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(summary); copy.textContent = at('Resumen copiado', 'Summary copied'); }
      catch { copy.textContent = at('Selecciona el resumen para copiarlo', 'Select the summary to copy it'); }
    });
    reply.append(document.createElement('br'), copy);
    link(reply, at('Abrir formulario', 'Open the form'), at('/contacto#solicitud', '/en/contact#solicitud')); inputMode('guide'); messages.scrollTop = messages.scrollHeight; return;
  }
  bubble(text, true); field.value = ''; const reply = bubble(at('Gian está pensando…', 'Gian is thinking…'));
  const submit = composer.querySelector<HTMLButtonElement>('[type="submit"]')!; submit.disabled = true;
  try {
    const response = await fetch('/api/gian', {method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({message:text})});
    if (!response.ok) throw new Error();
    const data = await response.json(); reply.textContent = data.answer;
  } catch { reply.textContent = at('La IA no está disponible ahora. Puedes seguir con la guía.', 'The AI is not available right now. You can keep using the guide.'); link(reply, at('Consultar directamente', 'Ask directly'), at('/contacto', '/en/contact')); }
  finally { submit.disabled = false; messages.scrollTop = messages.scrollHeight; }
});

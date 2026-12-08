// What GIANHX sells, in one place: the NFC card plans (prices set by Gianluigi, December 2026:
// $45 simple profile, $65 more complete and customizable; one-time payment, later updates
// quoted apart), what each catalog service includes (the services themselves come from the
// GHXServices CMS collection, so adding or removing one there updates the catalog), and the
// profiles shown as public examples. Every other profile stays live at its address, unlisted.

export const nfcPlans = [
  {
    name: 'Estándar',
    price: 45,
    desc: 'Tu tarjeta NFC con un perfil simple: quién eres y cómo contactarte.',
    features: ['Tarjeta NFC con tu diseño', 'Perfil digital con tu foto y tus datos', 'Botón para guardar tu contacto', 'Redes y hasta 5 enlaces', 'Código QR de tu perfil'],
  },
  {
    name: 'Plus',
    price: 65,
    hot: true,
    desc: 'Un perfil más completo y personalizable, para destacar lo que ofreces.',
    features: ['Todo lo del plan Estándar', 'Hasta 10 enlaces', 'Tus servicios y una acción principal destacados', 'Diseño del perfil a la medida de tu marca'],
  },
];
export const planNote = 'Pago único. Las actualizaciones posteriores se cotizan aparte.';

/** "What's included" per service slug (CMS GHXServices). A new slug simply shows its summary. */
export const includes: Record<string, string[]> = {
  nfc: ['Tarjetas y perfiles digitales', 'Stands NFC para mostrador o consultorio', 'Menús digitales para restaurantes'],
  web: ['Landing pages y sitios profesionales', 'Portafolios y sitios editoriales', 'Experiencias interactivas y micrositios'],
  automatizaciones: ['Chatbots y asistentes', 'Formularios, calendarios y hojas conectados', 'Flujos automáticos para tareas repetitivas'],
  branding: ['Identidad visual y logotipo', 'Campañas y contenido para redes', 'Presentaciones y piezas gráficas'],
  estrategia: ['Diagnóstico de lo que necesitas', 'Comunicación y marketing digital', 'Mensajes claros para tu marca'],
  capacitaciones: ['Elegir las herramientas correctas', 'Configurarlas contigo', 'Enseñarle a tu equipo a usarlas'],
};

/** Kind of animated mini visual per service slug (falls back to "nfc"). */
export const vizKind: Record<string, string> = { nfc: 'nfc', web: 'web', automatizaciones: 'flow', branding: 'brand', estrategia: 'talk', capacitaciones: 'learn' };

/** Profiles shown as public examples, in order. Others stay reachable by their own link only. */
export const showcase = [
  { href: '/p/gianluigi-hernandez', name: 'Gianluigi Hernández', what: 'Perfil del fundador: terminal, lluvia de código y tarjeta que gira.', tag: 'Marca personal', c: '#c8ff3d' },
  { href: '/p/mauricio-zelaya', name: 'Mauricio Zelaya', what: 'Asesor comercial: la tarjeta impresa gira y abre su perfil.', tag: 'Equipo de ventas', c: '#985dff' },
  { href: '/p/gerardo-machado', name: 'Gerardo Machado', what: 'Fotógrafo: su retrato se revela como en un cuarto oscuro.', tag: 'Creativo', c: '#ff8a00' },
  { href: '/p/dr-juan-carlos-hernandez-guinea', name: 'Dr. Juan Carlos Hernández Guinea', what: 'Médico: consultorios, emergencias y reseñas por sede.', tag: 'Salud', c: '#78dabb' },
  { href: '/p/armonico-restobar/menu', name: 'Armónico Restobar', what: 'Restaurante: menú con fotos y una carta por platillo.', tag: 'Menú digital', c: '#e8c27a' },
  { href: '/p/grupo-q/gianluigi-hernandez', name: 'Grupo Q (demo)', what: 'Agencia de autos: manuales, requisitos y prueba de manejo.', tag: 'Concesionario', c: '#ffc93c' },
];

/** "How the cards are used" video for /servicios#nfc. Empty: the section shows the animation only.
 *  Put the video's URL here (an MP4 in /public or a Wix Media link) and it appears under it. */
export const nfcVideo = '';
/** Old anchors that other pages and printed links may still use → the catalog card they mean. */
export const anchorAlias: Record<string, string> = { automatizaciones: 'automatizacion' };

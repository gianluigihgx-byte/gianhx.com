export const intakePath = '/solicitar-perfil';
export const formId = '6f580e2c-a64a-423b-b7f3-0493d3449522';

export const plans = {
  'Estándar': { description: 'Comparte quién eres y cómo contactarte desde un solo perfil.', limit: 5 },
  Plus: { description: 'Destaca tus servicios y una acción principal para tus clientes.', limit: 10 },
  Personalizado: { description: 'Arma un perfil con las secciones y los materiales que necesita tu marca.', limit: 10 },
} as const;

export const finishes = ['Negra', 'Blanca'] as const;

export const palettes = [
  { name: 'Negro Ónix', colors: ['#141518', '#73767c', '#f5f6f8'], legacy: 'Monocromática' },
  { name: 'Verde Esmeralda', colors: ['#0e392e', '#238873', '#c9f0d9'], legacy: 'Verde bosque' },
  { name: 'Azul Medianoche', colors: ['#111c3f', '#4c72b5', '#dbe8ff'], legacy: 'Azul noche' },
  { name: 'Terracota Atelier', colors: ['#492d27', '#c2765d', '#f4dfcf'], legacy: 'Tonos tierra' },
  { name: 'Champagne Dorado', colors: ['#29241b', '#c9a162', '#f8ecd6'] },
  { name: 'Borgoña Reserva', colors: ['#431628', '#9e4163', '#f5d5de'] },
  { name: 'Violeta Amatista', colors: ['#30224e', '#795cb1', '#e8def8'] },
  { name: 'Azul Pacífico', colors: ['#10365e', '#258cbc', '#d6eff9'] },
  { name: 'Salmón Coral', colors: ['#512c33', '#ee826f', '#ffe2d3'] },
  { name: 'Oliva Botánico', colors: ['#323b1d', '#859651', '#eff1cf'] },
  { name: 'Rosa Cuarzo', colors: ['#553640', '#c98b9c', '#f4dce2'] },
  { name: 'Menta Glaciar', colors: ['#153c40', '#61b6ae', '#d8f3ed'] },
] as const;

export const primarySocials = [
  { key: 'facebook', name: 'Facebook' },
  { key: 'instagram', name: 'Instagram' },
  { key: 'tiktok', name: 'TikTok' },
] as const;

export const extraChannels = ['WhatsApp', 'Teléfono', 'Correo', 'X (Twitter)', 'LinkedIn', 'Sitio web', 'Catálogo', 'Otro'] as const;
export const urlChannels = ['Sitio web', 'Catálogo'] as const;
export const maintenanceOptions = ['Sí, me interesa', 'Por ahora no', 'Quiero más información'] as const;

// Grupo Q — sales-agent profiles (Ford & Mazda). One entry per agent; the dealer data is shared.
// Models and document requirements come from the Grupo Q profile the client sent (punto-tec.com,
// screenshots of December 2026). A manual or document link stays empty until the client sends
// its URL: the page then offers to request it by WhatsApp instead of inventing a link.

export interface Agent {
  slug: string;
  name: string;
  first: string;
  role: string;
  phone: string;        // E.164 digits, no +
  phoneLabel: string;
  email: string;
  photo: string;
  demo?: boolean;
}

export interface Model { name: string; manual: string }
export interface Segment { key: string; name: string; docs: string[]; download: string }

export const agents: Record<string, Agent> = {
  'gianluigi-hernandez': {
    slug: 'gianluigi-hernandez',
    name: 'Gianluigi Hernández',
    first: 'Gianluigi',
    role: 'Asesor de ventas Ford y Mazda',
    phone: '50362217476',
    phoneLabel: '+503 6221 7476',
    email: 'gianluigi.ghx@gmail.com',
    photo: '/portfolio/gianluigi-480.webp',
    demo: true,
  },
};

export const brands: { key: 'ford' | 'mazda'; name: string; logo: string; models: Model[] }[] = [
  {
    key: 'ford',
    name: 'Ford',
    logo: '/grupoq/ford.webp',
    models: [
      { name: 'Ford Escape Active', manual: '' },
      { name: 'Ford Everest', manual: '' },
      { name: 'Ford Explorer', manual: '' },
      { name: 'Ford Ranger XTL', manual: '' },
      { name: 'Ford Ranger Raptor (Diésel)', manual: '' },
      { name: 'Ford Ranger Raptor (Gasolina)', manual: '' },
      { name: 'Ford Ranger Wildtrak', manual: '' },
      { name: 'Ford Territory Titanium', manual: '' },
      { name: 'Ford Territory Trend', manual: '' },
    ],
  },
  {
    key: 'mazda',
    name: 'Mazda',
    logo: '/grupoq/mazda.webp',
    models: [
      { name: 'Mazda 2', manual: '' },
      { name: 'Mazda BT-50', manual: '' },
      { name: 'Mazda BT-50 High Plus', manual: '' },
      { name: 'Mazda CX-5', manual: '' },
      { name: 'Mazda CX-30', manual: '' },
      { name: 'Mazda CX-60 (Híbrido)', manual: '' },
      { name: 'Mazda CX-60 (Gasolina)', manual: '' },
      { name: 'Mazda CX-90 High Plus', manual: '' },
    ],
  },
];

export const segments: Segment[] = [
  {
    key: 'asalariado', name: 'Asalariado', download: '',
    docs: ['DUI y NIT', 'Carnet de residente (para extranjeros)', 'Licencia de conducir', 'Constancia de salario', 'Estado de cuenta AFP (último año)', 'Declaración de Renta', 'Recibo de agua o luz', 'Estado de cuenta bancario (12 meses)', '2 referencias familiares', '2 referencias personales'],
  },
  {
    key: 'comerciante', name: 'Comerciante', download: '',
    docs: ['DUI y NIT', 'Carnet de residente (para extranjeros)', 'Licencia de conducir', 'Carnet de IVA', 'Declaraciones de IVA (últimas 6)', 'Declaración de Renta', 'Estado de cuenta bancario (12 meses)', 'Recibo de agua o luz', '2 referencias personales', '2 referencias familiares'],
  },
  {
    key: 'empresas', name: 'Empresas', download: '',
    docs: ['Escritura de constitución', 'DUI (representante legal)', 'NIT (empresa)', 'Credencial de representante legal vigente', 'Carnet de IVA (empresa)', 'Recibo de agua o luz', 'Estados financieros (Balance General y Estado de Resultados) de 2022, 2023 y 2024', 'Declaraciones de IVA (últimas 6)', 'Declaración de Renta', 'Matrícula de comercio (vigente)', 'Licencia de conducir (representante legal)'],
  },
];

export const wa = (phone: string, text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

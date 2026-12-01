import type { APIRoute } from 'astro';
import { brand } from '../../portfolio/brand';
import { extraChannels, finishes, formId, maintenanceOptions, palettes, plans, primarySocials, urlChannels } from '../../nfc/intake';
import { wixFetch } from '../../wix/sdk';
import { maxAttachmentBytes, maxCombinedBytes, maxDocuments } from '../../nfc/attachment-rules';
import { AttachmentRequestError, identifyAttachment, readMultipart, savePrivateAttachment } from '../../nfc/private-attachments';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const siteOrigins = [brand.origin, 'https://www.gianhx.com', 'https://gianhx.com'];

function reply(status: number, message?: string): Response {
  return Response.json(message ? { message } : { ok: true }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function isLink(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password;
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request, url }) => {
  const origin = request.headers.get('origin');
  if (origin !== url.origin && !siteOrigins.includes(origin ?? '')) {
    return reply(403, 'Abre el formulario en GIANHX e inténtalo de nuevo.');
  }
  const contentType = request.headers.get('content-type') ?? '';
  let fields: FormData | URLSearchParams;
  try {
    if (contentType.startsWith('multipart/form-data;')) {
      fields = await readMultipart(request, contentType);
    } else if (contentType.startsWith('application/x-www-form-urlencoded')) {
      const body = await request.text();
      if (body.length > 24000) return reply(413, 'El formulario supera el tamaño permitido.');
      fields = new URLSearchParams(body);
    } else {
      return reply(415, 'No pudimos leer los datos del formulario.');
    }
  } catch (error) {
    return error instanceof AttachmentRequestError
      ? reply(error.status, error.message)
      : reply(400, 'No pudimos leer los datos del formulario.');
  }
  if (fields.get('website')) return reply(400, 'No pudimos validar la solicitud.');

  const read = (key: string) => {
    const value = fields.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const plan = read('plan');
  const finish = read('finish');
  const paletteValue = read('palette');
  const palette = palettes.find(item => item.name === paletteValue || ('legacy' in item && item.legacy === paletteValue));
  if (!Object.hasOwn(plans, plan) || !finishes.some(item => item === finish) || !palette) {
    return reply(400, 'Elige un tipo de perfil, una tarjeta y una paleta.');
  }

  const firstName = read('firstName');
  const lastName = read('lastName');
  const splitName = fields.has('firstName') || fields.has('lastName');
  const legacyName = read('name');
  if (splitName
    ? !firstName || !lastName || firstName.length > 60 || lastName.length > 60
    : !legacyName || legacyName.length > 100) {
    return reply(400, 'Completa tu nombre y apellido.');
  }
  const name = splitName ? `${firstName} ${lastName}` : legacyName;
  const customCard = read('customCard') === 'yes';
  const occupation = read('occupation');
  const bio = read('bio');
  const email = read('replyEmail');
  if (!occupation || occupation.length > 120 || !bio || bio.length > 600 || email.length > 254 || !emailPattern.test(email)) {
    return reply(400, 'Revisa tu nombre, ocupación, presentación y correo.');
  }

  const values = fields.getAll('contactValue');
  const types = fields.getAll('channel');
  const { limit } = plans[plan as keyof typeof plans];
  if (values.length !== types.length || values.length > limit) {
    return reply(400, `Puedes incluir hasta ${limit} datos de contacto o redes para este perfil.`);
  }
  const contacts: string[] = [];
  for (const { key, name: socialName } of primarySocials) {
    const value = read(key);
    if (!value) continue;
    if (value.length > 250 || (!isLink(value) && !/^@?[\w.À-ſ-]+$/.test(value))) {
      return reply(400, `Ingresa un enlace o usuario válido para ${socialName}.`);
    }
    contacts.push(`${socialName}: ${value}`);
  }
  for (const [index, input] of values.entries()) {
    const type = types[index];
    if (typeof input !== 'string' || typeof type !== 'string') return reply(400, 'Revisa los datos en Contacto y redes.');
    const value = input.trim();
    if (!value) continue;
    const recognized = extraChannels.some(channel => channel === type)
      || (!splitName && primarySocials.some(({ name }) => name === type));
    const valid = recognized && value.length <= 250 && (
      type === 'Correo' ? emailPattern.test(value) : urlChannels.some(channel => channel === type) ? isLink(value) : true
    );
    if (!valid) return reply(400, 'Revisa los datos en Contacto y redes.');
    contacts.push(`${type}: ${value}`);
  }

  if (contacts.length > limit) {
    return reply(400, `Puedes incluir hasta ${limit} datos de contacto o redes para este perfil.`);
  }

  const photo = read('photo');
  const logo = read('logo');
  if ([photo, logo].some(value => value && (value.length > 800 || !isLink(value)))) {
    return reply(400, 'Revisa que los enlaces de la foto y el logo empiecen con http:// o https://.');
  }

  let details: string[] = [];
  if (plan === 'Plus') {
    const services = read('services');
    const action = read('primaryAction') || read('action');
    if (services.length > 400 || action.length > 120) return reply(400, 'Acorta los detalles del perfil Plus.');
    details = [services && `Servicios: ${services}`, action && `Acción principal: ${action}`];
  }
  if (plan === 'Personalizado') {
    const brief = read('brief');
    const materials = read('materials');
    const maintenance = read('maintenance');
    if (brief.length > 1000 || materials.length > 1000 || (maintenance && !maintenanceOptions.some(option => option === maintenance))) {
      return reply(400, 'Revisa los detalles del perfil personalizado.');
    }
    if (materials.split('\n').some(line => line.trim() && !isLink(line.trim()))) {
      return reply(400, 'Añade un enlace válido por línea en los materiales.');
    }
    details = [brief && `Proyecto: ${brief}`, materials && `Materiales:\n${materials}`, maintenance && `Actualizaciones: ${maintenance}`];
  }

  const attachedFiles = (key: string) => fields.getAll(key).filter(
    (value): value is File => typeof value !== 'string' && value.size > 0
  );
  const photos = attachedFiles('photoFile');
  const logos = attachedFiles('logoFile');
  const documents = attachedFiles('documents');
  if (photos.length > 1 || logos.length > 1 || documents.length > maxDocuments) {
    return reply(400, 'Adjunta una foto, un logo y hasta tres materiales.');
  }
  if (documents.length && plan !== 'Personalizado') {
    return reply(400, 'Selecciona Personalizado para adjuntar materiales adicionales.');
  }

  const attachments = [
    ...photos.map(file => ({ file, label: 'foto', imageOnly: true })),
    ...logos.map(file => ({ file, label: 'logo', imageOnly: true })),
    ...documents.map((file, index) => ({ file, label: `material-${index + 1}`, imageOnly: false })),
  ];
  if (attachments.some(({ file }) => file.size > maxAttachmentBytes)) {
    return reply(413, 'Cada archivo puede pesar hasta 5 MB.');
  }
  if (attachments.reduce((total, { file }) => total + file.size, 0) > maxCombinedBytes) {
    return reply(413, 'Los archivos pueden sumar hasta 10 MB.');
  }

  if (attachments.length) {
    try {
      const reference = 'NFC-' + crypto.randomUUID().split('-').slice(0, 2).join('');
      const validated = await Promise.all(attachments.map(async ({ file, label, imageOnly }) => {
        const format = await identifyAttachment(file, imageOnly);
        return { file, mimeType: format.mime, fileName: `${reference}-${label}.${format.extension}` };
      }));
      const names = await Promise.all(validated.map(savePrivateAttachment));
      details.push(`Adjuntos privados en Wix › Adjuntos de solicitudes NFC\n${names.join('\n')}`);
    } catch (error) {
      if (error instanceof AttachmentRequestError) return reply(error.status, error.message);
      console.warn('Wix Media could not store NFC attachments');
      return reply(502, 'No pudimos subir los archivos. Tus datos siguen en el formulario. Inténtalo de nuevo.');
    }
  }

  if (customCard) details.unshift('Solicitó una tarjeta NFC personalizada.');
  const submissions = {
    tipo_nfc: plan,
    nombre_nfc: name,
    ocupacion_nfc: occupation,
    bio_nfc: bio,
    correo_nfc: email,
    diseno_nfc: `${customCard ? 'Personalizada · Base' : 'Tarjeta'} ${finish.toLowerCase()} · Paleta ${palette.name}`,
    ...(contacts.length && { contactos_nfc: contacts.join('\n') }),
    ...(photo && { foto_nfc: photo }),
    ...(logo && { logo_nfc: logo }),
    ...(details.some(Boolean) && { detalles_nfc: details.filter(Boolean).join('\n\n') }),
  };

  try {
    const result = await wixFetch('/form-submission-service/v4/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submission: { formId, submissions } }),
    });
    const receipt = await result.json();
    if (result.ok && receipt.submission?.id) return reply(200);
    console.warn('Wix Forms rejected NFC intake', result.status, receipt.details?.applicationError?.code ?? '');
    if (result.status === 429) return reply(429, 'Se han enviado varias solicitudes. Inténtalo en unos minutos.');
  } catch {
    console.warn('Wix Forms NFC intake request failed');
  }

  return reply(502, 'No pudimos confirmar el envío. Inténtalo de nuevo en unos minutos.');
};

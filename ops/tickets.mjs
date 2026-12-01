import { randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';

export const statuses = ['recibido', 'en-revision', 'pendiente', 'aprobado', 'en-ejecucion', 'resuelto', 'cerrado'];
const guid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
const productPath = /^\/(?:p|stand)\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/menu)?$/;
const namespace = 'wix.form_app.form';
const ticketCollection = 'GIANHXTickets';
const historyCollection = 'GIANHXTicketHistory';

export function connectWix({ apiKey, siteId, fetcher = fetch }) {
  if (!apiKey || !guid.test(siteId ?? '')) throw new Error('Configura WIX_SITE_ID y WIX_API_KEY.');
  return async (method, path, body) => {
    const response = await fetcher('https://www.wixapis.com' + path, {
      method,
      headers: { Authorization: apiKey, 'wix-site-id': siteId, 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!response.ok) {
      const error = new Error(`Wix respondió HTTP ${response.status}.`);
      error.status = response.status;
      throw error;
    }
    return response.json();
  };
}

async function getItem(request, collection, id) {
  const response = await request('POST', '/wix-data/v2/items/query', {
    dataCollectionId: collection,
    query: { filter: { _id: id }, paging: { limit: 1 } },
  });
  return response.dataItems?.[0] ?? null;
}

async function insertItem(request, collection, id, data) {
  const response = await request('POST', '/wix-data/v2/items', {
    dataCollectionId: collection, dataItem: { id, data },
  });
  if (!response.dataItem?.id) throw new Error('Wix no devolvió el identificador.');
  return response.dataItem;
}

export async function importSubmission(request, { submissionId, formId, product }) {
  if (!guid.test(submissionId ?? '') || !guid.test(formId ?? '')) throw new Error('IDs de Wix Forms inválidos.');
  if (product && !productPath.test(product)) throw new Error('Ruta de producto inválida.');
  const response = await request('GET', '/form-submission-service/v4/submissions/' + submissionId);
  const submission = response.submission;
  if (submission?.id !== submissionId || submission.formId !== formId || submission.namespace !== namespace ||
      submission.status !== 'CONFIRMED' || !guid.test(submission.contactId ?? '')) {
    throw new Error('El envío debe estar confirmado, pertenecer al formulario configurado y tener un contacto CRM.');
  }
  const existing = await getItem(request, ticketCollection, submissionId);
  if (existing) return { id: existing.id, created: false };
  const fields = {
    formId, contactId: submission.contactId, initialStatus: 'recibido', source: 'Wix Forms',
    ...(product ? { productPath: product } : {}),
  };
  try {
    const item = await insertItem(request, ticketCollection, submissionId, fields);
    return { id: item.id, created: true };
  } catch (error) {
    // An overlapping import or a lost write acknowledgment can leave the ticket committed.
    const saved = await getItem(request, ticketCollection, submissionId).catch(() => null);
    if (saved) return { id: saved.id, created: false };
    throw error;
  }
}

export async function addHistory(request, { ticketId, status, note = '', eventId = randomUUID() }) {
  if (!guid.test(ticketId ?? '') || !guid.test(eventId)) throw new Error('ID de solicitud o evento inválido.');
  if (!statuses.includes(status) || note.length > 1000) throw new Error('Estado no admitido o nota demasiado larga.');
  if (!await getItem(request, ticketCollection, ticketId)) throw new Error('Solicitud inexistente.');
  const data = { ticketId, status, note };
  try {
    return await insertItem(request, historyCollection, eventId, data);
  } catch (error) {
    const saved = await getItem(request, historyCollection, eventId).catch(() => null);
    if (saved?.data?.ticketId === ticketId && saved.data.status === status && saved.data.note === note) return saved;
    throw error;
  }
}

export async function ticketStatus(request, ticketId) {
  if (!guid.test(ticketId ?? '')) throw new Error('ID de solicitud inválido.');
  const ticket = await getItem(request, ticketCollection, ticketId);
  if (!ticket) throw new Error('Solicitud inexistente.');
  const latest = await request('POST', '/wix-data/v2/items/query', {
    dataCollectionId: historyCollection,
    query: { filter: { ticketId }, sort: [{ fieldName: '_createdDate', order: 'DESC' }, { fieldName: '_id', order: 'DESC' }], paging: { limit: 1 } },
  });
  return { id: ticketId, status: latest.dataItems?.[0]?.data?.status ?? ticket.data.initialStatus };
}

async function main() {
  const [command, id, value, note, eventId] = process.argv.slice(2);
  const request = connectWix({ apiKey: process.env.WIX_API_KEY, siteId: process.env.WIX_SITE_ID });
  if (command === 'import') {
    console.log(JSON.stringify(await importSubmission(request, { submissionId: id, formId: process.env.WIX_FORM_ID, product: value })));
  } else if (command === 'status') {
    console.log(JSON.stringify(await ticketStatus(request, id)));
  } else if (command === 'add-history') {
    const event = await addHistory(request, { ticketId: id, status: value, note, eventId });
    console.log(JSON.stringify({ id: event.id, status: value }));
  } else {
    throw new Error('Usa import, status o add-history.');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

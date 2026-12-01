import type { APIRoute } from 'astro';
import { getItemBy } from '../../wix/cms/items';
import { permanentDestination, publicIdPattern } from '../../products/policy';
import { routeRegistryCollection } from '../../products/settings';

const headers = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex',
  'Content-Type': 'text/plain; charset=utf-8',
};
const missing = () => new Response('Enlace no disponible', { status: 404, headers });

export const GET: APIRoute = async ({ params }) => {
  const publicId = params.publicId ?? '';
  if (!publicIdPattern.test(publicId)) return missing();
  try {
    const record = await getItemBy(routeRegistryCollection, '_id', publicId);
    const location = record?.enabled === true ? permanentDestination(record.destination) : null;
    return location ? new Response(null, { status: 307, headers: { ...headers, Location: location } }) : missing();
  } catch {
    return new Response('Enlace temporalmente no disponible', { status: 503, headers });
  }
};
export const HEAD = GET;

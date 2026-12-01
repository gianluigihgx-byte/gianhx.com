import type { APIRoute } from 'astro';
import { legacyPaths } from '../products/legacy-paths.mjs';

export const GET: APIRoute = ({ url }) => {
  const pathname = url.pathname.replace(/\/$/, '');
  const destination = Object.hasOwn(legacyPaths, pathname) ? legacyPaths[pathname] : null;
  return destination
    ? new Response(null, { status: 308, headers: { Location: destination + url.search } })
    : new Response('Página no disponible', { status: 404 });
};
export const HEAD = GET;

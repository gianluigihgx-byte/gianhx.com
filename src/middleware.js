import { defineMiddleware } from 'astro:middleware';

const marlonProfile = /^\/p\/marlon-mendez\/?$/;
const wixPageTitle = /<title\b[^>]*\s+wix-seo-tag="true"[^>]*>[^<]*<\/title>/gi;
const wixSocialTitle = /<meta\b(?=[^>]*\s+wix-seo-tag="true")(?=[^>]*\s+(?:property="og:title"|name="twitter:title"))[^>]*>/gi;

export const onRequest = defineMiddleware(async ({ url }, next) => {
  const response = await next();
  if (!marlonProfile.test(url.pathname) || !response.ok || !response.body ||
      !response.headers.get('Content-Type')?.startsWith('text/html')) return response;

  // Wix adds its generic route titles after the profile has rendered its CMS title.
  const html = await response.text();
  const corrected = html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, (head) =>
    head.replace(wixPageTitle, '').replace(wixSocialTitle, '')
  );
  const headers = new Headers(response.headers);
  if (corrected !== html) {
    headers.delete('Content-Length');
    headers.delete('ETag');
  }
  return new Response(corrected, { status: response.status, statusText: response.statusText, headers });
});

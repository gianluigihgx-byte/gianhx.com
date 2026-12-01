// QR codes drawn as one SVG path: vector, sharp at any print size.
import qrcode from 'qrcode-generator';

export function qrModules(text: string) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let path = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
  return { n, path };
}

/** A standalone SVG file with the 4-module quiet zone printers and scanners expect. */
export function qrSvgFile(text: string, opts: { dark?: string; light?: string; title?: string } = {}) {
  const { n, path } = qrModules(text);
  const q = 4;
  const size = n + q * 2;
  const title = (opts.title ?? text).replace(/[<&>]/g, '');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-q} ${-q} ${size} ${size}" width="1024" height="1024" shape-rendering="crispEdges">
<title>${title}</title>
<rect x="${-q}" y="${-q}" width="${size}" height="${size}" fill="${opts.light ?? '#ffffff'}"/>
<path d="${path}" fill="${opts.dark ?? '#050806'}"/>
</svg>
`;
}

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

/**
 * The GIANHX card style: round dot modules, soft-cornered finder eyes and a clear centre for Gian.
 * Uses error correction "H" so the covered centre still scans. Returns SVG inner markup in
 * module units (0..n), plus n; the caller wraps it with its own quiet zone and background.
 */
export function qrDots(text: string, opts: { dark?: string; logoRatio?: number } = {}) {
  const qr = qrcode(0, 'H');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const dark = opts.dark ?? '#050806';
  const hole = Math.ceil(n * (opts.logoRatio ?? 0.2)) | 1; // odd, centred
  const h0 = (n - hole) / 2;
  const inFinder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  const inHole = (r: number, c: number) => r >= h0 - 0.5 && r < h0 + hole - 0.5 && c >= h0 - 0.5 && c < h0 + hole - 0.5;
  let dots = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!qr.isDark(r, c) || inFinder(r, c) || inHole(r, c)) continue;
    dots += `<circle cx="${c + 0.5}" cy="${r + 0.5}" r="0.47"/>`;
  }
  const eye = (x: number, y: number) =>
    `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.8" fill="none" stroke="${dark}" stroke-width="1"/>` +
    `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.9" fill="${dark}"/>`;
  const eyes = eye(0, 0) + eye(n - 7, 0) + eye(0, n - 7);
  return { n, body: `<g fill="${dark}">${dots}</g>${eyes}`, hole: { x: h0, size: hole } };
}

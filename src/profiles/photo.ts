// A profile photo embedded in a contact card: phones ignore a PHOTO given as a URL, so the
// image is fetched small (400×400) and inlined as base64. Null when it can't be used.
import { imgSrc } from '../wix/media';

export async function photoOf(value: unknown): Promise<{ base64: string; type: string } | null> {
  if (typeof value !== 'string' || !value) return null;
  try {
    const res = await fetch(imgSrc(value, 400, 400));
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') ?? '';
    if (!/jpe?g|png/.test(ct)) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length > 250_000) return null;
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return { base64: btoa(bin), type: ct.includes('png') ? 'PNG' : 'JPEG' };
  } catch {
    return null;
  }
}

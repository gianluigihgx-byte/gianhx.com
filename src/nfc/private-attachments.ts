import { auth } from '@wix/essentials';
import { files } from '@wix/media';
import { maxCombinedBytes } from './attachment-rules';

const folderId = '9e8906ad89d64c0b9f41f2bed3fdef1a';
const generateUploadUrl = auth.elevate(files.generateFileUploadUrl);

const signatures = [
  { mime: 'image/jpeg', extension: 'jpg', bytes: [0xff, 0xd8, 0xff] },
  { mime: 'image/png', extension: 'png', bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] },
  { mime: 'image/webp', extension: 'webp', bytes: [0x52, 0x49, 0x46, 0x46], suffix: [0x57, 0x45, 0x42, 0x50] },
  { mime: 'application/pdf', extension: 'pdf', bytes: [0x25, 0x50, 0x44, 0x46, 0x2d] },
] as const;

export class AttachmentRequestError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

export async function readMultipart(request: Request, contentType: string): Promise<FormData> {
  const maxBytes = maxCombinedBytes + 64 * 1024;
  const tooLarge = () => new AttachmentRequestError(413, 'Los archivos pueden sumar hasta 10 MB.');
  if (Number(request.headers.get('content-length')) > maxBytes) throw tooLarge();
  if (!request.body) throw new AttachmentRequestError(400, 'No pudimos leer los archivos.');

  let bytes = 0;
  let limitReached = false;
  const bounded = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      bytes += chunk.length;
      if (bytes > maxBytes) {
        limitReached = true;
        controller.error(tooLarge());
        return;
      }
      controller.enqueue(chunk);
    },
  }));

  try {
    return await new Response(bounded, { headers: { 'Content-Type': contentType } }).formData();
  } catch {
    if (limitReached) throw tooLarge();
    throw new AttachmentRequestError(400, 'No pudimos leer los archivos.');
  }
}

export async function identifyAttachment(file: File, imageOnly: boolean) {
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const format = signatures.find(signature =>
    signature.bytes.every((byte, index) => header[index] === byte)
    && (!('suffix' in signature) || signature.suffix.every((byte, index) => header[index + 8] === byte))
  );
  if (!format || (imageOnly && format.mime === 'application/pdf')) {
    throw new AttachmentRequestError(400, imageOnly
      ? 'Adjunta la foto y el logo en formato JPG, PNG o WebP.'
      : 'Adjunta tus materiales en formato PDF, JPG, PNG o WebP.');
  }
  return format;
}

type Attachment = {
  file: File;
  mimeType: string;
  fileName: string;
};

export async function savePrivateAttachment({ file, mimeType, fileName }: Attachment): Promise<string> {
  const ticket = await generateUploadUrl(mimeType, { fileName, parentFolderId: folderId, private: true });
  if (!ticket.uploadUrl) throw new Error('Wix Media did not return an upload URL');

  const result = await fetch(ticket.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': mimeType },
    body: file,
    signal: AbortSignal.timeout(12000),
  });
  if (!result.ok) throw new Error(`Wix Media upload rejected (${result.status})`);
  const { file: stored } = await result.json();
  if (!stored?.id || stored.private !== true || stored.operationStatus === 'FAILED') {
    throw new Error('Wix Media did not confirm private storage');
  }
  return stored.displayName || fileName;
}

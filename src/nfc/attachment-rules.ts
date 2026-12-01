export const maxAttachmentBytes = 5 * 1024 * 1024;
export const maxCombinedBytes = 10 * 1024 * 1024;
export const maxDocuments = 3;
export const imageTypes = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const documentTypes = ['application/pdf', ...imageTypes] as const;

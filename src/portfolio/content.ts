import { getItemBy } from '../wix/cms/items';

export async function homeContent() {
  return getItemBy('GIANHXSiteContent', '_id', 'home').catch(() => null);
}

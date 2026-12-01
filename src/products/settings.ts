import { getItemBy } from '../wix/cms/items';

export const productSettingsCollection = 'GIANHXProductSettings';
export const routeRegistryCollection = 'GIANHXRouteRegistry';

export async function productSettings(key: string) {
  // Missing records keep the established defaults during rollout and rollback.
  return getItemBy(productSettingsCollection, '_id', key).catch(() => null);
}

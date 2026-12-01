import { queryItems } from "../cms/items";
import type { CmsItem } from "../cms/types";

const COLLECTIONS = {
  categories: "ArmonicoMenuCategories",
  items: "ArmonicoMenuItems",
};

const pageSize = 100;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

interface MenuDish {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: string;
  image: string;
}

interface MenuCategory {
  id: string;
  slug: string;
  title: string;
  dishes: MenuDish[];
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readImage(value: unknown): string {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

async function readCollection(collectionId: string): Promise<CmsItem[]> {
  const results: CmsItem[] = [];
  let hasNext = true;
  while (hasNext) {
    const page = await queryItems(collectionId, {
      sort: [{ field: "sortOrder" }, { field: "_id" }],
      limit: pageSize,
      skip: results.length,
    });
    results.push(...page.items);
    hasNext = page.hasNext && page.items.length > 0;
  }
  return results;
}

export async function readArmonicoMenu(): Promise<MenuCategory[]> {
  const [categories, dishes] = await Promise.all([
    readCollection(COLLECTIONS.categories),
    readCollection(COLLECTIONS.items),
  ]);

  const sections = new Map<string, MenuCategory>();
  const slugs = new Set<string>();
  for (const category of categories) {
    const title = readText(category.title);
    const slug = readText(category.slug);
    if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) continue;
    slugs.add(slug);
    sections.set(category._id, { id: category._id, title, slug, dishes: [] });
  }

  for (const dish of dishes) {
    const category = sections.get(readText(dish.category));
    const title = readText(dish.title);
    const price = dish.price;
    if (!category || dish.available === false || !title || typeof price !== "number" ||
        !Number.isFinite(price) || price < 0) continue;
    category.dishes.push({
      id: dish._id,
      slug: readText(dish.slug),
      title,
      description: readText(dish.description),
      price: money.format(price),
      image: readImage(dish.image),
    });
  }

  return [...sections.values()];
}

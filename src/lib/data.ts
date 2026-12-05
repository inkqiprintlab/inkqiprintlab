import { getCollection } from 'astro:content';
import site from '../content/site.json';
import home from '../content/home.json';

export { site, home };

export type CategoryKey = 'paper' | 'sticker' | 'acrylic' | 'other';
export type GroupKey = 'paper-sticker' | 'acrylic-other';

export const CATEGORIES: Record<CategoryKey, { label: string; group: GroupKey }> = {
  paper: { label: 'งานกระดาษ', group: 'paper-sticker' },
  sticker: { label: 'งานสติกเกอร์', group: 'paper-sticker' },
  acrylic: { label: 'งานอะคริลิก', group: 'acrylic-other' },
  other: { label: 'งานวัสดุอื่นๆ', group: 'acrylic-other' },
};

export const GROUPS: Record<GroupKey, { title: string; subs: CategoryKey[] }> = {
  'paper-sticker': { title: 'งานกระดาษและสติกเกอร์', subs: ['paper', 'sticker'] },
  'acrylic-other': { title: 'งานอะคริลิกและวัสดุอื่นๆ', subs: ['acrylic', 'other'] },
};

export async function getServices() {
  const all = await getCollection('services');
  return all
    .filter((s) => s.data.visible)
    .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'th'));
}

/** Group services of one sub category by `type`, keeping the order of first appearance. */
export function groupByType<T extends { data: { type: string } }>(items: T[]) {
  const map = new Map<string, T[]>();
  for (const it of items) {
    const key = it.data.type;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(it);
  }
  return [...map.entries()].map(([type, list]) => ({ type, list }));
}

export const img = (src?: string) => (src && src.trim() ? src : undefined);

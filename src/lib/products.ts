import { getCollection, type CollectionEntry } from 'astro:content';
import site from '../data/site.json';

export type Product = CollectionEntry<'products'>;

/** Visible products (hidden ones are excluded everywhere, incl. sitemap). */
export async function getProducts() {
  return (await getCollection('products', (p) => p.data.status !== 'hidden')).sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.order - a.data.order,
  );
}

export async function getCategories() {
  return (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
}

export const isSoldOut = (p: Product) => p.data.status === 'sold-out' || p.data.stock === 0;

export const formatPrice = (p: Product) =>
  p.data.price ? `€${p.data.price.toLocaleString('en-IE', { minimumFractionDigits: p.data.price % 1 ? 2 : 0 })}` : 'Price on request';

export function whatsappLink(p: Product) {
  const url = `https://www.poppyflowerboutique.cy/store/p/${p.id}`;
  const price = p.data.price ? ` (€${p.data.price})` : '';
  const msg = `Hi, I would like to order: ${p.data.title}${price}\n${url}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
}

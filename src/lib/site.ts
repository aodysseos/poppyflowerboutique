import site from '../data/site.json';

export { site };

export const waLink = (message = 'Hi, I’d like to place an order') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${site.phone.replace(/\s/g, '')}`;

/** Ordering channels, in the order we want to show them. Wolt/Bolt only appear once their links are set. */
export function orderChannels(message?: string) {
  const o = site.ordering;
  return [
    { id: 'whatsapp', name: 'WhatsApp', text: 'Custom bouquets & any product. You get a photo before it leaves the shop.', href: waLink(message), cta: 'Message us', external: true },
    ...(o.wolt ? [{ id: 'wolt', name: 'Wolt', text: 'Ready-made bouquets and gifts, delivered by Wolt.', href: o.wolt, cta: 'Order on Wolt', external: true }] : []),
    ...(o.bolt ? [{ id: 'bolt', name: 'Bolt Food', text: 'Ready-made bouquets and gifts, delivered by Bolt.', href: o.bolt, cta: 'Order on Bolt Food', external: true }] : []),
    { id: 'phone', name: 'Call or visit', text: `${site.phoneDisplay} · ${site.address.street}, ${site.address.city}`, href: telLink, cta: 'Call the shop', external: false },
  ];
}

/** Images in src/assets/<folder>, looked up by file name (used for CMS-editable image fields). */
const siteImgs = import.meta.glob<{ default: ImageMetadata }>('../assets/site/*.{jpg,jpeg,png,webp}', { eager: true });
const igImgs = import.meta.glob<{ default: ImageMetadata }>('../assets/instagram/*.{jpg,jpeg,png,webp}', { eager: true });
const byName = (map: Record<string, { default: ImageMetadata }>, folder: string, f: string) =>
  map[`../assets/${folder}/${f.split('/').pop()}`]?.default;
export const siteImage = (f: string) => byName(siteImgs, 'site', f);
export const instagramImage = (f: string) => byName(igImgs, 'instagram', f);

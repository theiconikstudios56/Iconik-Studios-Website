// The template shop (RMD-crm BUILD_PLAN 11.10): what's for sale comes from
// Sites when the site is built; Buy asks Sites' shop-checkout for a Stripe
// Checkout page and goes there. Prices are Stripe's own: the browser only
// says which template and which plan, where the visit came from (11.14), and
// the Meta Pixel's IDs so the paid sale can be matched to its ad (lib/metaPixel).

import catalog, { type ShopTemplate } from 'virtual:shop-catalog';
import { arrival } from './arrival';
import { metaIds, metaInitiateCheckout } from './metaPixel';
import { trackShopStep } from './rmdTracking';

export type { ShopTemplate };
export type ShopPlan = 'monthly' | 'yearly';

/**
 * Black Friday (Ricky, 2026-11-23): every template $89 instead of $129, through Cyber Monday.
 * Stripe takes the $40 off at Checkout (Sites shop-checkout: SHOP_SALE_COUPON, until SHOP_SALE_ENDS),
 * so the two must end together. Outside the window the shop shows its normal prices again by itself.
 */
export const SALE = {
  name: 'Black Friday',
  starts: Date.parse('2026-11-23T07:00:00Z'), // Mon Nov 23, 12:00 AM Arizona
  ends: Date.parse('2026-12-01T07:00:00Z'), // Mon Nov 30, 11:59 PM Arizona
  off: 4000,
  endsLabel: 'Mon, Nov 30',
};
export const saleOn = (now = Date.now()) => now >= SALE.starts && now < SALE.ends;

export const shop = catalog && saleOn()
  ? { ...catalog, templates: catalog.templates.map((t) => ({ ...t, was: t.price, price: Math.max(0, t.price - SALE.off) })) }
  : catalog;

/** Set once the Sites project is online (Vercel: VITE_SHOP_CHECKOUT_URL); until then Buy says it's opening soon. */
const CHECKOUT: string | undefined = import.meta.env.VITE_SHOP_CHECKOUT_URL || undefined;
export const canBuy = Boolean(shop && CHECKOUT);

// Each template's pictures, taken from its live demo (in src/assets/images/web/templates).
const pictures = import.meta.glob<string>('../assets/images/web/templates/*.webp', { eager: true, import: 'default' });
export const pictureOf = (slug: string, kind: 'hero' | 'full' | 'reel' | 'phone') => pictures[`../assets/images/web/templates/${slug}-${kind}.webp`];

export const money = (cents: number) => `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: cents % 100 ? 2 : 0 })}`;

/** Each industry the shop sells for, in catalogue order, with its address slug ("HVAC & plumbing" → hvac-plumbing). */
export const industries = (shop?.templates ?? []).reduce<{ label: string; slug: string; count: number }[]>((list, t) => {
  const found = list.find((i) => i.label === t.industry);
  if (found) found.count++;
  else list.push({ label: t.industry, slug: t.industry.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), count: 1 });
  return list;
}, []);

/** "Drop 002": always three digits (Ricky, 2026-11-02). */
export const dropLabel = (drop: number) => `Drop ${String(drop).padStart(3, '0')}`;
/** The templates in one drop, in the order they shipped. */
export const inDrop = (drop: number) => shop?.templates.filter((t) => t.drop === drop) ?? [];
/** A template's number within its own drop ("01" of Drop 002). */
export const dropNumber = (template: ShopTemplate) => String(inDrop(template.drop).findIndex((t) => t.key === template.key) + 1).padStart(2, '0');
export const templateBySlug = (slug: string | undefined) => shop?.templates.find((t) => t.slug === slug);

/** A one-use code from a Founding 5 link (…/templates/<slug>?code=F5-XXXX; Ricky, 2026-12-10), kept for the visit
 *  so it survives moving between pages. Sites' shop-checkout checks it with Stripe; the page never shows a code box. */
const SHOP_CODE_KEY = 'iconik-shop-code';
const shopCode: string | undefined = (() => {
  if (typeof window === 'undefined') return undefined;
  try {
    const fromLink = new URLSearchParams(window.location.search).get('code')?.trim();
    if (fromLink && /^[A-Za-z0-9_-]{3,40}$/.test(fromLink)) sessionStorage.setItem(SHOP_CODE_KEY, fromLink);
    return sessionStorage.getItem(SHOP_CODE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
})();

/** Opens Stripe Checkout for the template and plan, or throws with a message to show. */
export async function buy(template: ShopTemplate, plan: ShopPlan): Promise<void> {
  if (!CHECKOUT) throw new Error('The shop opens soon. Please check back shortly.');
  metaInitiateCheckout(template, plan, shop?.currency ?? 'usd');
  trackShopStep('buy-tap');
  let response: Response;
  try {
    response = await fetch(CHECKOUT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ template_key: template.key, plan, attribution: arrival, meta: metaIds(), ...(shopCode ? { code: shopCode } : {}) }),
    });
  } catch {
    trackShopStep('checkout-error');
    throw new Error('We couldn’t reach checkout. Check your connection and try again.');
  }
  const body = (await response.json().catch(() => ({}))) as { url?: string; message?: string };
  if (!response.ok || !body.url?.startsWith('https://')) {
    trackShopStep('checkout-error');
    throw new Error(body.message ?? 'Checkout didn’t open. Please try again in a moment.');
  }
  trackShopStep('checkout-open');
  window.location.assign(body.url);
}

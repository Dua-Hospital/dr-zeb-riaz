// Central site config. Production domain confirmed 2026-11-14: drzebriaz.com (Vercel project dr-zeb-riaz, with www.drzebriaz.com).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://drzebriaz.com';

// Bookings are WhatsApp only, on 0314 7122944 (client update 2026-12-06; was 0335 8028888).
export const WHATSAPP_NUMBER = '923147122944';

/** Dua Hospital's own website, linked from the footer (client-supplied 2026-11-14). */
export const DUA_HOSPITAL_URL = 'https://duahospital.pk';

export type Locale = 'en' | 'ur';

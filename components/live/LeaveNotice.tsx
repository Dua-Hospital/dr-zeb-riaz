'use client';

import { getContent } from '@/lib/content';
import { isOnLeave } from '@/lib/campaign';
import { bookingHref } from '@/lib/links';
import { WHATSAPP_NUMBER, type Locale } from '@/lib/site';
import { Icon } from '../icons';
import { useKarachiNow } from './useKarachiNow';

/**
 * The leave alert above the hero, as on Dr Hasan's site. Added after hydration, so it shows
 * only during the leave and goes away by itself afterwards.
 */
export function LeaveNotice({ locale }: { locale: Locale }) {
  const now = useKarachiNow();
  if (!now || !isOnLeave(now.date)) return null;
  const l = getContent(locale).leave;
  return (
    <div className="leave" role="status">
      <Icon name="cal" />
      <div>
        <b>{l.heading}</b>
        {l.body}
      </div>
      <a className="btn btn-pri wa-link" href={bookingHref(locale, 'online')} target="_blank" rel="noopener">
        <Icon name="wa" />
        {l.cta} <span dir="ltr">{WHATSAPP_NUMBER.replace(/^92(\d{3})/, '0$1-')}</span>
      </a>
    </div>
  );
}

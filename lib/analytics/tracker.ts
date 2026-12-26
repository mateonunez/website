import type { AnalyticsEvent } from './events';

declare global {
  interface Window {
    dataLayer?: IArguments[];
  }
}

export const preferenceKey = 'mate.analytics.v1';
export const lifetime = 184 * 86400;
// Keep the existing stream during migration from the personal GTM container.
const id = process.env.NEXT_PUBLIC_GA_ID || (process.env.NEXT_PUBLIC_GTM_ID === 'GTM-K6HX6PK' ? 'G-NZ858439Q2' : '');
let active = false;
let googleEnabled = false;

export function preference(): boolean | null {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || 'null');
    if (saved?.until > Date.now() && typeof saved.allow === 'boolean') return saved.allow;
  } catch {}
  return null;
}

function gtag(..._args: unknown[]) {
  window.dataLayer ??= [];
  // biome-ignore lint/complexity/noArguments: gtag expects an Arguments object in the data layer.
  window.dataLayer.push(arguments);
}

export function startAnalytics() {
  if (active || preference() !== true || location.origin !== 'https://mateonunez.co' || navigator.webdriver) return;
  active = true;
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  // Keep the address bar intact. Never give the tag an initial URL containing search terms or tokens.
  if (
    [...new URLSearchParams(location.search)].some(
      ([key, value]) => !/^utm_(source|medium|campaign)$/.test(key) || !/^[a-z0-9_-]{1,60}$/i.test(value),
    )
  )
    return;
  googleEnabled = true;
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  // GA4 enhanced measurement already observes Next.js history changes.
  gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: lifetime,
    cookie_update: false,
    cookie_flags: 'SameSite=Lax;Secure',
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

export function stopAnalytics() {
  const reload = active;
  active = false;
  googleEnabled = false;
  if (reload) Reflect.set(window, `ga-disable-${id}`, true);
  if (location.origin !== 'https://mateonunez.co') return;
  for (const entry of document.cookie.split(';')) {
    const name = entry.trim().split('=')[0];
    if (name !== '_ga' && name !== `_ga_${id.slice(2)}` && name !== '_gid') continue;
    // biome-ignore lint/suspicious/noDocumentCookie: delete legacy host cookies even without Cookie Store support.
    document.cookie = `${name}=; Max-Age=0; Path=/; Secure`;
    // biome-ignore lint/suspicious/noDocumentCookie: GA also sets domain cookies.
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=mateonunez.co; Secure`;
  }
  if (reload) location.reload();
}

export function parameters(event: AnalyticsEvent) {
  const base = { event_category: event.category };
  switch (event.category) {
    case 'sharing':
      return { ...base, platform: event.platform, content_type: event.content_type };
    case 'external_link':
      return { ...base, link_type: event.link_type };
    case 'terminal':
      return { ...base, duration: event.duration, commands_count: event.commands_count };
    case 'content':
      return { ...base, scroll_depth: event.scroll_depth, reading_time: event.reading_time, duration: event.duration };
    default:
      return base;
  }
}

export const analytics = {
  track(event: AnalyticsEvent) {
    if (googleEnabled && preference() === true) gtag('event', event.action, parameters(event));
  },
};

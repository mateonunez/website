'use client';

import { Analytics } from '@vercel/analytics/react';
import { type ReactNode, useEffect, useState } from 'react';
import { lifetime, preference, preferenceKey, startAnalytics, stopAnalytics } from '@/lib/analytics/tracker';

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function sync() {
      const current = preference();
      setAllowed(current);
      setOpen(current === null);
      if (current) startAnalytics();
      else stopAnalytics();
    }
    function edit() {
      setOpen(true);
      requestAnimationFrame(() => document.getElementById('decline-analytics')?.focus());
    }
    function storage(event: StorageEvent) {
      if (!event.key || event.key === preferenceKey) sync();
    }
    setReady(location.origin === 'https://mateonunez.co' && !navigator.webdriver);
    sync();
    window.addEventListener('storage', storage);
    window.addEventListener('pageshow', sync);
    window.addEventListener('edit-analytics', edit);
    return () => {
      window.removeEventListener('storage', storage);
      window.removeEventListener('pageshow', sync);
      window.removeEventListener('edit-analytics', edit);
    };
  }, []);

  function save(allow: boolean) {
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({ allow, until: Date.now() + lifetime * 1000 }));
    } catch {
      allow = false;
    }
    setAllowed(allow);
    setOpen(false);
    if (allow) startAnalytics();
    else stopAnalytics();
  }

  return (
    <>
      {children}
      {ready && allowed && <Analytics beforeSend={(event) => ({ ...event, url: event.url.split(/[?#]/)[0] })} />}
      {open && (
        <aside
          aria-label="Analytics preferences"
          className="fixed bottom-3 inset-x-3 z-50 mx-auto max-w-lg max-h-[60svh] overflow-auto rounded-xl border bg-background p-4 text-sm text-foreground shadow-lg"
        >
          <p>
            May I use Google Analytics cookies and Vercel Analytics to see which pages and features people use? All
            features work either way.
          </p>
          <details className="mt-2">
            <summary className="cursor-pointer underline">Privacy and your choice</summary>
            <p className="mt-2">
              With permission, Google and Vercel receive visit, device and referral data. Google also measures
              interactions such as article progress, outgoing links, shares and terminal usage. My events omit typed
              commands and clipboard contents. This browser remembers your choice for 184 days. Google cookies last up
              to 184 days. You can withdraw consent in the footer.
            </p>
            <p className="mt-2">
              Vercel still processes requests to serve the site. See{' '}
              <a className="underline" href="https://policies.google.com/technologies/partner-sites">
                Google
              </a>{' '}
              and{' '}
              <a className="underline" href="https://vercel.com/docs/analytics/privacy-policy">
                Vercel
              </a>{' '}
              for details. Contact{' '}
              <a className="underline" href="mailto:me@mateonunez.co">
                Mateo Nunez
              </a>{' '}
              about your data.
            </p>
          </details>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              className="flex-1 rounded-full border p-2 hover:bg-muted"
              id="decline-analytics"
              onClick={() => save(false)}
            >
              Decline
            </button>
            <button type="button" className="flex-1 rounded-full border p-2 hover:bg-muted" onClick={() => save(true)}>
              Accept
            </button>
          </div>
        </aside>
      )}
    </>
  );
}

export function AnalyticsSettings() {
  return (
    <button type="button" className="hover:underline" onClick={() => window.dispatchEvent(new Event('edit-analytics'))}>
      Privacy &amp; analytics
    </button>
  );
}

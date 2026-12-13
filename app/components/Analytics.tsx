'use client';

import Script from 'next/script';
import { useEffect, useRef, useSyncExternalStore } from 'react';

type Consent = { analytics: boolean; marketing: boolean; ts: number };

function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem('cookieConsent');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.analytics !== 'boolean' || typeof parsed?.marketing !== 'boolean' || typeof parsed?.ts !== 'number') return null;
    return parsed as Consent;
  } catch {
    return null;
  }
}

function subscribeConsent(onChanged: () => void) {
  window.addEventListener('cookie-consent-changed', onChanged);
  window.addEventListener('storage', onChanged);
  return () => {
    window.removeEventListener('cookie-consent-changed', onChanged);
    window.removeEventListener('storage', onChanged);
  };
}

function getPermissions() {
  const consent = getConsent();
  return (consent?.analytics === true ? 1 : 0) | (consent?.marketing === true ? 2 : 0);
}

export default function Analytics({ gaId, adsClient }: { gaId: string; adsClient?: string }) {
  const permissions = useSyncExternalStore(subscribeConsent, getPermissions, () => 0);
  const previous = useRef(0);
  useEffect(() => {
    // Removing a script element does not stop scripts that already executed.
    // Reload on withdrawal to clear active tags; stored refusal prevents reloading them.
    if (previous.current & ~permissions) window.location.reload();
    previous.current = permissions;
  }, [permissions]);

  if (!permissions) return null;

  return (
    <>
      {!!(permissions & 1) && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
      </>}
      {!!(permissions & 2) && adsClient && (
        <Script src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClient}`} strategy="afterInteractive" crossOrigin="anonymous" />
      )}
    </>
  );
}

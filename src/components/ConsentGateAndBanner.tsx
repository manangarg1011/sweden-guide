'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';

type ConsentState = 'unknown' | 'granted' | 'denied';

const STORAGE_KEY = 'nyk_analytics_consent';
const CONSENT_EVENT = 'nyk:consent-changed';
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function readConsent(): ConsentState {
  if (typeof window === 'undefined') return 'unknown';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'granted' || saved === 'denied' ? saved : 'unknown';
}

export default function ConsentGateAndBanner() {
  const [consent, setConsent] = useState<ConsentState>('unknown');

  useEffect(() => {
    setConsent(readConsent());
    const sync = () => setConsent(readConsent());
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CONSENT_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updateConsent = (next: Exclude<ConsentState, 'unknown'>) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setConsent(next);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <>
      {consent === 'granted' && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('consent', 'default', {
                analytics_storage: 'granted',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
              });
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === 'unknown' && (
        <div
          role="dialog"
          aria-label="Cookie and analytics preferences"
          className="fixed bottom-4 inset-x-4 z-50 mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <p className="text-xs text-slate-700 leading-relaxed">
            We use optional Google Analytics 4 cookies to understand which Sweden guides and calculators are most useful. See our{' '}
            <Link href="/privacy" className="text-blue-700 font-semibold underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => updateConsent('denied')}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => updateConsent('granted')}
              className="rounded-full bg-[#1558a6] px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
            >
              Accept analytics
            </button>
          </div>
        </div>
      )}
    </>
  );
}
import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Nowyouknow handles privacy, consent-gated Google Analytics 4, cookies, external links, and planned Google AdSense advertising.',
  alternates: {
    canonical: '/privacy',
  },
};

const LAST_UPDATED = '24 December 2026';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Privacy policy"
        badgeIcon={<Shield size={15} />}
        badgeText="Legal · Privacy & Cookies"
        title="Privacy Policy"
        description="Plain-language information about local storage, analytics consent, third-party links, and advertising disclosures."
      />

      <main className="max-w-4xl mx-auto px-5 py-14">
        <article className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm space-y-8 text-sm text-slate-700 leading-relaxed">
          <div className="border-b border-slate-100 pb-4 text-xs text-slate-500">
            Last updated: <strong className="text-slate-800">{LAST_UPDATED}</strong> · Operator:{' '}
            <strong className="text-slate-800">Nowyouknow (nowyouknow.se)</strong>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
            <p>
              Nowyouknow is an informational guide and interactive calculator hub for people moving
              to or living in Sweden. Calculator inputs (such as salary, vacation days, A-kassa
              estimates, or ISK balances) are processed in your browser for simulation purposes and
              are not operated as a regulated financial or tax advisory service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. Consent &amp; Analytics (Google Analytics 4)
            </h2>
            <p>
              We store your analytics preference locally so we can honor your choice. Google
              Analytics 4 scripts are intended to load only after you opt in, helping measure which
              guides and tools are useful without collecting account registrations on this site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. Advertising &amp; Cookies (Google AdSense)
            </h2>
            <p>
              When advertising is enabled, third-party vendors—including Google—may use cookies or
              similar technologies to serve and measure ads in line with applicable EEA/Swedish
              privacy rules and consent requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. External Links &amp; Your Rights
            </h2>
            <p>
              Our guides link to Swedish authorities (such as Skatteverket, Migrationsverket,
              Polisen, and 1177) and third-party services; their privacy policies govern once you
              leave <code>nowyouknow.se</code>. Under GDPR, you can request access, correction, or
              deletion of any personal data you send us directly, or complain to{' '}
              <a
                href="https://www.imy.se/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-semibold underline"
              >
                Integritetsskyddsmyndigheten (IMY)
              </a>
              .
            </p>
          </section>

          <section className="space-y-2 pt-2 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">5. Contact</h2>
            <p>
              Questions about this policy can be sent to{' '}
              <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded">
                privacy@nowyouknow.se
              </span>
              . See also our{' '}
              <Link href="/topics/work-and-money" className="text-blue-700 font-semibold underline">
                Work &amp; Money guide
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <TopicPageFooter />
    </div>
  );
}
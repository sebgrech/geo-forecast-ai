import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-bg-navy">
      <Navigation />
      <main className="max-w-2xl mx-auto px-6 py-24 text-white">
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-ink-dim text-sm mb-12">Last updated: July 2026</p>

        <section className="space-y-10 text-sm leading-relaxed text-ink-dim">
          <div>
            <h2 className="text-white font-semibold text-base mb-3">Who we are</h2>
            <p>
              RegionIQ Ltd is a UK-registered company building economic and demographic
              forecast tools for regions and cities. Questions about this policy:&nbsp;
              <a href="mailto:hello@regioniq.io" className="text-white underline underline-offset-2">
                hello@regioniq.io
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">What we collect</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong className="text-white">Early-access sign-ups</strong> — name and email
                address submitted via the request form. We use this only to contact you about
                access and product updates.
              </li>
              <li>
                <strong className="text-white">Analytics</strong> — we use Vercel Analytics,
                which collects anonymous page-view data (URL, referrer, country). No cookies are
                set; no personal identifiers are stored.
              </li>
              <li>
                <strong className="text-white">Server logs</strong> — standard request logs
                (IP, timestamp, status) retained for up to 30 days for debugging.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">How we use it</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>To send you early-access updates you signed up for.</li>
              <li>To understand which parts of the site people use (aggregate only).</li>
              <li>To debug errors and maintain service reliability.</li>
            </ul>
            <p className="mt-3">We do not sell, rent, or share your data with third parties for marketing.</p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Your rights</h2>
            <p>
              Under UK GDPR you have the right to access, correct, or delete your personal data.
              Email&nbsp;
              <a href="mailto:hello@regioniq.io" className="text-white underline underline-offset-2">
                hello@regioniq.io
              </a>
              &nbsp;and we will respond within 30 days.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Data retention</h2>
            <p>
              Sign-up data is kept until you ask us to remove it, or until we determine it is no
              longer needed. Anonymous analytics data has no fixed retention window.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Changes</h2>
            <p>
              We may update this page as the product grows. Meaningful changes will be noted
              with a revised "Last updated" date above.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;

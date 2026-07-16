import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen bg-bg-navy">
      <Navigation />
      <main className="max-w-2xl mx-auto px-6 py-24 text-white">
        <h1 className="text-3xl font-bold mb-2">Terms of Use</h1>
        <p className="text-ink-dim text-sm mb-12">Last updated: July 2026</p>

        <section className="space-y-10 text-sm leading-relaxed text-ink-dim">
          <div>
            <h2 className="text-white font-semibold text-base mb-3">About these terms</h2>
            <p>
              These terms govern your use of the RegionIQ website (regioniq.io) and any
              early-access product we provide. By using the site you agree to them. Questions:&nbsp;
              <a href="mailto:hello@regioniq.io" className="text-white underline underline-offset-2">
                hello@regioniq.io
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Early-access product</h2>
            <p>
              RegionIQ is currently in early access. The product and its data outputs are provided
              for informational and research purposes only. They are not a substitute for
              professional economic, financial, or planning advice. We make no warranties about
              accuracy or completeness of forecasts.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Acceptable use</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Do not scrape, crawl, or systematically extract data from the site or product.</li>
              <li>Do not attempt to reverse-engineer, decompile, or tamper with our systems.</li>
              <li>Do not use the service in a way that could harm RegionIQ or other users.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Intellectual property</h2>
            <p>
              All content on this site — including forecasts, visualisations, and written copy —
              is owned by RegionIQ Ltd unless otherwise stated. You may not reproduce or
              redistribute it without written permission.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, RegionIQ Ltd is not liable for any
              indirect, incidental, or consequential loss arising from use of the site or product,
              including reliance on forecast outputs.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Governing law</h2>
            <p>
              These terms are governed by the laws of England and Wales. Disputes will be
              subject to the exclusive jurisdiction of the English courts.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-base mb-3">Changes</h2>
            <p>
              We may update these terms as the product matures. The "Last updated" date above
              reflects the most recent revision.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;

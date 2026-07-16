import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { EarlyAccessForm } from './early-access-form';

const FinalCTA = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <section className="py-20 bg-gradient-to-b from-bg-navy/95 to-bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass-card p-12 lg:p-16 rounded-3xl relative overflow-hidden animate-fade-in-up">
            <div className="absolute inset-0 accent-gradient opacity-10 rounded-3xl" />

            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight text-balance">
                One API. 361 local authorities.
              </h2>

              <p className="text-xl text-ink-dim max-w-2xl mx-auto">
                Connect to every UK local authority, down to neighbourhood level. 40+ indicators,
                forecasts to 2050, reconciled to ONS totals, refreshed weekly.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://app.regioniq.io/croydon" target="_blank" rel="noopener noreferrer">
                  <Button variant="hero" size="xl" className="min-w-48">
                    See a live view
                  </Button>
                </a>
                <Button variant="hero-outline" size="xl" className="min-w-48" onClick={() => setShowForm(true)}>
                  Get Early Access
                </Button>
              </div>

              <div className="flex items-center justify-center space-x-8 text-sm text-ink-dim pt-8 border-t border-white/10">
                <span>✓ No setup fees</span>
                <span>✓ 30-day trial</span>
                <span>✓ Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <EarlyAccessForm
            onClose={() => setShowForm(false)}
            onSuccess={() => setShowForm(false)}
          />
        </div>
      )}
    </>
  );
};

export default FinalCTA;

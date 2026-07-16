"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { EarlyAccessForm } from '@/components/early-access-form';

interface Hotspot {
  id: string;
  x: string;
  y: string;
  label: string;
  description: string;
}

const hotspots: Hotspot[] = [
  { 
    id: 'kpi', 
    x: '12%', 
    y: '22%', 
    label: 'Live Economic Indicators', 
    description: 'Population, GVA, income & employment forecasts with YoY trend indicators and sparklines.' 
  },
  { 
    id: 'map', 
    x: '72%', 
    y: '38%', 
    label: 'Interactive Choropleth', 
    description: 'Click any region to drill into local forecasts. Toggle between value and growth views.' 
  },
  { 
    id: 'ai', 
    x: '50%', 
    y: '78%', 
    label: 'AI-Generated Analysis', 
    description: 'Board-ready narratives generated in seconds. Ask follow-up questions for deeper insights.' 
  },
  { 
    id: 'controls', 
    x: '25%', 
    y: '8%', 
    label: 'Time Machine Controls', 
    description: 'Scrub through historical data or forecasts to 2050. Compare baseline vs growth scenarios.' 
  },
];

export default function ProductStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showEarlyAccess, setShowEarlyAccess] = useState(false);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      
      // Progress: 0 when section top hits viewport bottom, 1 when fully in view
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.7)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Derived animation values
  const scale = 0.88 + scrollProgress * 0.12; // 0.88 → 1.0
  const borderOpacity = 0.5 - scrollProgress * 0.45; // 0.5 → 0.05
  const glowOpacity = 0.15 + scrollProgress * 0.35; // 0.15 → 0.5
  const glowScale = 1 + scrollProgress * 0.15; // 1 → 1.15
  const hotspotsVisible = scrollProgress > 0.5;
  const imageY = (1 - scrollProgress) * 30; // Parallax: 30px → 0

  // Only show 2 hotspots on mobile
  const visibleHotspots = isMobile ? hotspots.slice(0, 2) : hotspots;

  return (
    <>
      <section
        ref={sectionRef}
        id="product-stage"
        className="relative py-20 lg:py-28 bg-gradient-to-b from-bg-navy/95 via-bg-navy to-bg-navy overflow-visible"
      >
        {/* Aurora background layer */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div 
            className="absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full blur-[120px] bg-brand-3/25 transition-transform duration-700"
            style={{ transform: `scale(${glowScale})` }}
          />
          <div 
            className="absolute -bottom-32 -right-32 h-[600px] w-[600px] rounded-full blur-[120px] bg-brand-4/25 transition-transform duration-700"
            style={{ transform: `scale(${glowScale})` }}
          />
          {/* Center blend */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[80%] rounded-full blur-[100px] bg-gradient-to-r from-brand-3/10 via-transparent to-brand-4/10"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 text-ink-dim border border-white/10 mb-5 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-3 animate-pulse" />
              Live data · Updated weekly
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-ink leading-[1.1]">
              The economic API for
              <span className="block mt-1 text-gradient">every local authority</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg lg:text-xl body-copy mx-auto max-w-2xl">
              Explainable regional forecasts, API-ready and export-ready.
            </p>
          </div>

          {/* Product Stage Container */}
          <div className={`relative ${!isMobile ? 'lg:sticky lg:top-[8vh]' : ''}`}>
            {/* Outer glow that intensifies and expands on scroll */}
            <div
              className="absolute -inset-6 sm:-inset-10 lg:-inset-16 rounded-[2rem] lg:rounded-[3rem] blur-3xl transition-all duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at center, rgba(111, 255, 233, ${glowOpacity * 0.4}) 0%, rgba(114, 9, 183, ${glowOpacity * 0.3}) 40%, transparent 70%)`,
                transform: `scale(${glowScale})`,
              }}
            />

            {/* Dissolving gradient border wrapper */}
            <div
              className="relative p-[1.5px] sm:p-[2px] rounded-2xl sm:rounded-3xl transition-all duration-500"
              style={{
                background: `linear-gradient(135deg, rgba(111, 255, 233, ${borderOpacity}) 0%, rgba(114, 9, 183, ${borderOpacity}) 50%, rgba(111, 255, 233, ${borderOpacity * 0.5}) 100%)`,
              }}
            >
              {/* Main container with backdrop blur */}
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-bg-navy/60 backdrop-blur-xl shadow-premium transition-transform duration-500 ease-out will-change-transform"
                style={{ 
                  transform: `scale(${scale}) translateY(${imageY}px)`,
                }}
              >
                {/* Shimmer sweep on hover */}
                <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12 animate-shimmer" />
                </div>

                {/* Screenshot image */}
                <picture>
                  <source media="(min-width: 768px)" srcSet="/dashboardupdated.png" />
                  <img
                    src="/dashboard-mobile.png"
                    alt="RegionIQ dashboard showing UK regional economic forecasts with AI-generated analysis"
                    className="w-full h-auto relative z-10"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>

                {/* Hotspots layer */}
                <div className="absolute inset-0 z-30">
                  {visibleHotspots.map((spot, index) => (
                    <Tooltip key={spot.id} delayDuration={0}>
                      <TooltipTrigger asChild>
                        <button
                          className="absolute group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-3 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-navy rounded-full"
                          style={{
                            left: spot.x,
                            top: spot.y,
                            opacity: hotspotsVisible ? 1 : 0,
                            transform: hotspotsVisible 
                              ? 'translate(-50%, -50%) scale(1)' 
                              : 'translate(-50%, -50%) scale(0.3)',
                            transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 120 + 100}ms`,
                          }}
                          aria-label={spot.label}
                        >
                          {/* Outer pulse ring */}
                          <span 
                            className="absolute inset-0 rounded-full bg-white/20 animate-hotspot-ping"
                            style={{ animationDelay: `${index * 200}ms` }}
                          />
                          {/* Inner pulse ring */}
                          <span 
                            className="absolute -inset-1 rounded-full border border-white/30 animate-hotspot-ring"
                            style={{ animationDelay: `${index * 200 + 100}ms` }}
                          />
                          {/* Core dot */}
                          <span className="relative flex h-3.5 w-3.5 sm:h-4 sm:w-4">
                            <span className="absolute inset-0 rounded-full bg-white shadow-lg shadow-white/30 group-hover:bg-brand-3 group-hover:shadow-brand-3/50 transition-all duration-300" />
                          </span>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        sideOffset={12}
                        className="max-w-[280px] bg-bg-navy/95 text-ink border border-white/15 shadow-2xl backdrop-blur-xl rounded-xl px-4 py-3"
                      >
                        <div className="text-sm font-semibold text-ink">{spot.label}</div>
                        <div className="mt-1.5 text-xs text-ink-dim leading-relaxed">{spot.description}</div>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>

                {/* Bottom gradient fade to blend into background */}
                <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-28 lg:h-36 bg-gradient-to-t from-bg-navy via-bg-navy/80 to-transparent pointer-events-none z-20" />
                
                {/* Top subtle vignette */}
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-bg-navy/30 to-transparent pointer-events-none z-20" />
              </div>
            </div>
          </div>

          {/* Metrics proof strip */}
          <div 
            className="mt-12 lg:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl mx-auto"
            style={{
              opacity: scrollProgress > 0.3 ? 1 : 0,
              transform: `translateY(${scrollProgress > 0.3 ? 0 : 20}px)`,
              transition: 'all 0.6s ease-out',
            }}
          >
            {[
              { metric: '361', label: 'Local authorities' },
              { metric: '2050', label: 'Forecast horizon' },
              { metric: 'Weekly', label: 'Refresh cadence' },
            ].map((item, i) => (
              <div 
                key={item.label} 
                className="text-center group cursor-default"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient tabular-nums group-hover:scale-110 transition-transform duration-300">
                  {item.metric}
                </div>
                <div className="text-xs sm:text-sm text-ink-dim mt-1 uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Value proposition + CTA */}
          <div 
            className="mt-12 lg:mt-16 text-center"
            style={{
              opacity: scrollProgress > 0.4 ? 1 : 0,
              transform: `translateY(${scrollProgress > 0.4 ? 0 : 20}px)`,
              transition: 'all 0.6s ease-out 200ms',
            }}
          >
            <p className="text-lg sm:text-xl lg:text-2xl font-medium text-ink max-w-3xl mx-auto leading-relaxed">
              The only forecasting layer that refreshes when the data does —
              <span className="text-gradient font-semibold"> weekly, on ONS publication</span>.
            </p>

            <Button
              size="lg"
              onClick={() => setShowEarlyAccess(true)}
              className="mt-8 px-8 py-3 bg-white text-bg-navy font-semibold rounded-lg hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-white/10 hover:scale-105 active:scale-[0.98]"
            >
              Get Early Access
            </Button>
          </div>
        </div>
      </section>

      {/* Early Access Modal */}
      {showEarlyAccess && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setShowEarlyAccess(false)}
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-purple-500/20 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-t from-cyan-500/20 via-transparent to-transparent" />
            </div>
          </div>
          
          <div className="relative">
            <EarlyAccessForm 
              onClose={() => setShowEarlyAccess(false)} 
              onSuccess={() => setShowEarlyAccess(false)} 
            />
          </div>
        </div>
      )}
    </>
  );
}

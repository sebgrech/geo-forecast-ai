"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "@/components/early-access-form";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function DashboardProof() {
  const [open, setOpen] = React.useState(false);
  const [typedText, setTypedText] = useState('');
  const [textVisible, setTextVisible] = useState(false);
  const [hasTyped, setHasTyped] = useState(false);
  const sentenceRef = useRef<HTMLParagraphElement>(null);
  const sentence =
    "The first forecasting tool where the refresh cycle matches the speed of your decisions.";

  // Trigger visibility on scroll
  useEffect(() => {
    const el = sentenceRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTextVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Typewriter once visible
  useEffect(() => {
    if (!textVisible || hasTyped) return;
    let index = 0;
    let timer: NodeJS.Timeout;

    const type = () => {
      setTypedText(sentence.slice(0, index + 1));
      index += 1;
      if (index < sentence.length) {
        timer = setTimeout(type, 28);
      } else {
        setHasTyped(true);
      }
    };

    timer = setTimeout(type, 160);
    return () => clearTimeout(timer);
  }, [textVisible, hasTyped, sentence]);
  
  return (
    <section
      id="dashboard-proof"
      className="relative py-20 bg-gradient-to-b from-bg-navy/90 to-bg-navy"
    >
      {/* soft aurora glow behind the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full blur-3xl opacity-30 bg-brand-3/30" />
        <div className="absolute -bottom-24 -right-24 h-[520px] w-[520px] rounded-full blur-3xl opacity-30 bg-brand-4/30" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-ink">
            The dashboard for high-stakes calls
          </h2>
          <p className="mt-4 text-lg body-copy mx-auto">
            Decision-ready regional forecasts — one screen, live, explainable.
          </p>
        </div>

        {/* Stylised screenshot frame - MOBILE OPTIMIZED */}
        <div className="relative flex justify-center group">
          {/* Live indicator - subtle but powerful */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-medium text-green-400">Live Dashboard</span>
          </div>

          {/* gradient border wrapper - constrained on mobile */}
          <div className="relative p-[1px] rounded-3xl bg-gradient-to-r from-brand-3/40 to-brand-4/40 max-w-full md:max-w-5xl">
            {/* glassy container with subtle animation */}
            <div className="relative rounded-3xl overflow-hidden bg-bg-navy/70 backdrop-blur-xl glass-card shadow-premium">
              {/* Animated gradient sweep - subtle movement catches the eye */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 animate-shimmer" />
              </div>
              
              {/* overlay gradient to keep screenshot on-brand */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-3/10 via-transparent to-brand-4/10 pointer-events-none" />
              
              {/* Dashboard image - mobile gets smaller version for better rendering */}
              <Tooltip delayDuration={150}>
                <TooltipTrigger asChild>
                  <div className="relative" data-big-cursor="true">
              <picture>
                      {/* Desktop: updated high-res dashboard */}
                      <source media="(min-width: 768px)" srcSet="/dashboardupdated.png" />
                {/* Mobile: zoomed crop showing just the key metrics */}
                <img
                  src="/dashboard-mobile.png"
                        alt="RegionIQ dashboard preview - decision-grade economic forecasting"
                  className="block w-full h-auto relative z-10"
                />
              </picture>

                    {/* Tooltip hotspot */}
                    <div className="absolute top-[18%] right-[14%] z-20">
                      <div className="h-2.5 w-2.5 rounded-full bg-white/90 shadow-md" />
                      <div className="absolute inset-0 h-2.5 w-2.5 rounded-full bg-white/70 animate-ping" />
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  className="max-w-xs bg-bg-navy/95 text-ink border-white/10 shadow-2xl"
                >
                  <div className="text-sm font-semibold">Decision-ready outputs</div>
                  <div className="mt-1 text-xs text-ink-dim">
                    Confidence, drivers, and export-ready numbers for IC packs.
                  </div>
                </TooltipContent>
              </Tooltip>

              {/* Subtle reflection effect at bottom - premium feel */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-navy/50 to-transparent pointer-events-none" />
            </div>

            {/* outer glow */}
            <div className="absolute -inset-4 -z-10 rounded-3xl blur-2xl bg-gradient-to-r from-brand-3/20 to-brand-4/20" />
          </div>
        </div>

        {/* Enhanced proof points with ONS highlight - responsive adjustments */}
        <ul className="mt-10 flex flex-col items-center lg:items-center gap-3 text-ink-dim px-4 sm:px-6 lg:px-0">
          <li className="flex items-start sm:items-center gap-2 text-sm sm:text-base max-w-2xl text-left sm:text-left">
            <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>AI narrative generation → gives you board-ready justifications in seconds.</span>
          </li>
          <li className="flex items-start sm:items-center gap-2 text-sm sm:text-base max-w-2xl text-left sm:text-left">
            <CheckCircle2 className="h-5 w-5 text-brand-3 flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>Built for £m–£bn decisions across CRE, retail, and infra.</span>
          </li>
          <li className="flex items-start sm:items-center gap-2 text-sm sm:text-base max-w-2xl text-left sm:text-left">
            <CheckCircle2 className="h-5 w-5 text-brand-4 flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Powered by <span className="font-bold text-ink border-b border-ink/30">ONS</span> (Office for National Statistics) — structured into one live view.
            </span>
          </li>
        </ul>

        {/* Key positioning statement - BIG and below bullets */}
        <div className="text-center mt-10 px-4 sm:px-6 lg:px-0">
          <p
            ref={sentenceRef}
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink transition-all duration-500"
            style={{
              opacity: textVisible ? 1 : 0,
              transform: textVisible ? 'translateY(0)' : 'translateY(12px)',
              whiteSpace: 'normal',
            }}
            aria-label={sentence}
          >
            {textVisible ? typedText : ''}
          </p>
        </div>

        {/* CTA Button - white rectangular style matching other buttons */}
        <div className="mt-8 flex justify-center">
          <Button 
            size="lg"
            onClick={() => setOpen(true)}
            className="px-8 py-3 bg-white text-bg-navy font-semibold rounded-lg hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Early Access
          </Button>
        </div>
        
        {/* Modal with backdrop - identical to navbar */}
        {open && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Backdrop with aurora tint */}
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setOpen(false)}
            >
              {/* Subtle aurora effect in backdrop */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-purple-500/20 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-t from-cyan-500/20 via-transparent to-transparent" />
              </div>
            </div>
            
            {/* Form container */}
            <div className="relative">
              <EarlyAccessForm 
                onClose={() => setOpen(false)} 
                onSuccess={() => setOpen(false)} 
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
import React from 'react';
import regioniqLogoFull from '@/assets/regioniq-logo-full.png';

const Footer = () => {
  return (
    <footer className="relative bg-bg-navy border-t border-white/10 overflow-hidden">
      {/* Subtle aurora glow at top of footer */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      
      {/* Centered background logo with opacity */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img 
          src={regioniqLogoFull} 
          alt=""
          className="w-96 h-auto opacity-5"
          aria-hidden="true"
        />
      </div>
      
      <div className="px-6 py-16 relative z-10">
        {/* Left-aligned layout - no max-width or centering */}
        <div className="flex flex-col items-start text-left space-y-6">
          {/* Just the brand name - bigger */}
          <span className="text-4xl font-bold text-white">RegionIQ</span>
          
          {/* Updated tagline */}
          <p className="text-sm body-copy">
            Faster, clearer forecasts for regions and cities, powered by live data and AI
          </p>

          {/* Minimal links - just essentials */}
          <div className="flex items-center space-x-8 text-sm">
            <a
              href="mailto:hello@regioniq.io"
              className="text-ink-dim hover:text-white transition-colors duration-300"
            >
              Contact
            </a>
            <span className="text-white/20">•</span>
            <a
              href="/privacy"
              className="text-ink-dim hover:text-white transition-colors duration-300"
            >
              Privacy
            </a>
            <span className="text-white/20">•</span>
            <a
              href="/terms"
              className="text-ink-dim hover:text-white transition-colors duration-300"
            >
              Terms
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-white/5 w-full">
            <p className="text-ink-dim text-xs">
              © {new Date().getFullYear()} RegionIQ Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
      
      {/* Optional: Subtle aurora fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-navy/50 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
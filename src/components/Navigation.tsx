"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "@/components/early-access-form";
import regioniqLogoFull from "@/assets/regioniq-logo-full.png";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile/tablet viewport
  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };
    
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Apply background if scrolled OR on mobile/tablet
  const showBackground = scrolled || isMobile;

  return (
    <>
      {/* Top nav with aurora-inspired glass effect */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showBackground 
            ? "bg-bg-navy/80 backdrop-blur-xl border-b border-white/10 shadow-lg" 
            : "bg-transparent"
        }`}
      >
        {/* Subtle aurora glow at top of navbar */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo + RegionIQ text - Responsive sizing */}
          <div className="flex items-center gap-2 sm:gap-3 group cursor-pointer flex-shrink-0">
            <img
              src={regioniqLogoFull}
              alt="RegionIQ"
              className="h-10 sm:h-14 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent whitespace-nowrap">
              RegionIQ
            </span>
          </div>

          {/* Right section - CTA + Login */}
          <div className="flex items-center flex-shrink-0 ml-4 gap-3">
            {/* Main CTA with aurora-style gradient animation */}
            <Button 
              variant="hero" 
              size="lg" 
              onClick={() => setOpen(true)}
              className="relative overflow-hidden group text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 h-auto"
            >
              <span className="relative z-10 whitespace-nowrap">Get Early Access</span>
              {/* Animated gradient sweep on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Button>

            {/* Secondary CTA: Login */}
            <Button
              asChild
              variant="hero-outline"
              size="lg"
              className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 h-auto border-white/40 text-white hover:bg-white/10"
            >
              <a href="https://app.regioniq.io" className="whitespace-nowrap">
                Log in
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom aurora line that appears on scroll or mobile */}
        <div 
          className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent transition-opacity duration-300 ${
            showBackground ? "opacity-100" : "opacity-0"
          }`}
        />
      </nav>

      {/* Modal with backdrop */}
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
    </>
  );
};

export default Navigation;
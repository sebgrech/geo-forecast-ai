"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "@/components/early-access-form";
import regioniqLogoFull from "@/assets/regioniq-logo-full.png";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top nav with aurora-inspired glass effect */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-bg-navy/80 backdrop-blur-xl border-b border-white/10 shadow-lg" 
            : "bg-transparent"
        }`}
      >
        {/* Subtle aurora glow at top of navbar */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo + RegionIQ text - Even bigger and more prominent */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <img
              src={regioniqLogoFull}
              alt="RegionIQ"
              className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-3xl font-bold bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
              RegionIQ
            </span>
          </div>

          {/* Right section - Just the CTA */}
          <div className="flex items-center">
            {/* Main CTA with aurora-style gradient animation */}
            <Button 
              variant="hero" 
              size="lg" 
              onClick={() => setOpen(true)}
              className="relative overflow-hidden group"
            >
              <span className="relative z-10">Join Early Access</span>
              {/* Animated gradient sweep on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Button>
          </div>
        </div>

        {/* Bottom aurora line that appears on scroll */}
        <div 
          className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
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
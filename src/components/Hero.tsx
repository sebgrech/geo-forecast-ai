import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import MapboxMap from './MapboxMap';
import { EarlyAccessForm } from './early-access-form';
import '../hero.css'; // Go up one level from components/ to src/

const Hero = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [showEarlyAccess, setShowEarlyAccess] = useState(false);
  
  const words = ['economic', 'demographic', 'income', 'population', 'GVA'];
  const currentWord = words[wordIndex % words.length];

  // Animated counter for metrics
  const [counters, setCounters] = useState({ regions: 0, indicators: 0 });
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setCounters(prev => ({
          regions: Math.min(prev.regions + 1, 12),
          indicators: Math.min(prev.indicators + 50, 500)
        }));
      }, 50);
      
      return () => clearInterval(interval);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Rotating typewriter effect
  useEffect(() => {
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    const type = () => {
      const currentFullWord = words[wordIndex % words.length];
      
      if (!isDeleting) {
        // Typing
        if (charIndex <= currentFullWord.length) {
          setTypedText(currentFullWord.slice(0, charIndex));
          charIndex++;
          timeout = setTimeout(type, 100);
        } else {
          // Finished typing, wait then start deleting
          timeout = setTimeout(() => {
            isDeleting = true;
            type();
          }, 2000);
        }
      } else {
        // Deleting
        if (charIndex > 0) {
          charIndex--;
          setTypedText(currentFullWord.slice(0, charIndex));
          timeout = setTimeout(type, 50);
        } else {
          // Finished deleting, move to next word
          isDeleting = false;
          setWordIndex(prev => prev + 1);
          timeout = setTimeout(type, 500);
        }
      }
    };

    timeout = setTimeout(type, 1000);

    return () => clearTimeout(timeout);
  }, [wordIndex]);

  return (
    <>
      {/* Added negative margin-top to move entire hero section up */}
      <section className="relative min-h-screen flex items-start -mt-8 pt-0 overflow-hidden bg-gradient-to-b from-bg-navy via-bg-navy/95 to-bg-navy/90">
        {/* Aurora Borealis animated background - FULL WIDTH */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Aurora gradients with slow, smooth animations */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-0 -left-1/4 w-[150%] h-full bg-gradient-to-br from-purple-500/30 via-transparent to-transparent blur-3xl animate-aurora-slow-1" />
            <div className="absolute top-0 left-1/3 w-full h-full bg-gradient-to-br from-blue-500/30 via-cyan-500/20 to-transparent blur-3xl animate-aurora-slow-2" />
            <div className="absolute top-0 -right-1/4 w-full h-full bg-gradient-to-br from-green-500/20 via-blue-500/20 to-transparent blur-3xl animate-aurora-slow-3" />
            <div className="absolute bottom-0 -left-1/4 w-[150%] h-2/3 bg-gradient-to-t from-purple-600/20 via-transparent to-transparent blur-2xl animate-aurora-slow-4" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-gradient-radial from-cyan-500/10 via-transparent to-transparent blur-3xl animate-aurora-pulse" />
          </div>
          
          {/* Subtle light streaks - full width */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-[10%] w-px h-full bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-streak-1" />
            <div className="absolute top-0 left-[30%] w-px h-full bg-gradient-to-b from-transparent via-purple-400/50 to-transparent animate-streak-2" />
            <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-blue-400/50 to-transparent animate-streak-3" />
            <div className="absolute top-0 left-[70%] w-px h-full bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-streak-1" />
            <div className="absolute top-0 left-[90%] w-px h-full bg-gradient-to-b from-transparent via-purple-400/50 to-transparent animate-streak-2" />
          </div>
          
          {/* Animated floating particles - more visible and slightly bigger */}
          <div className="absolute inset-0">
            <div className="absolute top-[10%] left-[5%] w-1.5 h-1.5 bg-white/60 rounded-full animate-particle-float-1" />
            <div className="absolute top-[25%] left-[12%] w-1 h-1 bg-cyan-400/50 rounded-full animate-particle-float-3" />
            <div className="absolute top-[45%] left-[8%] w-2 h-2 bg-white/40 rounded-full animate-particle-float-5" />
            <div className="absolute top-[65%] left-[15%] w-1 h-1 bg-purple-400/50 rounded-full animate-particle-float-2" />
            <div className="absolute top-[80%] left-[20%] w-1.5 h-1.5 bg-blue-400/60 rounded-full animate-particle-float-4" />
            
            {/* Center-left particles */}
            <div className="absolute top-[15%] left-[25%] w-1 h-1 bg-white/50 rounded-full animate-particle-float-2" />
            <div className="absolute top-[35%] left-[30%] w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-particle-float-6" />
            <div className="absolute top-[55%] left-[35%] w-1 h-1 bg-white/70 rounded-full animate-particle-float-7" />
            <div className="absolute top-[75%] left-[28%] w-2 h-2 bg-purple-300/50 rounded-full animate-particle-float-1" />
            
            {/* Center particles */}
            <div className="absolute top-[20%] left-[45%] w-1.5 h-1.5 bg-white/60 rounded-full animate-particle-float-8" />
            <div className="absolute top-[40%] left-[50%] w-1 h-1 bg-blue-400/50 rounded-full animate-particle-float-3" />
            <div className="absolute top-[60%] left-[48%] w-2 h-2 bg-cyan-300/60 rounded-full animate-particle-float-5" />
            <div className="absolute top-[85%] left-[52%] w-1 h-1 bg-white/50 rounded-full animate-particle-float-4" />
            
            {/* Center-right particles */}
            <div className="absolute top-[12%] left-[65%] w-1 h-1 bg-purple-400/50 rounded-full animate-particle-float-2" />
            <div className="absolute top-[30%] left-[70%] w-1.5 h-1.5 bg-white/70 rounded-full animate-particle-float-7" />
            <div className="absolute top-[50%] left-[68%] w-1 h-1 bg-cyan-400/60 rounded-full animate-particle-float-6" />
            <div className="absolute top-[70%] left-[72%] w-2 h-2 bg-blue-300/50 rounded-full animate-particle-float-1" />
            
            {/* Right side particles */}
            <div className="absolute top-[18%] left-[85%] w-1.5 h-1.5 bg-white/50 rounded-full animate-particle-float-3" />
            <div className="absolute top-[38%] left-[90%] w-1 h-1 bg-purple-300/50 rounded-full animate-particle-float-8" />
            <div className="absolute top-[58%] left-[88%] w-2 h-2 bg-cyan-400/60 rounded-full animate-particle-float-5" />
            <div className="absolute top-[78%] left-[92%] w-1 h-1 bg-white/60 rounded-full animate-particle-float-4" />
            <div className="absolute top-[90%] left-[95%] w-1.5 h-1.5 bg-blue-400/50 rounded-full animate-particle-float-2" />
          </div>
        </div>
        
        {/* Added pt-4 to add a bit of padding from top while keeping everything moved up */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 pt-4 pb-0">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 xl:gap-16 items-center">
            
            {/* Left Column - Content */}
            {/* Restored original space-y-10 for proper breathing room between sections */}
            <div className="space-y-10 lg:pl-8 relative z-20">
              {/* Badge - Changed to white */}
              <div className="animate-fade-in-up">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-sm">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse mr-2" />
                  Subnational forecasting, re-imagined
                </span>
              </div>
              
              {/* Main heading */}
              <div className="animate-fade-in-up animation-delay-100">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold leading-[1.1] tracking-tight">
                  <span className="block">Smarter</span>
                  <span className="block">subnational</span>
                  <span className="block">
                    <span className="relative inline-block min-w-[200px] lg:min-w-[280px]">
                      <span className="text-white">
                        {typedText}
                        <span className="animate-blink ml-1">|</span>
                      </span>
                      <span className="absolute bottom-0 left-0 h-0.5 bg-white transition-all duration-300" 
                            style={{ width: `${(typedText.length / 11) * 100}%` }} />
                    </span>
                    <span className="text-gradient ml-2">forecasts</span>
                  </span>
                  <span className="block text-ink-dim text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl mt-2">
                    Built for decision-makers.
                  </span>
                </h1>
              </div>
              
              {/* Updated Description */}
              <div className="animate-fade-in-up animation-delay-200">
                <p className="text-lg xl:text-xl text-ink-dim leading-relaxed max-w-lg">
                  Historical data and forecasts for regions and cities.
                  <span className="text-ink font-medium"> Faster to update</span>,
                  <span className="text-ink font-medium"> easier to use</span>,
                  <span className="text-ink font-medium"> built for high-stakes calls</span>.
                </p>
              </div>
              
              {/* Single CTA Button */}
              <div className="animate-fade-in-up animation-delay-300">
                <Button 
                  variant="hero" 
                  size="xl"
                  onClick={() => setShowEarlyAccess(true)}
                  className="group relative overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl"
                >
                  <span className="relative z-10">Get Early Access</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-3 to-brand-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  </div>
                </Button>
              </div>
              
              {/* Live Metrics with staggered animation */}
              <div className="animate-fade-in-up animation-delay-400">
                <div className="flex items-center gap-8 relative">
                  {/* Scanning line effect */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-brand-3/50 to-transparent animate-scan" />
                  </div>
                  
                  <div className="space-y-1 group cursor-pointer transform transition-all hover:scale-110">
                    <div className="text-3xl font-bold text-gradient tabular-nums relative">
                      {counters.regions}
                      <div className="absolute -inset-2 bg-brand-3/10 rounded-lg scale-0 group-hover:scale-100 transition-transform -z-10" />
                    </div>
                    <div className="text-xs text-ink-dim uppercase tracking-wider">UK Regions</div>
                  </div>
                  
                  <div className="h-12 w-px bg-gradient-to-b from-transparent via-ink-dim/20 to-transparent animate-pulse-slow" />
                  
                  <div className="space-y-1 group cursor-pointer transform transition-all hover:scale-110">
                    <div className="text-3xl font-bold text-gradient tabular-nums relative">
                      {counters.indicators}+
                      <div className="absolute -inset-2 bg-brand-4/10 rounded-lg scale-0 group-hover:scale-100 transition-transform -z-10" />
                    </div>
                    <div className="text-xs text-ink-dim uppercase tracking-wider">Indicators</div>
                  </div>
                  
                  <div className="h-12 w-px bg-gradient-to-b from-transparent via-ink-dim/20 to-transparent animate-pulse-slow animation-delay-200" />
                  
                  <div className="space-y-1 group cursor-pointer transform transition-all hover:scale-110">
                    <div className="text-3xl font-bold text-gradient relative">
                      2050
                      <div className="absolute -inset-2 bg-brand-1/10 rounded-lg scale-0 group-hover:scale-100 transition-transform -z-10" />
                    </div>
                    <div className="text-xs text-ink-dim uppercase tracking-wider">Forecast Horizon</div>
                  </div>
                </div>
                
                {/* Real-time data pulse indicator */}
                {/* Restored mt-8 for proper spacing */}
                <div className="mt-8 flex items-center gap-3">
                  <div className="relative">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-ping absolute" />
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  </div>
                  <span className="text-xs text-ink-dim">Live data streaming</span>
                </div>
              </div>
            </div>
            
            {/* Right Column - Map */}
            <div className="relative animate-scale-in animation-delay-400 z-10">
              {/* Restored original map heights */}
              <div className="h-[800px] lg:h-[900px] xl:h-[1000px] w-full">
                <MapboxMap 
                  id="hero-map"
                  className=""
                  interactive={false}
                  enable3D={true}
                />
              </div>
              {/* Aurora glow effect behind the map */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 blur-xl rounded-3xl -z-10 animate-aurora-glow" />
            </div>
          </div>
        </div>

        {/* Full-screen Aurora overlay on TOP of everything */}
        <div className="absolute inset-0 pointer-events-none z-30">
          <div className="absolute inset-0 opacity-30">
            {/* Center blend aurora that crosses the entire screen */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-full bg-gradient-to-r from-transparent via-purple-500/20 to-transparent blur-3xl animate-aurora-slow-2" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[120%] h-2/3 bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent blur-2xl animate-aurora-slow-3" />
            {/* Extra center glow to unify left and right */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-radial from-blue-500/10 via-transparent to-transparent blur-3xl animate-aurora-pulse" />
          </div>
        </div>
      </section>

      {/* Early Access Modal */}
      {showEarlyAccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <EarlyAccessForm 
            onClose={() => setShowEarlyAccess(false)}
            onSuccess={() => setShowEarlyAccess(false)}
          />
        </div>
      )}
    </>
  );
};

export default Hero;
import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Globe, Sparkles } from 'lucide-react';

const Roadmap = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState([false, false, false]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollStart = window.innerHeight * 0.5;
      const scrollEnd = -rect.height * 0.5;
      
      if (rect.top < scrollStart && rect.top > scrollEnd) {
        const scrollRange = scrollStart - scrollEnd;
        const scrolled = scrollStart - rect.top;
        const progress = Math.min(100, Math.max(0, (scrolled / scrollRange) * 100));
        
        setScrollProgress(progress);
        
        setVisibleItems([
          progress > 20,
          progress > 50,
          progress > 80
        ]);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const milestones = [
    {
      date: "October 2025",
      title: "ITL1 UK Regions",
      description: "Four core indicators: employment, population, incomes and GVA",
      icon: MapPin,
      position: "above"
    },
    {
      date: "December 2025", 
      title: "Full UK Granular",
      description: "ITL3/LAD level data with extended sectoral breakdown",
      icon: Globe,
      position: "below"
    },
    {
      date: "March 2026",
      title: "European Markets",
      description: "Key European markets expansion, shaped by user needs",
      icon: Sparkles,
      position: "above"
    }
  ];

  return (
    <div ref={containerRef} className="relative" style={{ height: '200vh' }}>
      <div className="sticky top-0 h-screen flex items-center bg-gradient-to-b from-bg-navy/90 to-bg-navy">
        <section ref={sectionRef} className="w-full py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-20 animate-fade-in-up">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Roadmap
              </h2>
              <p className="text-xl text-ink-dim text-measure mx-auto">
                Expanding coverage while deepening regional insights.
              </p>
            </div>

            {/* Desktop Timeline */}
            <div className="relative hidden lg:block" style={{ height: '320px' }}>
              {/* Main horizontal line */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2" />
              
              {/* Animated progress line */}
              <div className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-brand-1 via-brand-2 to-brand-1 -translate-y-1/2 transition-all duration-100 ease-linear"
                   style={{ width: `${scrollProgress}%` }} />

              {/* Milestones */}
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isAbove = milestone.position === "above";
                const isVisible = visibleItems[index];
                // Adjusted position for December 2025 (index 1) from 50% to 42%
                const leftPosition = index === 0 ? '1.75%' : index === 1 ? '42%' : '73%';
                
                return (
                  <div key={index}>
                    {/* Station dot - directly on the line */}
                    <div 
                      className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-bg-navy border-2 z-20 transition-all duration-500 ${
                        isVisible ? 'border-brand-2 bg-brand-2 scale-125' : 'border-white/20 scale-0'
                      }`}
                      style={{ left: leftPosition }}
                    />
                    
                    {/* Vertical connector - starts from the line */}
                    <div 
                      className={`absolute w-0.5 bg-white/20 -translate-x-1/2 transition-all duration-500 ${
                        isAbove ? 'bottom-1/2' : 'top-1/2'
                      } ${
                        isVisible ? 'h-10' : 'h-0'
                      }`}
                      style={{ left: leftPosition }}
                    />
                    
                    {/* Content */}
                    <div 
                      className={`absolute w-80 ${
                        index === 2 ? '-translate-x-full' : index === 1 ? '-translate-x-1/2' : ''
                      } transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                      style={{ 
                        left: index === 0 ? '0%' : index === 1 ? '42%' : '100%',
                        top: isAbove ? '5%' : '60%'
                      }}
                    >
                      <div className="text-sm font-medium text-brand-2 mb-3">
                        {milestone.date}
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-2 text-ink">
                            {milestone.title}
                          </h3>
                          <p className="text-sm text-ink-dim leading-relaxed">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile version - simplified */}
            <div className="lg:hidden space-y-8">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isVisible = visibleItems[index];
                
                return (
                  <div 
                    key={index}
                    className={`transition-all duration-700 ease-out ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                  >
                    <div className="text-sm font-medium text-brand-2 mb-2">
                      {milestone.date}
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2 text-ink">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-ink-dim leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Roadmap;
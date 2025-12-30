import React, { useState, useEffect, useRef } from 'react';
import { Database, Lock, TrendingUp, FileCheck, ChevronRight, Sparkles } from 'lucide-react';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const steps = [
    {
      number: "01",
      icon: Database,
      title: "Ingest",
      description: "Official stats + client feeds consolidated in real-time",
      color: "from-blue-500 to-cyan-500",
      bgPattern: "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)"
    },
    {
      number: "02", 
      icon: Lock,
      title: "Constrain",
      description: "Macro consistency + regional priors ensure reliable bounds",
      color: "from-purple-500 to-pink-500",
      bgPattern: "radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)"
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Nowcast", 
      description: "Monthly inference adjusts faster than old quarterly cycles",
      color: "from-green-500 to-teal-500",
      bgPattern: "radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)"
    },
    {
      number: "04",
      icon: FileCheck,
      title: "Justify",
      description: "Narratives + deltas that stand up in the room",
      color: "from-orange-500 to-red-500",
      bgPattern: "radial-gradient(circle at 50% 80%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isVisible, steps.length]);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-20 bg-gradient-to-b from-bg-navy/90 to-bg-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-brand-2" />
            <span className="text-brand-2 font-medium">Process</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            How it works
          </h2>
          <p className="text-xl text-ink-dim max-w-2xl mx-auto">
            Four steps from raw data to decision-ready insights.
          </p>
        </div>

        {/* Circular Process Visualization */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-brand-1/20 to-brand-3/20 blur-3xl" />
          
          {/* Connecting lines - animated */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            {steps.map((_, index) => {
              const angle1 = (index * 90 - 45) * Math.PI / 180;
              const angle2 = ((index + 1) % 4 * 90 - 45) * Math.PI / 180;
              const radius = 200;
              const centerX = 400;
              const centerY = 300;
              
              const x1 = centerX + radius * Math.cos(angle1);
              const y1 = centerY + radius * Math.sin(angle1);
              const x2 = centerX + radius * Math.cos(angle2);
              const y2 = centerY + radius * Math.sin(angle2);
              
              return (
                <path
                  key={index}
                  d={`M ${x1} ${y1} Q ${centerX} ${centerY} ${x2} ${y2}`}
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5,5"
                  opacity={activeStep === index ? 1 : 0.2}
                  className="transition-opacity duration-500"
                >
                  {activeStep === index && (
                    <animate
                      attributeName="stroke-dashoffset"
                      values="10;0"
                      dur="1s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              );
            })}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
          </svg>

          {/* Step Cards - positioned in corners */}
          <div className="relative grid grid-cols-2 gap-8 lg:gap-12" style={{ minHeight: '600px' }}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              const positions = [
                'lg:translate-x-0 lg:-translate-y-8', // top-left
                'lg:translate-x-0 lg:-translate-y-8', // top-right  
                'lg:translate-x-0 lg:translate-y-8',  // bottom-left
                'lg:translate-x-0 lg:translate-y-8'   // bottom-right
              ];
              
              return (
                <div
                  key={index}
                  className={`relative group cursor-pointer ${positions[index]} transition-all duration-500`}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  {/* Background glow effect */}
                  <div 
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}
                  />
                  
                  {/* Card */}
                  <div 
                    className={`relative p-8 rounded-2xl border transition-all duration-500 ${
                      isActive 
                        ? 'border-brand-2/50 bg-white/10 scale-105 shadow-2xl' 
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                    style={{ 
                      background: isActive ? step.bgPattern : 'transparent',
                      transform: isActive ? 'scale(1.05)' : 'scale(1)'
                    }}
                  >
                    {/* Step indicator */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`text-4xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        {step.number}
                      </div>
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${step.color} bg-opacity-20`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-3 text-white">
                      {step.title}
                    </h3>
                    <p className="text-ink-dim leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Progress indicator */}
                    <div className="mt-6 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${step.color} transition-all duration-3000`}
                        style={{ 
                          width: isActive ? '100%' : '0%',
                          transition: isActive ? 'width 3s ease-out' : 'width 0.3s ease-out'
                        }}
                      />
                    </div>

                    {/* Arrow to next step */}
                    {isActive && (
                      <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:block">
                        <ChevronRight className="w-8 h-8 text-brand-2 animate-pulse" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Central insight text - appears when cycle completes */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className={`transition-opacity duration-1000 ${activeStep === 3 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="text-sm font-medium text-brand-2 mb-2">Complete Pipeline</div>
              <div className="text-lg text-white/80">Ready for decisions</div>
            </div>
          </div>
        </div>

        {/* Mobile-optimized linear view */}
        <div className="lg:hidden mt-12 space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeStep === index;
            
            return (
              <div
                key={index}
                onClick={() => setActiveStep(index)}
                className={`p-6 rounded-xl border transition-all duration-300 ${
                  isActive 
                    ? 'border-brand-2/50 bg-white/10' 
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${step.color} bg-opacity-20 flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-sm font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        {step.number}
                      </span>
                      <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    </div>
                    <p className="text-sm text-ink-dim">{step.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
import React, { useEffect, useState, useRef } from 'react';

const ParallaxTextReveal = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentAudienceIndex, setCurrentAudienceIndex] = useState(0);
  const sectionRef = useRef(null);
  
  const audiences = [
    'CRE strategists',
    'retail planners',
    'infrastructure investors',
    'property developers',
    'urban planners'
  ];

  // Words array with the audience placeholder
  const words = [
    'Region', 'IQ', 'empowers',
    '[AUDIENCE]', // This will be replaced with rotating text
    'to','decide', 'where', 'to', 'build,', 'invest,', 'and', 'expand', '—',
    'with', 'forecasts', 'sharper,', 'faster,', 'and', 'closer', 'to', 'the', 'ground.'
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      // Calculate progress based on section visibility
      if (sectionTop < windowHeight && sectionTop > -sectionHeight) {
        const visibleProgress = Math.max(0, Math.min(1, 
          (windowHeight - sectionTop) / (windowHeight + sectionHeight)
        ));
        setScrollProgress(visibleProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Rotate through audiences
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAudienceIndex((prev) => (prev + 1) % audiences.length);
    }, 2500);
    
    return () => clearInterval(interval);
  }, []);

  // Calculate which words should be highlighted based on scroll
  const getWordOpacity = (index) => {
    const totalWords = words.length;
    const wordsToReveal = Math.floor(scrollProgress * totalWords * 1.5); // 1.5 for faster reveal
    
    if (index < wordsToReveal) {
      return 1;
    }
    return 0.15;
  };

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white py-32 px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-center">
          {words.map((word, index) => {
            if (word === '[AUDIENCE]') {
              return (
                <span key={index} className="inline-block mx-2">
                  <span 
                    className="relative inline-block overflow-hidden h-[1.2em] align-bottom"
                    style={{
                      minWidth: '280px',
                      transition: 'opacity 0.6s ease-out',
                      opacity: getWordOpacity(index)
                    }}
                  >
                    {/* Slot machine container */}
                    <span className="relative flex flex-col items-center">
                      {audiences.map((audience, audienceIndex) => (
                        <span
                          key={audienceIndex}
                          className="absolute left-0 w-full text-center whitespace-nowrap"
                          style={{
                            transform: `translateY(${(audienceIndex - currentAudienceIndex) * 100}%)`,
                            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                            opacity: audienceIndex === currentAudienceIndex ? 1 : 0,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {audience}
                        </span>
                      ))}
                      {/* Current visible text for sizing */}
                      <span className="invisible whitespace-nowrap">
                        {audiences[currentAudienceIndex]}
                      </span>
                    </span>
                  </span>
                </span>
              );
            }
            
            return (
              <span
                key={index}
                className="inline-block mx-1 transition-all duration-500 ease-out"
                style={{
                  opacity: getWordOpacity(index),
                  transform: `translateY(${getWordOpacity(index) === 1 ? 0 : 10}px)`,
                  color: getWordOpacity(index) === 1 ? '#1a202c' : '#9ca3af'
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
        
        {/* Subtle scroll indicator */}
        <div 
          className="mt-16 flex justify-center transition-opacity duration-500"
          style={{ opacity: scrollProgress < 0.8 ? 1 : 0 }}
        >
          <div className="animate-bounce">
            <svg 
              className="w-6 h-6 text-gray-400"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParallaxTextReveal;
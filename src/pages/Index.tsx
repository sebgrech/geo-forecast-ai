import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ParallaxTextReveal from '@/components/ParallaxTextReveal';
import ValueProps from '@/components/ValueProps';
import Footer from '@/components/Footer';
import BigCursor from '@/components/BigCursor';

const Index = () => {
  return (
    <div className="min-h-screen">
      <BigCursor />
      <Navigation />
      <main>
        <Hero />
        <ParallaxTextReveal />
        <ValueProps />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
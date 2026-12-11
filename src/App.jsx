import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import SplashScreen from '@/components/ui/SplashScreen';
import HeroSection from '@/components/sections/HeroSection';
import ArchiveRailSection from '@/components/sections/ArchiveRailSection';
import SilhouetteSection from '@/components/sections/SilhouetteSection';
import ProductCatalogSection from '@/components/sections/ProductCatalogSection';
import EyewearCapsuleSection from '@/components/sections/EyewearCapsuleSection';
import AtelierSection from '@/components/sections/AtelierSection';
import Footer from '@/components/layout/Footer';
import { useScrollInteraction } from '@/hooks/useScrollInteraction';
import { WatchlistProvider } from '@/context/WatchlistContext';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const { headerTheme, scrollToContent, scrollToTop } = useScrollInteraction();

  return (
    <WatchlistProvider>
      <div className="relative w-full bg-pure-white text-pure-black font-sans selection:bg-black selection:text-white">
        {/* 0. Cinematic Intro Splash Screen */}
        <SplashScreen onFinish={() => setIntroFinished(true)} />

        {/* Dynamic Header cố định trên cùng */}
        <Header currentTheme={headerTheme} />

        {/* Section 01: Hero Sticky Pinned Frame */}
        <HeroSection
          introFinished={introFinished}
          onExplore={scrollToContent}
        />

        {/* Normal Continuous Scroll Flow */}
        <div id="content-flow" className="relative z-20 w-full bg-pure-white">
          {/* Section 02: 3D Clothing Rail Archive */}
          <ArchiveRailSection />

          {/* Section 03: The Silhouette / Architectural Cuts */}
          <SilhouetteSection />

          {/* Section 04: The Product Catalog Grid */}
          <ProductCatalogSection />

          {/* Section 05: The Eyewear Capsule Cinematic Video */}
          <EyewearCapsuleSection />

          {/* Section 06: The Atelier Craftsmanship */}
          <AtelierSection onReturnToTop={scrollToTop} />

          {/* Global Minimalist Luxury Footer */}
          <Footer />
        </div>
      </div>
    </WatchlistProvider>
  );
}

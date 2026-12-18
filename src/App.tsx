import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { CinematicHero } from './components/CinematicHero';
import { InstitutionalSection } from './components/InstitutionalSection';
import { ProductShowcase } from './components/ProductShowcase';
import { StoreGallery } from './components/StoreGallery';
import { LocationSection } from './components/LocationSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

export function App() {
  const [headerSolid, setHeaderSolid] = useState(false);

  const handleHeroExitChange = useCallback((hasExited: boolean) => {
    setHeaderSolid(hasExited);
  }, []);

  // Recalcula ScrollTrigger uma única vez após fontes carregarem — apenas no topo (scrollY <= 2) e em desktop (> 768px)
  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active && window.innerWidth > 768 && window.scrollY <= 2) {
          ScrollTrigger.refresh();
        }
      });
    }
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F3E9] text-[#182019]">
      <Header isSolid={headerSolid} />
      <main>
        <CinematicHero onHeroExitChange={handleHeroExitChange} />
        <InstitutionalSection />
        <ProductShowcase />
        <StoreGallery />
        <LocationSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default App;

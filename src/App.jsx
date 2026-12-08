import { useCallback, useEffect, useState } from 'react';
import { Airplane3D } from './components/Airplane3D';
import { Footer } from './components/Footer';
import {
  CollegesMarquee,
  CoreTeamSection,
  CoreValuesSection,
  EliteProjectsSection,
  EventsSection,
  HeroSection,
  PremiumServicesSection,
  StatsSection,
  WhoWeAreSection,
} from './components/HomeSections';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { CookieBanner, ScrollToTop } from './components/Overlays';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const nav = document.querySelector('nav');
      if (nav) {
        nav.classList.toggle('scrolled', window.scrollY > 20);
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-primary">
      <IntroOverlay isVisible={showIntro} onComplete={handleIntroComplete} />
      <Airplane3D active={!showIntro} />
      <Navbar onReplayIntro={() => setShowIntro(true)} />
      <main className="pt-20">
        <div className="w-full">
          <HeroSection ready={!showIntro} />
          <CollegesMarquee />
          <StatsSection />
          <EliteProjectsSection />
          <WhoWeAreSection />
          <CoreValuesSection />
          <CoreTeamSection />
          <EventsSection />
          <PremiumServicesSection />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
      <CookieBanner delayShow={showIntro} />
    </div>
  );
}

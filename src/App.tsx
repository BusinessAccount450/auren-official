import { useState, useCallback } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DigitalSection } from './components/DigitalSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StudioSection } from './components/StudioSection';
import { WearSection } from './components/WearSection';

export default function App() {
  const [selectedDivision, setSelectedDivision] =
    useState<string>('AUREN Digital');

  const handleEnquire = useCallback((division?: string) => {
    if (division) {
      setSelectedDivision(division);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5]">
      <Navbar onEnquire={handleEnquire} />
      <main>
        <HeroSection />
        <DigitalSection onEnquire={handleEnquire} />
        <StudioSection onEnquire={handleEnquire} />
        <WearSection />
        <AboutSection />
        <ContactSection
          selectedDivision={selectedDivision}
          onSelectDivision={setSelectedDivision}
        />
      </main>
      <Footer />
    </div>
  );
}

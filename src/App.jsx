import React, { useState, useEffect } from 'react';
import { coachData } from './data/coachData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import TacticalBoard from './components/TacticalBoard';
import ExperienceTimeline from './components/ExperienceTimeline';
import LicensesBadges from './components/LicensesBadges';
import Competencies from './components/Competencies';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PrintCVModal from './components/PrintCVModal';

export default function App() {
  const [lang, setLang] = useState('sr');
  const [isCVOpen, setIsCVOpen] = useState(false);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const currentData = coachData[lang] || coachData.sr;

  return (
    <div className="portfolio-root" style={{ minHeight: '100vh', position: 'relative' }}>
      <a className="coach-skip btn-gold" href="#main-content">{lang === 'sr' ? 'Pređite na sadržaj' : 'Skip to content'}</a>
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenCV={() => setIsCVOpen(true)}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 1. Hero with 3D Three.js Soccer Ball & Stats */}
        <HeroSection
          data={currentData}
          lang={lang}
          onOpenCV={() => setIsCVOpen(true)}
        />

        {/* 2. About & Coaching Philosophy */}
        <PhilosophySection
          data={currentData}
          lang={lang}
        />

        {/* 3. Interactive 3D Tactical Board (4-3-3, 4-2-3-1, 3-5-2) */}
        <TacticalBoard
          data={currentData}
          lang={lang}
        />

        {/* 4. Career Experience Timeline (15 Years: Zvezda, Čukarički, Srbija, Kina) */}
        <ExperienceTimeline
          data={currentData}
          lang={lang}
        />

        {/* 5. UEFA Licences & Belgrade Football Academy Education */}
        <LicensesBadges
          data={currentData}
          lang={lang}
        />

        {/* 6. Professional Competencies & Tactical Breakdown */}
        <Competencies
          data={currentData}
          lang={lang}
        />

        {/* 7. Gallery & Pitch Action Media with Lightbox */}
        <GallerySection
          data={currentData}
          lang={lang}
        />

        {/* 8. Direct Contact (WhatsApp, Viber, Phone, Form) */}
        <ContactSection
          data={currentData}
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Print / Download CV Modal */}
      {isCVOpen && (
        <PrintCVModal
          data={currentData}
          lang={lang}
          onClose={() => setIsCVOpen(false)}
        />
      )}
    </div>
  );
}

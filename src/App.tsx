import React, { useState } from 'react';
import { NavSection } from './types';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ResumeSection } from './components/ResumeSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { ScrollReveal } from './components/ScrollReveal';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [accentColor, setAccentColor] = useState<string>('#10b981'); // Emerald default
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [contactPrefillSubject, setContactPrefillSubject] = useState<string>('');

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    // Scroll content area smoothly to top when switching view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireService = (serviceName: string) => {
    setContactPrefillSubject(`Inquiry regarding ${serviceName}`);
    setActiveSection('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#040b14] text-slate-100 flex flex-col lg:flex-row antialiased font-['Open_Sans',sans-serif]">
      {/* Mobile Top Navigation */}
      <MobileHeader 
        onOpenSidebar={() => setIsMobileOpen(true)}
        accentColor={accentColor}
      />

      {/* Left Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        accentColor={accentColor}
        isOpenMobile={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      {/* Main Content Area (Offset by sidebar width on desktop: lg:ml-[300px]) */}
      <main className="flex-1 lg:ml-[300px] min-h-screen relative w-full overflow-x-hidden">
        <ScrollReveal key={activeSection} duration={600} distance={24}>
          {activeSection === 'home' && (
            <HeroSection
              accentColor={accentColor}
              setAccentColor={setAccentColor}
              onNavigate={(sec) => handleSelectSection(sec)}
            />
          )}

          {activeSection === 'about' && (
            <AboutSection accentColor={accentColor} />
          )}

          {activeSection === 'resume' && (
            <ResumeSection accentColor={accentColor} />
          )}

          {activeSection === 'portfolio' && (
            <PortfolioSection accentColor={accentColor} />
          )}

          {activeSection === 'services' && (
            <ServicesSection 
              accentColor={accentColor} 
              onInquire={handleInquireService}
            />
          )}

          {activeSection === 'contact' && (
            <ContactSection 
              accentColor={accentColor}
              prefillSubject={contactPrefillSubject}
            />
          )}
        </ScrollReveal>
      </main>
    </div>
  );
}

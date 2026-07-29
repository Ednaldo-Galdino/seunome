import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { EquipmentSection } from './components/EquipmentSection';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { BrandsSection } from './components/BrandsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteSimulatorModal } from './components/QuoteSimulatorModal';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('home');

  const handleOpenQuoteModal = (serviceId?: string) => {
    setSelectedServiceForQuote(serviceId);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-cyan-500 selection:text-white flex flex-col">
      {/* Top Cyan Bar matching reference image */}
      <TopBar />

      {/* Main Header with logo badge & dark navigation bar */}
      <Header
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Banner with headline & business card overlay */}
      <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Services Catalog */}
      <div id="servicos">
        <ServicesSection onSelectService={(serviceId) => handleOpenQuoteModal(serviceId)} />
      </div>

      {/* Equipment Sales Store Section */}
      <EquipmentSection onOpenQuoteModal={(serviceId) => handleOpenQuoteModal(serviceId)} />

      {/* Before and After Gallery */}
      <BeforeAfterGallery />

      {/* Supported Brands */}
      <BrandsSection />

      {/* Customer Testimonials */}
      <TestimonialsSection />

      {/* FAQs */}
      <FaqSection />

      {/* Contact & Address Section */}
      <ContactSection />

      {/* Footer */}
      <Footer
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        setActiveSection={setActiveSection}
      />

      {/* Quote Simulator Modal */}
      <QuoteSimulatorModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialServiceId={selectedServiceForQuote}
      />

      {/* Floating WhatsApp Action Widget */}
      <FloatingWhatsapp />
    </div>
  );
}

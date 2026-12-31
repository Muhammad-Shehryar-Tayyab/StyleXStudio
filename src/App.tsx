import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceItem, BUSINESS_INFO } from './data/businessData';
import { MessageCircle, Phone } from 'lucide-react';

export default function App() {
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireService = (service: ServiceItem) => {
    const cleanNum = BUSINESS_INFO.whatsappNumber.replace(/[^0-9]/g, '');
    const message = `Hello Style X Studio! I would like to inquire about ${service.title} (${service.price}).`;
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col font-sans selection:bg-[#C9A45C] selection:text-[#0B0B0B]">
      {/* Sticky Navigation Header */}
      <Navbar onContactClick={scrollToContact} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection
          onContactClick={scrollToContact}
          onServicesClick={scrollToServices}
        />

        {/* About Section */}
        <AboutSection onExploreServices={scrollToServices} />

        {/* Services Section */}
        <ServicesSection onInquireService={handleInquireService} />

        {/* Gallery Section with Lightbox */}
        <GallerySection />

        {/* Verified Customer Reviews Section */}
        <ReviewsSection />

        {/* Contact Us & Location Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Discreet Mobile Quick Action Pill (Kept well below 15% sticky budget) */}
      <div className="fixed bottom-4 right-4 z-40 sm:hidden flex items-center gap-2">
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="w-11 h-11 rounded-full bg-[#171717] border border-[#2E2E2E] shadow-xl flex items-center justify-center text-white active:scale-95 transition-transform"
          aria-label="Call studio"
        >
          <Phone className="w-4 h-4 text-[#C9A45C]" />
        </a>

        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappNumber.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 rounded-full bg-[#25D366] text-[#0B0B0B] shadow-xl flex items-center justify-center font-bold active:scale-95 transition-transform"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
        </a>
      </div>
    </div>
  );
}

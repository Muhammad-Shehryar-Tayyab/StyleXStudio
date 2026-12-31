import React, { useState } from 'react';
import { Clock, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/businessData';

interface ServicesSectionProps {
  onInquireService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onInquireService }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [servicesList] = useState<ServiceItem[]>(SERVICES);

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Hair Cuts & Styling' },
    { id: 'beard', label: 'Beard Artistry' },
    { id: 'grooming', label: 'Facial & Scalp Care' },
    { id: 'packages', label: 'Signature Packages' },
  ];

  const filteredServices = activeCategory === 'all'
    ? servicesList
    : servicesList.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold mb-3">
              <span>Bespoke Menu</span>
              <span aria-hidden="true" className="text-neutral-600">/</span>
              <span>Tailored To You</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase font-luxury [text-wrap:balance]">
              Our Craft &amp; Services
            </h2>
            <p className="mt-4 text-[#BDBDBD] text-sm sm:text-base leading-relaxed">
              Every appointment is a personalized experience tailored to your facial contours, beard density, and desired aesthetic. Explore our signature grooming offerings.
            </p>
          </div>

          <div className="text-xs text-[#8E8E8E] max-w-xs md:text-right">
            <span>* Prices are suggested &amp; subject to personalized barber consultation.</span>
          </div>
        </div>

        {/* Category Filter Tabs (Interactive button controls) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#C9A45C] text-[#0B0B0B] shadow-sm'
                  : 'bg-[#171717] text-[#BDBDBD] hover:text-white hover:bg-[#202020] border border-[#262626]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid (Single-elevation, Hairline borders, No pill badges) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service, idx) => (
            <div
              key={service.id}
              className={`group flex flex-col justify-between rounded-lg bg-[#141414] border border-[#262626] hover:border-[#C9A45C]/50 transition-all duration-300 overflow-hidden ${
                service.popular ? 'relative ring-1 ring-[#C9A45C]/40' : ''
              }`}
            >
              {/* Card Header & Image */}
              <div>
                <div className="relative h-52 sm:h-56 overflow-hidden bg-[#1E1E1E]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/30 to-transparent" />
                  
                  {/* Subtle corner badge for signature/popular services */}
                  {service.popular && (
                    <div className="absolute top-3 right-3 bg-[#0B0B0B]/90 backdrop-blur-sm border border-[#C9A45C]/40 text-[#C9A45C] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded">
                      Studio Choice
                    </div>
                  )}

                  {/* Duration text */}
                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs text-[#BDBDBD] font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#C9A45C]" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-white tracking-wide font-luxury group-hover:text-[#C9A45C] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#8E8E8E] leading-relaxed line-clamp-3 mb-6">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer: Price & Book Button */}
              <div className="p-6 pt-0 border-t border-[#1F1F1F] mt-auto">
                <div className="flex items-center justify-between gap-4 pt-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8E8E8E] block">
                      Investment
                    </span>
                    <span className="text-lg sm:text-xl font-bold text-white font-mono tabular-nums">
                      {service.price}
                    </span>
                  </div>

                  <button
                    onClick={() => onInquireService(service)}
                    className="px-4 py-2.5 rounded bg-[#1C1C1C] hover:bg-[#C9A45C] text-[#C9A45C] hover:text-[#0B0B0B] border border-[#C9A45C]/40 hover:border-[#C9A45C] text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer group-hover:bg-[#C9A45C] group-hover:text-[#0B0B0B]"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note / Custom Consultations */}
        <div className="mt-14 p-6 sm:p-8 rounded-lg bg-[#141414] border border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#1C1C1C] border border-[#C9A45C]/30 flex items-center justify-center shrink-0 text-[#C9A45C]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-white font-luxury">
                Looking for a custom cut or bridal groom package?
              </h4>
              <p className="text-xs sm:text-sm text-[#8E8E8E]">
                We cater to custom styling requests, beard re-contouring, and pre-event gentleman grooming.
              </p>
            </div>
          </div>
          <button
            onClick={() => onInquireService(servicesList[6])}
            className="px-6 py-3 rounded bg-[#C9A45C] hover:bg-[#d6b36d] text-[#0B0B0B] text-xs font-bold uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Inquire Packages
          </button>
        </div>

      </div>
    </section>
  );
};

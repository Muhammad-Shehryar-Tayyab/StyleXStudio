import React from 'react';
import { Award, Users, Smile, Sparkles, Coffee } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface AboutSectionProps {
  onExploreServices: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExploreServices }) => {
  const pillars = [
    {
      icon: Users,
      title: 'Professional Staff',
      desc: 'Expert master stylists and barbers trained in contemporary fades, classic scissor precision, and facial geometry consultations.'
    },
    {
      icon: Smile,
      title: 'Customer Satisfaction',
      desc: 'Over 590+ verified 5-star customer reviews reflecting our commitment to tailoring every cut to your individual personality.'
    },
    {
      icon: Sparkles,
      title: 'Premium Grooming Experience',
      desc: 'Steamed hot towel treatments, imported organic hair tonics, soothing aftershaves, and straight razor detailing.'
    },
    {
      icon: Coffee,
      title: 'Welcoming Atmosphere',
      desc: 'Step into a calm gentleman’s sanctuary with plush seating, ambient lighting, and courteous hospitality in Satellite Town.'
    },
    {
      icon: Award,
      title: 'Quality Service & Hygiene',
      desc: 'Strict hospital-grade UV sterilization of clippers, scissors, fresh disposable neck strips, and single-use razor blades.'
    }
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#0E0E0E] relative overflow-hidden border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold mb-3">
            <span>The Grooming Philosophy</span>
            <span aria-hidden="true" className="text-neutral-600">/</span>
            <span>Rawalpindi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase font-luxury leading-tight [text-wrap:balance]">
            {BUSINESS_INFO.aboutHeading}
          </h2>
          <p className="mt-5 text-[#BDBDBD] text-base sm:text-lg leading-relaxed">
            Founded in the heart of Satellite Town, Style X Studio was created to elevate the standard of men&apos;s grooming in Rawalpindi. We believe that true grooming is an art form—a deliberate ritual of precision, hygiene, and self-care that empowers you to walk out feeling transformed.
          </p>
        </div>

        {/* 2-Column Asymmetric Grid: Editorial Images + Core Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Visual Showcase (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-lg overflow-hidden border border-[#262626] shadow-2xl group">
              <img
                src="/src/assets/images/about_barber_craft_1793879882354.jpg"
                alt="Master barber craft with gold-accented scissors at Style X Studio"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[11px] uppercase tracking-widest text-[#C9A45C] font-semibold block mb-1">
                  Artisan Precision
                </span>
                <p className="text-white font-medium text-sm">
                  Traditional straight razor &amp; Japanese shear mastery.
                </p>
              </div>
            </div>

            {/* Secondary atmospheric card */}
            <div className="p-6 rounded-lg bg-[#141414] border border-[#262626]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-widest text-[#C9A45C] font-semibold">
                  Studio Standards
                </span>
                <span className="text-xs font-mono text-[#8E8E8E]">4.5 ★ Rating</span>
              </div>
              <p className="text-sm text-[#BDBDBD] leading-relaxed">
                &ldquo;Every haircut begins with a personal consultation to evaluate your face shape, growth pattern, and lifestyle. We don’t rush; we sculpt.&rdquo;
              </p>
            </div>
          </div>

          {/* Core Pillars (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`p-6 rounded-lg bg-[#141414]/90 border border-[#262626] hover:border-[#C9A45C]/40 transition-colors duration-200 ${
                      idx === 0 ? 'sm:col-span-2 bg-gradient-to-r from-[#171717] to-[#141414]' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded bg-[#1C1C1C] border border-[#2E2E2E] flex items-center justify-center shrink-0 text-[#C9A45C]">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white tracking-wide font-luxury mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#8E8E8E] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={onExploreServices}
                className="text-xs uppercase tracking-[0.2em] text-[#C9A45C] hover:text-[#d6b36d] font-semibold flex items-center gap-2 group transition-colors py-2"
              >
                <span>View Full Grooming Menu</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

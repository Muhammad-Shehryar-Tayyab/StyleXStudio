import React from 'react';
import { Star, MapPin, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface HeroSectionProps {
  onContactClick: () => void;
  onServicesClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onServicesClick,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 lg:py-32 overflow-hidden bg-[#0B0B0B]"
    >
      {/* Background Photography with Layered Measured Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_barber_luxury_1793879879692.jpg"
          alt="Style X Studio luxury barber shop interior in Rawalpindi"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured dark gradient scrims for optical compensation and 4.5:1 text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,164,92,0.08)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Unboxed Brand Kicker (No Pill Badges as per Zero-Pill Discipline) */}
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold mb-5">
            <span>Style X Studio</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span>Satellite Town, Rawalpindi</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span>Men&apos;s Grooming</span>
          </div>

          {/* Main Hero Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white uppercase leading-[1.08] mb-6 font-luxury [text-wrap:balance]">
            LOOK SHARP. <br />
            <span className="gold-gradient-text">FEEL CONFIDENT.</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-[#BDBDBD] font-normal leading-relaxed max-w-2xl mb-10 [text-wrap:balance]">
            {BUSINESS_INFO.subheading}
          </p>

          {/* Two Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-14">
            <button
              onClick={onContactClick}
              className="px-8 py-4 bg-[#C9A45C] hover:bg-[#d6b36d] text-[#0B0B0B] font-bold text-xs uppercase tracking-[0.2em] rounded transition-all duration-200 active:scale-95 shadow-lg shadow-[#C9A45C]/20 hover:shadow-[0_0_25px_rgba(201,164,92,0.5)] flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Contact Studio</span>
              <ArrowRight className="w-4 h-4 text-[#0B0B0B] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onServicesClick}
              className="px-8 py-4 bg-[#171717]/80 hover:bg-[#202020] text-white hover:text-[#C9A45C] font-semibold text-xs uppercase tracking-[0.2em] rounded border border-[#333333] hover:border-[#C9A45C]/60 transition-all duration-200 cursor-pointer flex items-center justify-center"
            >
              Explore Our Services
            </button>
          </div>

          {/* Hero Trust Anchor Strip (Single-elevation, Tabular figures, Unboxed metadata) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-[#262626]/80">
            {/* Google Rating */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 mb-1">
                <div className="flex items-center text-[#C9A45C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A45C]" />
                  ))}
                </div>
                <span className="text-white font-bold text-sm tracking-tight font-mono tabular-nums">
                  {BUSINESS_INFO.rating} / 5.0
                </span>
              </div>
              <span className="text-xs text-[#8E8E8E] uppercase tracking-wider">
                Google Rating ({BUSINESS_INFO.reviewsCount} Reviews)
              </span>
            </div>

            {/* Location */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 text-white font-semibold text-sm mb-1">
                <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>Satellite Town</span>
              </div>
              <span className="text-xs text-[#8E8E8E] uppercase tracking-wider">
                6th Rd, Rawalpindi
              </span>
            </div>

            {/* Service Quality */}
            <div className="col-span-2 sm:col-span-1 flex flex-col">
              <div className="flex items-center gap-1.5 text-white font-semibold text-sm mb-1">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>Master Barbers</span>
              </div>
              <span className="text-xs text-[#8E8E8E] uppercase tracking-wider">
                100% Sanitized &amp; Bespoke
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom scroll indicator / divider */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E8E8E]">Scroll Down</span>
        <div className="w-[1px] h-6 bg-gradient-to-b from-[#C9A45C] to-transparent" />
      </div>
    </section>
  );
};

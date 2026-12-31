import React from 'react';
import { Scissors, Star, MapPin, Phone, MessageSquare, ArrowUp, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080808] border-t border-[#1C1C1C] text-[#8E8E8E] text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1A1A1A]">
          
          {/* Brand & Introduction (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <span className="w-8 h-8 rounded-full border border-[#C9A45C]/50 flex items-center justify-center bg-[#141414]">
                <Scissors className="w-4 h-4 text-[#C9A45C]" />
              </span>
              <span className="font-luxury uppercase text-lg font-bold tracking-[0.18em]">
                Style <span className="text-[#C9A45C]">X</span> Studio
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed pr-4">
              Rawalpindi&apos;s premier men&apos;s grooming studio. Bringing together master barber artistry, precision straight razor craft, and a hospitable gentleman&apos;s lounge ambiance in Satellite Town.
            </p>

            {/* Google Rating Trust Badge */}
            <div className="pt-2 flex items-center gap-3">
              <div className="flex items-center text-[#C9A45C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#C9A45C]" />
                ))}
              </div>
              <span className="text-white font-mono font-bold text-xs">
                {BUSINESS_INFO.rating} / 5.0
              </span>
              <span className="text-neutral-500">·</span>
              <span className="text-neutral-400">
                {BUSINESS_INFO.reviewsCount} Google Reviews
              </span>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold font-luxury">
              Navigation
            </h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-[#C9A45C] transition-colors uppercase tracking-wider text-[11px]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Suggested Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold font-luxury">
              Craft Offerings
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <a href="#services" className="hover:text-[#C9A45C] transition-colors">
                  Men&apos;s Haircut &amp; Taper Fade
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C9A45C] transition-colors">
                  Beard Sculpting &amp; Razor Finish
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C9A45C] transition-colors">
                  Hot Towel Beard Therapy
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C9A45C] transition-colors">
                  Hair Wash &amp; Scalp Revitalizer
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C9A45C] transition-colors">
                  Deep Cleanse Facial &amp; Mask
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C9A45C] transition-colors">
                  Complete Grooming Package
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details & Socials (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold font-luxury">
              Location &amp; Inquiries
            </h4>
            
            <p className="text-xs leading-relaxed text-[#A0A0A0]">
              {BUSINESS_INFO.address.full}
            </p>

            <div className="pt-1">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="text-white hover:text-[#C9A45C] font-mono text-xs font-bold block"
              >
                Phone: {BUSINESS_INFO.phone}
              </a>
              <span className="text-[11px] text-[#7A7A7A]">Mon – Sun: 10:00 AM – 11:00 PM</span>
            </div>

            {/* Social Icons */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#141414] border border-[#262626] hover:border-[#C9A45C] hover:text-[#C9A45C] text-neutral-300 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <span className="font-bold text-xs">f</span>
              </a>
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#141414] border border-[#262626] hover:border-[#C9A45C] hover:text-[#C9A45C] text-neutral-300 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <span className="font-bold text-xs">ig</span>
              </a>
              <a
                href={BUSINESS_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#141414] border border-[#262626] hover:border-[#C9A45C] hover:text-[#C9A45C] text-neutral-300 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#141414] border border-[#262626] hover:border-[#C9A45C] hover:text-[#C9A45C] text-neutral-300 flex items-center justify-center transition-colors"
                aria-label="Google Maps"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Local SEO Keywords */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#6A6A6A]">
          <div>
            &copy; {new Date().getFullYear()} Style X Studio Rawalpindi. All rights reserved.
          </div>

          <div className="text-center md:text-right">
            <span>Barber Shop in Rawalpindi · Satellite Town · Men&apos;s Grooming Studio</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C9A45C]" />
          </button>
        </div>

      </div>
    </footer>
  );
};

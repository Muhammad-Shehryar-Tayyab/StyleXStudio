import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#262626] shadow-xl py-3.5'
          : 'bg-gradient-to-b from-[#0B0B0B]/90 via-[#0B0B0B]/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Strictly adheres to the 3-zone Top Bar Contract: Brand - Links - 1 Action */}
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (Single text element in luxury display font) */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-xl font-bold tracking-wider text-white whitespace-nowrap shrink-0 group"
          >
            <span className="w-8 h-8 rounded-full border border-[#C9A45C]/50 flex items-center justify-center bg-[#171717] group-hover:border-[#C9A45C] transition-colors">
              <Scissors className="w-4 h-4 text-[#C9A45C]" />
            </span>
            <span className="font-luxury uppercase text-lg sm:text-xl font-semibold tracking-[0.18em]">
              Style <span className="text-[#C9A45C]">X</span> Studio
            </span>
          </a>

          {/* Zone 2: 4–6 Single-Line Text Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#BDBDBD] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0 relative py-1 text-[13px] tracking-widest uppercase hover:after:w-full after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C9A45C] after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#BDBDBD] hover:text-white px-3 py-2 rounded border border-[#262626] hover:border-[#C9A45C]/50 transition-colors"
              title="Call studio directly"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span className="font-mono text-xs">{BUSINESS_INFO.phone}</span>
            </a>

            <button
              onClick={onContactClick}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0B] bg-[#C9A45C] hover:bg-[#d6b36d] active:scale-95 rounded transition-all whitespace-nowrap shrink-0 shadow-sm hover:shadow-[0_0_20px_rgba(201,164,92,0.4)] cursor-pointer"
            >
              Contact Studio
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-[#C9A45C] transition-colors rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A45C]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0B0B]/98 border-b border-[#262626] px-6 py-6 transition-all duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium tracking-widest uppercase text-[#BDBDBD] hover:text-[#C9A45C] py-2 border-b border-[#1E1E1E]"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded border border-[#262626] text-white hover:border-[#C9A45C] text-xs font-medium uppercase tracking-wider"
              >
                <Phone className="w-4 h-4 text-[#C9A45C]" />
                Call Studio: {BUSINESS_INFO.phone}
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-3 px-4 rounded bg-[#C9A45C] text-[#0B0B0B] font-semibold text-xs uppercase tracking-widest hover:bg-[#d6b36d] transition-colors cursor-pointer"
              >
                Contact Studio
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

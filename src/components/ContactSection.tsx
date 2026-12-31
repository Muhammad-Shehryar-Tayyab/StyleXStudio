import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Navigation, Clock, Mail, Send, Check, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please provide your name';
    if (!contact.trim()) errs.contact = 'Please provide a phone number or email';
    if (!message.trim() || message.trim().length < 5) errs.message = 'Please provide a message (minimum 5 characters)';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Send via WhatsApp or trigger confirmation
    const waText = `Inquiry for Style X Studio:
• From: ${name.trim()}
• Contact: ${contact.trim()}
• Subject: ${subject}
• Message: ${message.trim()}`;

    const cleanNum = BUSINESS_INFO.whatsappNumber.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanNum}?text=${encodeURIComponent(waText)}`;
    
    setFormSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold mb-3">
            <span>Get In Touch</span>
            <span aria-hidden="true" className="text-neutral-600">/</span>
            <span>Rawalpindi Studio</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase font-luxury leading-tight mb-4 [text-wrap:balance]">
            Visit Style X Studio
          </h2>

          <p className="text-sm sm:text-base text-[#BDBDBD] max-w-xl mx-auto leading-relaxed">
            Conveniently situated in Satellite Town on 6th Road, Rawalpindi. Walk-ins welcome based on stylist availability; appointments recommended.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Business Info & Actions (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Details Card */}
            <div className="p-8 rounded-xl bg-[#141414] border border-[#262626] shadow-xl space-y-6">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] font-semibold block mb-1">
                  Gentleman&apos;s Studio
                </span>
                <h3 className="text-2xl font-bold text-white font-luxury">
                  STYLE X STUDIO
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#1F1F1F]">
                <MapPin className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8E8E8E] font-semibold mb-1">
                    Studio Address
                  </h4>
                  <p className="text-white text-sm leading-relaxed font-medium">
                    {BUSINESS_INFO.address.line1},<br />
                    {BUSINESS_INFO.address.line2}, {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.country}.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#1F1F1F]">
                <Phone className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8E8E8E] font-semibold mb-1">
                    Direct Phone Line
                  </h4>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-white hover:text-[#C9A45C] text-lg font-mono font-bold tracking-wide transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <span className="text-[11px] text-[#8E8E8E] block mt-0.5">
                    Click to call studio front desk
                  </span>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#1F1F1F]">
                <Clock className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                <div className="w-full">
                  <h4 className="text-xs uppercase tracking-wider text-[#8E8E8E] font-semibold mb-2">
                    Studio Working Hours
                  </h4>
                  <div className="space-y-1.5 text-xs text-[#BDBDBD]">
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between">
                        <span>{h.days}:</span>
                        <span className="font-mono text-white">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions Strip */}
              <div className="pt-4 border-t border-[#1F1F1F] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="py-3 px-4 rounded bg-[#1C1C1C] hover:bg-[#252525] text-white border border-[#333333] hover:border-[#C9A45C] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded bg-[#1C2E20] hover:bg-[#223927] text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 py-3 px-4 rounded bg-[#C9A45C] hover:bg-[#d6b36d] text-[#0B0B0B] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions On Maps</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed & Contact Form (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Google Maps Responsive Frame */}
            <div className="rounded-xl overflow-hidden border border-[#262626] bg-[#141414] shadow-xl">
              <div className="p-4 bg-[#171717] border-b border-[#262626] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-white font-medium">
                  <MapPin className="w-4 h-4 text-[#C9A45C]" />
                  <span>Satellite Town 6th Road Location</span>
                </div>
                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase tracking-wider text-[#C9A45C] hover:underline"
                >
                  View Large Map
                </a>
              </div>

              <div className="relative w-full h-72 sm:h-80 bg-[#121212]">
                <iframe
                  title="Style X Studio Rawalpindi Location Map"
                  src="https://maps.google.com/maps?q=D27%20Dar%20Street%206th%20Rd%20Satellite%20Town%20Rawalpindi%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Direct Message Form */}
            <div className="p-8 rounded-xl bg-[#141414] border border-[#262626]">
              <h3 className="text-xl font-bold text-white font-luxury mb-2">
                Send A Direct Studio Message
              </h3>
              <p className="text-xs text-[#8E8E8E] mb-6">
                Have a question regarding custom packages, pricing, or timings? Message our reception directly.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-lg bg-[#1B2A1E] border border-emerald-500/40 text-center">
                  <Check className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <h4 className="text-base font-bold text-white font-luxury">Message Dispatched!</h4>
                  <p className="text-xs text-[#BDBDBD] mt-1">
                    Thank you. We have opened WhatsApp with your inquiry. We look forward to welcoming you to Style X Studio.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 text-xs uppercase tracking-wider text-[#C9A45C] hover:underline font-semibold"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-[#0B0B0B] border rounded text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C9A45C] ${
                          errors.name ? 'border-red-500' : 'border-[#262626]'
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Phone / Email *"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className={`w-full px-4 py-2.5 bg-[#0B0B0B] border rounded text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C9A45C] ${
                          errors.contact ? 'border-red-500' : 'border-[#262626]'
                        }`}
                      />
                      {errors.contact && <p className="text-[11px] text-red-400 mt-1">{errors.contact}</p>}
                    </div>
                  </div>

                  <div>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0B0B0B] border border-[#262626] rounded text-xs sm:text-sm text-white focus:outline-none focus:border-[#C9A45C]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Haircut & Beard Package">Haircut &amp; Beard Package</option>
                      <option value="Groom / Wedding Styling">Groom / Wedding Styling</option>
                      <option value="Timing & Wait Times">Timing &amp; Wait Times</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      placeholder="Your message or special request..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`w-full px-4 py-2.5 bg-[#0B0B0B] border rounded text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C9A45C] ${
                        errors.message ? 'border-red-500' : 'border-[#262626]'
                      }`}
                    />
                    {errors.message && <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded bg-[#C9A45C] hover:bg-[#d6b36d] text-[#0B0B0B] text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message Via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { Star, ExternalLink, CheckCircle2, ThumbsUp } from 'lucide-react';
import { BUSINESS_INFO, REVIEW_THEMES, TESTIMONIALS } from '../data/businessData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold mb-3">
            <span>Verified Google Reputation</span>
            <span aria-hidden="true" className="text-neutral-600">/</span>
            <span>Rawalpindi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase font-luxury leading-tight mb-4 [text-wrap:balance]">
            TRUSTED BY OUR CUSTOMERS
          </h2>

          <p className="text-sm sm:text-base text-[#BDBDBD] max-w-xl mx-auto leading-relaxed">
            Authentic experiences from gentlemen who trust Style X Studio for their signature look, grooming rituals, and event styling.
          </p>

          {/* Core Trust Scoreboard (Zero-pill layout, Tabular figures) */}
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center justify-center gap-6 p-6 rounded-lg bg-[#141414] border border-[#262626]">
            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl font-bold text-white font-mono tabular-nums">
                {BUSINESS_INFO.rating}
              </span>
              <div className="text-left">
                <div className="flex items-center text-[#C9A45C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A45C]" />
                  ))}
                </div>
                <span className="text-[11px] text-[#8E8E8E] uppercase tracking-wider block mt-1">
                  Overall Google Rating
                </span>
              </div>
            </div>

            <div className="hidden sm:block w-[1px] h-10 bg-[#262626]" />

            <div className="text-left">
              <span className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums block">
                {BUSINESS_INFO.reviewsCount}
              </span>
              <span className="text-[11px] text-[#8E8E8E] uppercase tracking-wider">
                Total Customer Reviews
              </span>
            </div>

            <div className="hidden sm:block w-[1px] h-10 bg-[#262626]" />

            <a
              href={BUSINESS_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded bg-[#1F1F1F] hover:bg-[#C9A45C] text-white hover:text-[#0B0B0B] border border-[#333333] hover:border-[#C9A45C] text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <span>Read Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 4 Review Themes Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {REVIEW_THEMES.map((theme) => (
            <div
              key={theme.title}
              className="p-6 rounded-lg bg-[#141414] border border-[#262626] hover:border-[#C9A45C]/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-[#C9A45C] font-semibold">
                  {theme.score} Rating
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#C9A45C]" />
              </div>
              <h3 className="text-base font-bold text-white font-luxury mb-2">
                {theme.title}
              </h3>
              <p className="text-xs text-[#8E8E8E] leading-relaxed">
                {theme.description}
              </p>
            </div>
          ))}
        </div>

        {/* Customer Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="p-8 rounded-lg bg-[#141414] border border-[#262626] flex flex-col justify-between hover:border-[#383838] transition-colors"
            >
              <div>
                {/* Rating Stars & Unboxed Metadata */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-[#C9A45C]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C9A45C]" />
                    ))}
                  </div>

                  <div className="text-xs text-[#8E8E8E] flex items-center gap-1.5">
                    <span>{review.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-neutral-500">{review.date}</span>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-[#D4D4D4] italic leading-relaxed mb-6">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-4 border-t border-[#1F1F1F]">
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    {review.author}
                  </h4>
                  <span className="text-xs text-[#8E8E8E]">Rawalpindi Resident</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#1C1C1C] border border-[#2E2E2E] flex items-center justify-center text-[#C9A45C]">
                  <ThumbsUp className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to Google Reviews */}
        <div className="mt-12 text-center">
          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A45C] hover:text-[#d6b36d] font-semibold transition-colors py-2"
          >
            <span>Explore all 593 reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};

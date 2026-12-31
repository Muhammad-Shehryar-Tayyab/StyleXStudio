import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/businessData';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Showcase' },
    { id: 'haircuts', label: 'Haircuts & Craft' },
    { id: 'beards', label: 'Beard Sculpting' },
    { id: 'interior', label: 'Studio Interior' },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const openLightbox = (item: GalleryItem) => {
    setSelectedImage(item);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex(i => i.id === selectedImage.id);
    if (currentIndex === -1) return;

    if (direction === 'next') {
      const nextIndex = (currentIndex + 1) % filteredItems.length;
      setSelectedImage(filteredItems[nextIndex]);
    } else {
      const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
      setSelectedImage(filteredItems[prevIndex]);
    }
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#0E0E0E] relative border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold mb-3">
              <span>Visual Portfolio</span>
              <span aria-hidden="true" className="text-neutral-600">/</span>
              <span>The Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase font-luxury [text-wrap:balance]">
              Artistry In Every Detail
            </h2>
            <p className="mt-4 text-[#BDBDBD] text-sm sm:text-base leading-relaxed">
              Explore our master haircuts, precision beard fades, razor finishes, and the bespoke aesthetic of our Satellite Town studio.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#C9A45C] text-[#0B0B0B]'
                    : 'bg-[#171717] text-[#BDBDBD] hover:text-white border border-[#262626]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative h-80 rounded-lg overflow-hidden bg-[#141414] border border-[#262626] hover:border-[#C9A45C]/50 cursor-pointer transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover Details */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="w-9 h-9 rounded-full bg-[#0B0B0B]/80 backdrop-blur-sm border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] group-hover:scale-110 transition-transform">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A45C] font-semibold block mb-1">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-wide font-luxury mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#BDBDBD] line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-[#1C1C1C] border border-[#333333] text-white hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous image */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('prev');
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#1C1C1C]/80 border border-[#333333] text-white hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next image */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('next');
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#1C1C1C]/80 border border-[#333333] text-white hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-lg overflow-hidden border border-[#2E2E2E] shadow-2xl bg-[#141414] max-h-[70vh]">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full max-h-[70vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-4 text-center max-w-xl">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] font-semibold">
                {selectedImage.categoryLabel}
              </span>
              <h4 className="text-xl font-bold text-white font-luxury mt-1 mb-2">
                {selectedImage.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#BDBDBD]">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

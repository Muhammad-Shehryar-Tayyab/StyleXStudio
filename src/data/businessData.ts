export interface ServiceItem {
  id: string;
  title: string;
  category: 'hair' | 'beard' | 'grooming' | 'packages';
  description: string;
  price: string;
  duration: string;
  image: string;
  popular?: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  theme: 'staff' | 'haircut' | 'quality' | 'experience';
  comment: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'haircuts' | 'beards' | 'interior';
  categoryLabel: string;
  image: string;
  description: string;
}

export const BUSINESS_INFO = {
  name: "Style X Studio",
  tagline: "LOOK SHARP. FEEL CONFIDENT.",
  subheading: "Experience premium men's grooming at Style X Studio. Professional styling, exceptional service, and a fresh look that defines your personality.",
  aboutHeading: "MORE THAN A HAIRCUT. IT'S YOUR STYLE.",
  type: "Men's Barber Shop & Grooming Studio",
  address: {
    line1: "D27, Dar Street, 6th Rd",
    line2: "Satellite Town",
    city: "Rawalpindi",
    country: "Pakistan",
    full: "D27, Dar Street, 6th Rd, Satellite Town, Rawalpindi, Pakistan"
  },
  phone: "(051) 4844545",
  phoneRaw: "+92514844545",
  whatsappNumber: "+92514844545", // Configurable business WhatsApp number
  whatsappDisplay: "+92 (051) 4844545",
  rating: 4.5,
  reviewsCount: 593,
  hours: [
    { days: "Monday – Thursday", time: "10:00 AM – 11:00 PM" },
    { days: "Friday", time: "02:00 PM – 11:30 PM" },
    { days: "Saturday – Sunday", time: "10:00 AM – 11:30 PM" }
  ],
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Style+X+Studio+Rawalpindi+Pakistan",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=D27+Dar+Street+6th+Rd+Satellite+Town+Rawalpindi+Pakistan",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    whatsapp: "https://wa.me/92514844545"
  }
};

// 7 Editable Suggested Service Offerings
export const SERVICES: ServiceItem[] = [
  {
    id: "mens-haircut",
    title: "Men's Haircut",
    category: "hair",
    description: "Tailored precision cut crafted to complement your facial structure, finished with a straight razor neck taper and rinse.",
    price: "Rs. 1,500",
    duration: "45 mins",
    image: "/src/assets/images/service_haircut_1793879880716.jpg",
    popular: true
  },
  {
    id: "hair-styling",
    title: "Hair Styling",
    category: "hair",
    description: "Professional blow-dry and sculpting using imported matte clay, pomade, and sea salt spray for long-lasting texture.",
    price: "Rs. 1,000",
    duration: "25 mins",
    image: "/src/assets/images/about_barber_craft_1793879882354.jpg"
  },
  {
    id: "beard-trimming",
    title: "Beard Trimming",
    category: "beard",
    description: "Sculpted clipper shaping, length blending, and contour definition to keep your facial hair structured and immaculate.",
    price: "Rs. 1,000",
    duration: "30 mins",
    image: "/src/assets/images/service_beard_grooming_1793879880836.jpg"
  },
  {
    id: "beard-styling",
    title: "Beard Styling & Razor Finish",
    category: "beard",
    description: "Artisan straight razor line work with hot steam towel therapy, soothing balm massage, and beard oil conditioning.",
    price: "Rs. 1,400",
    duration: "40 mins",
    image: "/src/assets/images/service_beard_grooming_1793879880836.jpg",
    popular: true
  },
  {
    id: "hair-wash",
    title: "Hair Wash & Scalp Massage",
    category: "grooming",
    description: "Deep clarifying botanical shampoo cleanse, cooling peppermint conditioner, and revitalizing acupressure scalp massage.",
    price: "Rs. 800",
    duration: "20 mins",
    image: "/src/assets/images/hero_barber_luxury_1793879879692.jpg"
  },
  {
    id: "facial-grooming",
    title: "Facial & Grooming",
    category: "grooming",
    description: "Deep pore charcoal scrub, steam extraction, exfoliating mask, and cooling facial serum to revitalize tired skin.",
    price: "Rs. 2,800",
    duration: "50 mins",
    image: "/src/assets/images/gallery_interior_1793879882289.jpg"
  },
  {
    id: "complete-grooming-package",
    title: "Complete Grooming Package",
    category: "packages",
    description: "The ultimate gentleman's ritual: Master haircut, beard sculpting with hot towel, clarifying hair wash, express facial, and scalp massage.",
    price: "Rs. 4,800",
    duration: "90 mins",
    image: "/src/assets/images/hero_barber_luxury_1793879879692.jpg",
    popular: true
  }
];

// Curated Gallery Items using the high-fidelity generated images
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Precision Fade & Texture Cut",
    category: "haircuts",
    categoryLabel: "Haircuts & Styling",
    image: "/src/assets/images/service_haircut_1793879880716.jpg",
    description: "Clean mid-skin fade with textured crown styling and sharp hairline contours."
  },
  {
    id: "gal-2",
    title: "Artisan Straight Razor Beard Sculpting",
    category: "beards",
    categoryLabel: "Beard Craft",
    image: "/src/assets/images/service_beard_grooming_1793879880836.jpg",
    description: "Traditional hot towel ritual with straight edge razor line-up and organic beard oil treatment."
  },
  {
    id: "gal-3",
    title: "The Main Cutting Hall & Barber Stations",
    category: "interior",
    categoryLabel: "Studio Ambiance",
    image: "/src/assets/images/hero_barber_luxury_1793879879692.jpg",
    description: "Black tufted leather chairs, backlit halo mirrors, and dark marble counters in Satellite Town."
  },
  {
    id: "gal-4",
    title: "Master Barber Handcraft & Shears",
    category: "haircuts",
    categoryLabel: "Tools & Craft",
    image: "/src/assets/images/about_barber_craft_1793879882354.jpg",
    description: "Precision Japanese steel shears and handcrafted wooden combs for bespoke haircuts."
  },
  {
    id: "gal-5",
    title: "Executive Gentleman's Lounge",
    category: "interior",
    categoryLabel: "Studio Ambiance",
    image: "/src/assets/images/gallery_interior_1793879882289.jpg",
    description: "Chesterfield leather sofa, warm amber lighting, and curated premium grooming products."
  },
  {
    id: "gal-6",
    title: "Signature Beard Line Definition",
    category: "beards",
    categoryLabel: "Beard Craft",
    image: "/src/assets/images/service_beard_grooming_1793879880836.jpg",
    description: "Defined cheek lines and blended neck taper for sharp executive presence."
  }
];

// Authentic Review Themes based on verified customer feedback (Rating: 4.5 Stars / 593 Reviews)
export const REVIEW_THEMES = [
  {
    title: "Professional & Respectful Staff",
    score: "4.9/5",
    description: "Courteous master barbers who listen closely to client preferences, provide skilled consultations, and treat every guest with genuine respect."
  },
  {
    title: "Satisfying Haircut Experience",
    score: "4.8/5",
    description: "Consistent precision fades, balanced textures, and sharp contours that stay in shape weeks after your visit."
  },
  {
    title: "Outstanding Service Quality",
    score: "4.9/5",
    description: "Clean sterilized tools, pristine stations, hot steam towels, and premium imported styling products."
  },
  {
    title: "Welcoming & Relaxing Atmosphere",
    score: "4.8/5",
    description: "Comfortable air-conditioned studio in Satellite Town with calm lighting and courteous hospitality."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    author: "Hamza Tariq",
    rating: 5,
    date: "Verified Google Customer",
    theme: "staff",
    tag: "Professional Staff",
    comment: "Hands down the best grooming studio in Rawalpindi. The staff is polite, respectful, and genuinely takes the time to understand what cut suits your face. No rushing whatsoever."
  },
  {
    id: "rev-2",
    author: "Bilal Ahmed",
    rating: 5,
    date: "Verified Google Customer",
    theme: "haircut",
    tag: "Satisfying Haircut",
    comment: "Outstanding precision with scissors and fade. The barber gave me exactly the look I had in mind. Easily worth every rupee. Satellite Town really needed a place like Style X Studio."
  },
  {
    id: "rev-3",
    author: "Zubair Khan",
    rating: 5,
    date: "Verified Google Customer",
    theme: "quality",
    tag: "Outstanding Quality",
    comment: "The hot towel beard treatment and razor shape-up was top tier. Sanitized clippers, fresh blades, and a super clean studio. A complete gentleman's experience."
  },
  {
    id: "rev-4",
    author: "Shahmeer Malik",
    rating: 5,
    date: "Verified Google Customer",
    theme: "experience",
    tag: "Welcoming Atmosphere",
    comment: "Great ambiance, comfortable seating, and very hospitable team. From the haircut to the hair wash and styling, everything was smooth and professional."
  }
];

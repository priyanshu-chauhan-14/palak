import React, { useState, useEffect } from 'react';
import { Camera, Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';

const defaultPhotos = [
  {
    id: 1,
    url: "our-glimpse/IMG_20251225_160532.jpg",
    date: "25 Dec 2025",
    caption: "Christmas warmth with you",
    note: "Every ordinary day feels like a festival whenever I get to spend it beside you.",
    rotation: "-rotate-2"
  },
  {
    id: 2,
    url: "our-glimpse/IMG_20251225_160546.jpg",
    date: "25 Dec 2025",
    caption: "The prettiest smile in the universe",
    note: "Your laughter is my favorite sound. Nothing lights up a room quite like your joy.",
    rotation: "rotate-2"
  },
  {
    id: 3,
    url: "our-glimpse/IMG_20251227_144217.jpg",
    date: "27 Dec 2025",
    caption: "Winter afternoon magic",
    note: "Cold December breeze outside, but pure golden warmth whenever you look at me.",
    rotation: "-rotate-1"
  },
  {
    id: 4,
    url: "our-glimpse/IMG_20251227_145622.jpg",
    date: "27 Dec 2025",
    caption: "Forever holding your hand",
    note: "Walking through life side by side with you is everything I could ever dream of.",
    rotation: "rotate-3"
  },
  {
    id: 5,
    url: "our-glimpse/IMG_20251228_141407.jpg",
    date: "28 Dec 2025",
    caption: "Caught in a sweet moment",
    note: "Even a single candid frame with you turns into my most treasured memory.",
    rotation: "-rotate-3"
  },
  {
    id: 6,
    url: "our-glimpse/IMG_20251228_141446.jpg",
    date: "28 Dec 2025",
    caption: "Pure elegance & grace",
    note: "You get more breathtaking with every passing day. Inside and out, you are pure gold.",
    rotation: "rotate-1"
  },
  {
    id: 7,
    url: "our-glimpse/IMG_20251228_144245.jpg",
    date: "28 Dec 2025",
    caption: "Smiles that melt my heart",
    note: "When you smile like this, every worry in my entire world disappears in a second.",
    rotation: "-rotate-2"
  },
  {
    id: 8,
    url: "our-glimpse/IMG_20251228_144323.jpg",
    date: "28 Dec 2025",
    caption: "My favorite company",
    note: "Just you, me, and our endless talks about everything and nothing.",
    rotation: "rotate-2"
  },
  {
    id: 9,
    url: "our-glimpse/IMG_20251228_144406.jpg",
    date: "28 Dec 2025",
    caption: "Little moments, big love",
    note: "Happiness isn't a destination — it's every tiny second spent with you.",
    rotation: "-rotate-1"
  },
  {
    id: 10,
    url: "our-glimpse/IMG_20251228_144416.jpg",
    date: "28 Dec 2025",
    caption: "Time stands still with you",
    note: "Whenever I'm with you, hours feel like seconds and I never want to say goodbye.",
    rotation: "rotate-3"
  },
  {
    id: 11,
    url: "our-glimpse/IMG_20251231_155649.jpg",
    date: "31 Dec 2025",
    caption: "Ending 2025 together",
    note: "Closing the year with the person who made every single moment of it worth living.",
    rotation: "-rotate-2"
  },
  {
    id: 12,
    url: "our-glimpse/IMG_20251231_155734.jpg",
    date: "31 Dec 2025",
    caption: "My best part of the year",
    note: "Thank you for filling 2025 with the sweetest memories of my entire life.",
    rotation: "rotate-1"
  },
  {
    id: 13,
    url: "our-glimpse/IMG_20260104_140551.jpg",
    date: "04 Jan 2026",
    caption: "New year, same endless love",
    note: "Stepping into 2026 knowing my heart belongs completely to you.",
    rotation: "-rotate-3"
  },
  {
    id: 14,
    url: "our-glimpse/IMG_20260104_140650.jpg",
    date: "04 Jan 2026",
    caption: "Sunshine on a winter day",
    note: "You bring warmth and light into my life even on the chilliest January afternoons.",
    rotation: "rotate-2"
  },
  {
    id: 15,
    url: "our-glimpse/IMG_20260118_140829.jpg",
    date: "18 Jan 2026",
    caption: "My safe haven & home",
    note: "Right next to you is the only place in the universe where I ever want to be.",
    rotation: "-rotate-1"
  },
  {
    id: 16,
    url: "our-glimpse/IMG_20260118_143004.jpg",
    date: "18 Jan 2026",
    caption: "Laughter we never forget",
    note: "Our silly jokes, cute banter, and the way your eyes sparkle when you laugh.",
    rotation: "rotate-3"
  },
  {
    id: 17,
    url: "our-glimpse/IMG_20260118_143023.jpg",
    date: "18 Jan 2026",
    caption: "Two hearts, one story",
    note: "Every chapter with you gets sweeter, deeper, and more magical than the last.",
    rotation: "-rotate-2"
  },
  {
    id: 18,
    url: "our-glimpse/IMG_20260119_153301.jpg",
    date: "19 Jan 2026",
    caption: "Always my little princess",
    note: "No matter how much time passes, I will always adore and pamper you like my queen.",
    rotation: "rotate-1"
  },
  {
    id: 19,
    url: "our-glimpse/IMG_20260119_153348.jpg",
    date: "19 Jan 2026",
    caption: "Golden afternoons",
    note: "Looking back at this frame brings back every butterfly I felt right then.",
    rotation: "-rotate-3"
  },
  {
    id: 20,
    url: "our-glimpse/IMG_20260122_152815.jpg",
    date: "22 Jan 2026",
    caption: "Every frame is poetry",
    note: "I could spend a thousand lifetimes just admiring your beauty and kindness.",
    rotation: "rotate-2"
  },
  {
    id: 21,
    url: "our-glimpse/IMG_20260413_153848.jpg",
    date: "13 Apr 2026",
    caption: "Springtime memories with you",
    note: "Months fly by, seasons change, and my love for you only grows stronger.",
    rotation: "-rotate-1"
  },
  {
    id: 22,
    url: "our-glimpse/IMG_20260413_153851.jpg",
    date: "13 Apr 2026",
    caption: "My favorite travel partner",
    note: "Any destination is paradise as long as you are by my side.",
    rotation: "rotate-3"
  },
  {
    id: 23,
    url: "our-glimpse/IMG_20260413_154957.jpg",
    date: "13 Apr 2026",
    caption: "Captured perfection",
    note: "You don't even have to try — your natural charm steals my heart every single time.",
    rotation: "-rotate-2"
  },
  {
    id: 24,
    url: "our-glimpse/IMG_20260413_155015.jpg",
    date: "13 Apr 2026",
    caption: "Aapki smile, meri khushi",
    note: "Seeing you happy and glowing like this is my biggest blessing in life.",
    rotation: "rotate-1"
  },
  {
    id: 25,
    url: "our-glimpse/IMG-20260913-WA0283.jpg",
    date: "13 Sep 2026",
    caption: "Timeless bond",
    note: "Every photograph holds a piece of our story that I will cherish forever.",
    rotation: "-rotate-3"
  },
  {
    id: 26,
    url: "our-glimpse/IMG_20260923_053721_reverse.jpg",
    date: "23 Sep 2026",
    caption: "Written in the stars",
    note: "Of all the paths in this world, I am endlessly grateful ours led to each other.",
    rotation: "rotate-2"
  },
  {
    id: 27,
    url: "our-glimpse/IMG_20260923_053833_reverse.jpg",
    date: "23 Sep 2026",
    caption: "To a lifetime of celebrations",
    note: "Happy Birthday Palak! Here's to endless more years of love, laughter, and polaroids together.",
    rotation: "-rotate-1"
  }
];

export default function PolaroidGallery({ partnerName = "Palak" }) {
  const photos = defaultPhotos;
  const [activeIndex, setActiveIndex] = useState(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % photos.length);
      else if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length]);

  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section id="gallery" className="py-20 px-4 relative z-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Polaroid Memory Wall &bull; {photos.length} Memories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-elegant font-bold text-slate-800 mb-3">
            Glimpses of <span className="font-cursive text-rose-600 text-4xl sm:text-6xl font-normal">Our Love</span>
          </h2>
          <p className="text-sm sm:text-base text-rose-900/70 max-w-lg mx-auto">
            Click any polaroid to view our sweet memory notes and cherished moments with {partnerName}.
          </p>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {photos.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`group bg-white p-4 pb-6 rounded-md shadow-lg shadow-rose-950/10 hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-300 transform ${item.rotation} hover:rotate-0 hover:scale-105 cursor-pointer border border-rose-100 flex flex-col items-center relative`}
            >
              {/* Washi Tape Graphic */}
              <div className="absolute -top-3 w-24 h-6 bg-rose-200/60 backdrop-blur-xs rounded-sm -rotate-3 border border-dashed border-rose-300/80 shadow-xs pointer-events-none" />

              {/* Photo Frame */}
              <div className="w-full aspect-[4/3] rounded bg-rose-50 overflow-hidden mb-3 relative">
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {item.date && (
                  <span className="absolute top-2 left-2 bg-white/85 backdrop-blur-xs text-rose-800 px-2 py-0.5 rounded-full text-[10px] font-semibold shadow-xs">
                    {item.date}
                  </span>
                )}
              </div>

              {/* Caption */}
              <p className="font-handwriting text-xl sm:text-2xl text-rose-950 text-center font-bold tracking-wide mt-1">
                {item.caption}
              </p>
              <span className="text-[11px] text-rose-400 font-medium flex items-center gap-1 mt-1">
                <Heart className="w-3 h-3 fill-current text-rose-400" /> Tap to view note
              </span>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {activePhoto && (
          <div
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-rose-100 p-6 relative animate-scale-up"
            >
              <button
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo"
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-full rounded-2xl overflow-hidden mb-4 bg-rose-50/70 relative flex items-center justify-center">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption}
                  className="w-full max-h-[60vh] object-contain"
                />
                <button
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-rose-700 shadow-md flex items-center justify-center transition-all hover:scale-105"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-rose-700 shadow-md flex items-center justify-center transition-all hover:scale-105"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <h3 className="font-handwriting text-3xl font-bold text-rose-950 mb-2 text-center">
                {activePhoto.caption}
              </h3>
              <p className="text-sm text-slate-700 text-center leading-relaxed font-serif-elegant italic px-4">
                "{activePhoto.note}"
              </p>

              <div className="mt-5 pt-4 border-t border-rose-100 flex justify-between items-center text-xs text-rose-500">
                <span>
                  {activePhoto.date ? `${activePhoto.date} • ` : ''}Memory {activeIndex + 1} of {photos.length}
                </span>
                <Heart className="w-4 h-4 fill-current text-rose-500 animate-pulse" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

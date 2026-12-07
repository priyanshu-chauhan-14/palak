import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Heart,
  Sparkles,
  Calendar,
  MapPin,
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Crown,
  Shield,
  Smile,
  Shuffle,
  Play,
  Pause,
  Grid,
  Layers,
  CheckCircle2,
  Bookmark
} from 'lucide-react';
import confetti from 'canvas-confetti';

const loveLetterCards = [
  {
    step: '01',
    tag: 'Transformation In Love',
    icon: '🌸',
    title: 'Aapne Meri Zindagi Badal Di',
    text: 'Jab se aap meri life mein aayi hain, main pehle jaisa bilkul nahi raha. Aapne mujhe itna pyaar diya, itni achhi tarah sambhala aur har kadam par itna apnapan diya ki shayad main kabhi words mein express hi nahi kar paunga ki aapne meri zindagi kitni khoobsurat bana di hai.',
    accent: 'from-rose-500/15 via-pink-500/10 to-transparent',
    borderColor: 'border-rose-200/90',
    badgeClass: 'bg-rose-100 text-rose-800'
  },
  {
    step: '02',
    tag: 'Pride & Belonging',
    icon: '👑',
    title: 'Garv Hai Ki Meri Patni Aap Hain',
    text: 'Mujhe bahut khushi hoti hai yeh sochkar ki aap meri patni hain. Sach kahun toh mujhe aap par, apne rishte par aur is baat par bahut garv hai ki meri life partner aap hain. Aapne mujhe yeh ehsaas karaya ki kisi ke liye itna khaas hona aur kisi ka itna apna hona kitna khoobsurat hota hai.',
    accent: 'from-amber-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-amber-200/90',
    badgeClass: 'bg-amber-100 text-amber-800'
  },
  {
    step: '03',
    tag: 'Deepening Love',
    icon: '✨',
    title: 'Jitni Baar Dekhoon, Mann Nahi Bharta',
    text: 'Pata hai, jab bhi main aapko dekhta hoon, mera mann karta hai ki bas aapko dekhta hi rahoon. Aapki muskurahat, baatein, pyaar aur chhoti-chhoti aadatein mere liye behad khaas hain. Har din ke saath mera pyaar aapke liye pehle se bhi kahin zyada badhta jaata hai.',
    accent: 'from-pink-500/15 via-purple-500/10 to-transparent',
    borderColor: 'border-pink-200/90',
    badgeClass: 'bg-pink-100 text-pink-800'
  },
  {
    step: '04',
    tag: 'Eternal Support',
    icon: '🛡️',
    title: 'Aapki Udaasi Mein Aapka Sahara',
    text: 'Main chahta hoon ki aapki zindagi mein chahe kitni bhi mushkilein aayein, aapko kabhi yeh mehsoos na ho ki aap akeli hain. Main hamesha aapke saath khada rehna chahta hoon — aapki khushiyon ki wajah aur aapki har chhoti-badi khwahish ko poora karne ka sahara banna chahta hoon.',
    accent: 'from-blue-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-blue-200/90',
    badgeClass: 'bg-blue-100 text-blue-800'
  },
  {
    step: '05',
    tag: 'Lifetime Companion',
    icon: '🤝',
    title: 'Poori Zindagi Ek-Doosre Ka Haath',
    text: 'Main chahta hoon ki main aapko zindagi bhar aise hi pyaar karoon, kabhi aapki smile ki wajah banoon, kabhi hansaoon, kabhi manaoon. Poori zindagi hum ek-doosre ka haath thaame rahein aur jab peeche mudkar dekhein, toh hamare paas saath bitayi hui anginat khoobsurat yaadein hon.',
    accent: 'from-emerald-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-emerald-200/90',
    badgeClass: 'bg-emerald-100 text-emerald-800'
  },
  {
    step: '06',
    tag: 'Eternal Soulmate',
    icon: '♾️',
    title: 'Hazaar Janam Bhi Milen, Chununga Sirf Aapko',
    text: 'Agar mujhe dobara zindagi jeene ka mauka mile, agar mujhe hazaar janam bhi milen, toh main har baar aapko hi dhoondhunga, har baar aapse hi pyaar karunga aur har baar aapko hi apna life partner chununga. Mera har hissa aapne occupy kar rakha hai. Main har janam mein sirf aapka hi hona chahta hoon.',
    accent: 'from-rose-500/20 via-amber-500/15 to-transparent',
    borderColor: 'border-rose-300',
    badgeClass: 'bg-rose-200/90 text-rose-900 font-bold'
  }
];

const jodhpurPhotos = [
  {
    id: 1,
    src: 'jodhpur/photo-1.jpg',
    title: 'Royal Jodhpur Glimpse',
    note: 'Walking through the historic heritage of Jodhpur hand in hand with my queen.',
    section: 'arrival',
    sectionLabel: 'The Arrival'
  },
  {
    id: 2,
    src: 'jodhpur/photo-2.jpg',
    title: 'Aap Meri Pasand Ho',
    note: 'Har janam mein, har baar... meri pasand aur mera junoon sirf aap hain.',
    section: 'arrival',
    sectionLabel: 'The Arrival'
  },
  {
    id: 3,
    src: 'jodhpur/photo-3.jpg',
    title: 'Breathtaking Elegance',
    note: 'Against the royal sandstone walls, your beauty outshined every royal palace.',
    section: 'arrival',
    sectionLabel: 'The Arrival'
  },
  {
    id: 4,
    src: 'jodhpur/photo-4.jpg',
    title: 'My Little Princess',
    note: 'The girl who rules my heart with her innocence and sweetest smile.',
    section: 'arrival',
    sectionLabel: 'The Arrival'
  },
  {
    id: 5,
    src: 'jodhpur/photo-5.jpg',
    title: 'Cherished Every Second',
    note: 'Moments frozen in time that remind me how blessed I am to be your husband.',
    section: 'arrival',
    sectionLabel: 'The Arrival'
  },
  {
    id: 6,
    src: 'jodhpur/photo-6.jpg',
    title: 'Golden Hour In The Fort',
    note: 'Sunlight kissing your face while I silently thanked God for sending you into my life.',
    section: 'courtyard',
    sectionLabel: 'Golden Courtyard'
  },
  {
    id: 7,
    src: 'jodhpur/photo-7.jpg',
    title: 'Your Smile, My Whole World',
    note: 'Whenever you smile like this, every worry in the universe melts away.',
    section: 'courtyard',
    sectionLabel: 'Golden Courtyard'
  },
  {
    id: 8,
    src: 'jodhpur/photo-8.jpg',
    title: 'Adoring You Constantly',
    note: 'No matter where we go, my eyes can never look at anything else when you are near.',
    section: 'courtyard',
    sectionLabel: 'Golden Courtyard'
  },
  {
    id: 9,
    src: 'jodhpur/photo-9.jpg',
    title: 'A Safe Haven In My Arms',
    note: 'I promise to stand by you through every storm, always holding your hand.',
    section: 'courtyard',
    sectionLabel: 'Golden Courtyard'
  },
  {
    id: 10,
    src: 'jodhpur/photo-10.jpg',
    title: 'Soulmate Realized',
    note: 'You didn’t just enter my life; you completed every empty corner of my heart.',
    section: 'courtyard',
    sectionLabel: 'Golden Courtyard'
  },
  {
    id: 11,
    src: 'jodhpur/photo-11.jpg',
    title: 'Our Royal Romance',
    note: 'Laughing, exploring, and creating memories that will warm our old age.',
    section: 'romance',
    sectionLabel: 'Royal Romance'
  },
  {
    id: 12,
    src: 'jodhpur/photo-12.jpg',
    title: 'Garv Hai Aap Par',
    note: 'Having you as my life partner is the greatest badge of honor I could ever wear.',
    section: 'romance',
    sectionLabel: 'Royal Romance'
  },
  {
    id: 13,
    src: 'jodhpur/photo-13.jpg',
    title: 'Purest Heart & Grace',
    note: 'Your gentleness and kindness make me fall in love with you all over again every day.',
    section: 'romance',
    sectionLabel: 'Royal Romance'
  },
  {
    id: 14,
    src: 'jodhpur/photo-14.jpg',
    title: 'Never Let You Feel Alone',
    note: 'Through every high and every low, I will be your unshakeable shelter.',
    section: 'romance',
    sectionLabel: 'Royal Romance'
  },
  {
    id: 15,
    src: 'jodhpur/photo-15.jpg',
    title: 'Sweet Shy Whispers',
    note: 'Those quiet moments in Jodhpur where our silence spoke louder than words.',
    section: 'romance',
    sectionLabel: 'Royal Romance'
  },
  {
    id: 16,
    src: 'jodhpur/photo-16.jpg',
    title: 'Mehrangarh Magic',
    note: 'Looking down at the Blue City, knowing our love is deeper than the ocean.',
    section: 'sunset',
    sectionLabel: 'Sunset & Vows'
  },
  {
    id: 17,
    src: 'jodhpur/photo-17.jpg',
    title: 'My Whole Life In You',
    note: 'I see my past gratitude, my present joy, and my entire future in your eyes.',
    section: 'sunset',
    sectionLabel: 'Sunset & Vows'
  },
  {
    id: 18,
    src: 'jodhpur/photo-18.jpg',
    title: 'The Sunset Glow',
    note: 'Warm skies over Rajasthan, matching the warmth you brought into my cold world.',
    section: 'sunset',
    sectionLabel: 'Sunset & Vows'
  },
  {
    id: 19,
    src: 'jodhpur/photo-19.jpg',
    title: 'Forever Chosen',
    note: 'If given a thousand lifetimes, I will search for you and choose you every single time.',
    section: 'sunset',
    sectionLabel: 'Sunset & Vows'
  },
  {
    id: 20,
    src: 'jodhpur/photo-20.jpg',
    title: 'Forever Yours, Little Baby',
    note: 'Happy Birthday my little princess. I love you to infinity and beyond.',
    section: 'sunset',
    sectionLabel: 'Sunset & Vows'
  }
];

export default function JodhpurChapter({ onBack, partnerName = 'Palak' }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [layoutMode, setLayoutMode] = useState('grid'); // 'grid' | 'masonry'
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(false);
  const [slideshowProgress, setSlideshowProgress] = useState(0);
  const slideshowTimerRef = useRef(null);
  const progressIntervalRef = useRef(null);

  const [likedPhotos, setLikedPhotos] = useState(() => {
    try {
      const saved = localStorage.getItem('palak_jodhpur_likes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('palak_jodhpur_likes', JSON.stringify(likedPhotos));
    } catch {
      // storage quota or private browsing
    }
  }, [likedPhotos]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    confetti({
      particleCount: 65,
      spread: 80,
      origin: { y: 0.25 },
      colors: ['#e11d48', '#f43f5e', '#fb7185', '#fbbf24', '#f59e0b']
    });
  }, []);

  // Filtered photos
  const filteredPhotos = jodhpurPhotos.filter((photo) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'liked') return !!likedPhotos[photo.id];
    return photo.section === activeFilter;
  });

  const likedCount = Object.values(likedPhotos).filter(Boolean).length;

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') {
        setActivePhotoIndex(null);
        setIsSlideshowPlaying(false);
      }
      if (e.key === 'ArrowRight') {
        goToNextPhoto();
      }
      if (e.key === 'ArrowLeft') {
        goToPrevPhoto();
      }
      if (e.key === ' ') {
        e.preventDefault();
        setIsSlideshowPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, isSlideshowPlaying]);

  // Slideshow auto-advance
  useEffect(() => {
    if (!isSlideshowPlaying || activePhotoIndex === null) {
      if (slideshowTimerRef.current) clearInterval(slideshowTimerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      setSlideshowProgress(0);
      return;
    }

    const duration = 4000;
    const interval = 50;
    let elapsed = 0;

    progressIntervalRef.current = setInterval(() => {
      elapsed += interval;
      setSlideshowProgress(Math.min(100, (elapsed / duration) * 100));
    }, interval);

    slideshowTimerRef.current = setTimeout(() => {
      goToNextPhoto();
    }, duration);

    return () => {
      if (slideshowTimerRef.current) clearTimeout(slideshowTimerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isSlideshowPlaying, activePhotoIndex]);

  const goToNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % jodhpurPhotos.length);
    setSlideshowProgress(0);
  };

  const goToPrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + jodhpurPhotos.length) % jodhpurPhotos.length);
    setSlideshowProgress(0);
  };

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedPhotos((prev) => {
      const isNowLiked = !prev[id];
      const next = { ...prev, [id]: isNowLiked };
      if (isNowLiked) {
        confetti({
          particleCount: 25,
          spread: 50,
          origin: { y: 0.7 },
          colors: ['#e11d48', '#fb7185', '#f59e0b']
        });
      }
      return next;
    });
  };

  const surpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * jodhpurPhotos.length);
    setActivePhotoIndex(randomIndex);
    setIsSlideshowPlaying(false);
  };

  const startSlideshow = () => {
    setActivePhotoIndex(0);
    setIsSlideshowPlaying(true);
  };

  const showerPetals = () => {
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#fb7185', '#ec4899', '#fda4af', '#fde047']
    });
  };

  const activePhoto = activePhotoIndex !== null ? jodhpurPhotos[activePhotoIndex] : null;

  return (
    <div className="min-h-screen relative pt-6 pb-24 px-4 sm:px-6 lg:px-8 selection:bg-rose-200 selection:text-rose-900">
      
      {/* Top Floating Navigation Bar */}
      <div className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel hover:bg-white text-rose-700 hover:text-rose-900 font-semibold text-xs sm:text-sm border border-rose-200/80 shadow-md hover:scale-105 active:scale-95 transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Birthday Celebration</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={startSlideshow}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-semibold shadow-md shadow-rose-500/25 hover:scale-105 active:scale-95 transition-all"
            title="Start cinematic royal slideshow"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Play Slideshow</span>
          </button>

          <button
            onClick={surpriseMe}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-100/90 hover:bg-rose-200/90 text-rose-800 text-xs font-semibold border border-rose-300/70 shadow-xs hover:scale-105 active:scale-95 transition-all"
            title="Open a surprise royal memory"
          >
            <Shuffle className="w-3.5 h-3.5 text-rose-600" />
            <span className="hidden sm:inline">Surprise Memory</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero Section */}
        <div className="text-center relative">
          {/* Subtle Ambient Backing Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-gradient-to-tr from-rose-300/25 to-amber-200/25 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/90 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-4 shadow-xs">
            <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-bounce" />
            <span>Chapter 4 &bull; A Royal Love Letter To My Wife</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-elegant font-bold text-slate-800 tracking-tight mb-4">
            Har Janam Mein, Har Baar...
            <br />
            <span className="font-cursive text-5xl sm:text-7xl md:text-8xl text-gradient-rose font-normal block py-2">
              Meri Pasand Sirf Aap &hearts;
            </span>
          </h1>

          <p className="font-handwriting text-2xl sm:text-3xl text-rose-700 font-bold max-w-xl mx-auto">
            "Meri Zindagi Ka Sabse Khoobsurat Hissa, Mera Sabse Pyara Ehsaas."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-rose-800/80 mt-4">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-rose-500" /> September 2026
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-rose-500" /> Jodhpur &bull; The Blue City
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Camera className="w-3.5 h-3.5 text-rose-500" /> 20 Hand-Arranged Memories
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {likedCount} Loved Moments
            </span>
          </div>
        </div>

        {/* 6 Themed Love Letter Story Cards */}
        <div>
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-rose-500 font-bold block mb-1">
              Chapter 4 In Six Eternal Vows
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-elegant font-bold text-slate-800">
              The Six Pillars Of My Heart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {loveLetterCards.map((card, idx) => (
              <div
                key={idx}
                className={`group glass-panel rounded-3xl p-6 sm:p-7 border ${card.borderColor} shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden bg-gradient-to-br ${card.accent}`}
              >
                {/* Step & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${card.badgeClass}`}>
                    Vow {card.step} &bull; {card.tag}
                  </span>
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                    {card.icon}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-lg sm:text-xl font-serif-elegant font-bold text-slate-800 mb-2.5 leading-snug group-hover:text-rose-700 transition-colors">
                  {card.title}
                </h3>

                {/* Card Text */}
                <p className="text-sm text-slate-700 leading-relaxed font-sans">
                  {card.text}
                </p>

                {/* Subtle bottom decorative light */}
                <div className="mt-4 pt-3 border-t border-rose-200/50 flex items-center justify-between text-[11px] text-rose-500 font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
                  <span>To My Dear Wife</span>
                  <Heart className="w-3 h-3 fill-current text-rose-400 group-hover:scale-125 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Centerpiece Royal Love Letter (Parchment with Wax Seal) */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-rose-300/90 shadow-2xl max-w-4xl mx-auto relative overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-rose-50/80">
          
          {/* Subtle Ambient Orbs */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-60 h-60 bg-rose-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />

          {/* Letter Header with Wax Stamp */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-rose-200/80">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/30 ring-4 ring-rose-200/60">
                <Crown className="w-6 h-6 fill-amber-300 text-amber-300" />
              </div>
              <div>
                <span className="font-serif-elegant font-bold text-lg text-rose-950 block">
                  A Royal Letter To My Wife
                </span>
                <span className="text-xs text-rose-600 font-medium">
                  Har Janam Mein, Har Baar &bull; Jodhpur 2026
                </span>
              </div>
            </div>

            <button
              onClick={showerPetals}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-semibold border border-rose-300/80 shadow-xs hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Shower Rose Petals</span>
            </button>
          </div>

          {/* The Entire Heartfelt Letter */}
          <div className="space-y-4 font-serif-elegant text-slate-800 text-sm sm:text-base leading-relaxed px-1 sm:px-4">
            <p className="font-handwriting text-3xl sm:text-4xl text-rose-700 font-bold mb-4">
              To My Dear Wife,
            </p>

            <p>
              Jab se aap meri life mein aayi hain, main pehle jaisa bilkul nahi raha. Aapne mujhe itna pyaar diya, itni achhi tarah sambhala aur har kadam par itna apnapan diya ki shayad main kabhi words mein express hi nahi kar paunga ki aapne meri zindagi kitni khoobsurat bana di hai.
            </p>

            <p>
              Mujhe bahut khushi hoti hai yeh sochkar ki aap meri patni hain. Sach kahun toh mujhe aap par, apne rishte par aur is baat par bahut garv hai ki meri life partner aap hain. Aapne mujhe sirf pyaar nahi diya, balki mujhe yeh ehsaas bhi karaya ki kisi ke liye itna khaas hona aur kisi ka itna apna hona kitna khoobsurat hota hai.
            </p>

            <p>
              Pata hai, jab bhi main aapko dekhta hoon, mera mann karta hai ki bas aapko dekhta hi rahoon. Aisa lagta jaise jitni baar aapko dekh loon, utni baar bhi mann nahi bharta. Aapki muskurahat, aapki baatein, aapka pyaar aur aapki chhoti-chhoti aadatein, sab kuch mere liye behad khaas hai. Sabse achhi baat yeh hai ki har din ke saath mera pyaar aapke liye aur badhta jaata hai. Mujhe nahi pata ki koi insaan kisi se itna pyaar kaise kar sakta hai, lekin main har din aapse pehle se bhi zyada pyaar karne lagta hoon.
            </p>

            <p>
              Main chahta hoon ki aapki zindagi mein chahe kitni bhi mushkilein aayein, aapko kabhi yeh mehsoos na ho ki aap akeli hain. Main hamesha aapke saath khada rehna chahta hoon. Aapki khushiyon ki wajah banna chahta hoon, aapki udaasi mein aapka sahara banna chahta hoon aur aapki har chhoti-badi khwahish ko poora karne ki koshish karna chahta hoon. Main aapko hamesha waise hi pyaar karna chahta hoon, jaise aaj karta hoon, balki usse bhi kahin zyada.
            </p>

            <p>
              Main chahta hoon ki main aapko zindagi bhar aise hi pyaar karoon, kabhi aapki smile ki wajah banoon, kabhi aapko hansaoon, kabhi aapko manaoon aur kabhi bina kisi wajah ke bas yeh bataoon ki aap mere liye kitni khaas hain. Main chahta hoon ki poori zindagi hum ek-doosre ka haath thaame rahein aur jab kabhi peeche mudkar dekhein, toh hamare paas saath bitayi hui anginat khoobsurat yaadein hon.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/90 border border-rose-200/80 my-4 text-rose-950 font-serif-elegant italic">
              "Aur ek baat hamesha yaad rakhiyega... Agar mujhe dobara zindagi jeene ka mauka mile, agar mujhe hazaar janam bhi milen, toh main har baar aapko hi dhoondhunga, har baar aapse hi pyaar karunga aur har baar aapko hi apna life partner chununga. Mujhe sirf apki need hogi, kyunki mera andar sirf meri pyari patni hain mera har hissa apne occupy kar rakha hai. Main sirf is janam nahi, main har janam mein aapka hi hona chahta hoon."
            </div>

            <p className="font-bold text-rose-600 text-lg sm:text-xl pt-2">
              Happy birthday meri Pyari si Little Princess. ❤️
            </p>

            <p>
              Aap meri zindagi ka woh khoobsurat hissa hain, jise main kabhi khona nahi chahta. Main bahut lucky hoon ki meri patni aap hain. Aapse hamesha se bahot pyaar karta hu, kal bhi rahega aur har aane wale janam mein bhi sirf aapse hi rahega.
            </p>

            <div className="pt-6 border-t border-rose-200/70 text-right">
              <span className="text-xs uppercase tracking-widest text-rose-500 font-bold block mb-1">
                Forever Yours,
              </span>
              <span className="font-cursive text-4xl sm:text-5xl text-rose-700 block">
                Little baby &hearts;
              </span>
            </div>
          </div>
        </div>

        {/* REDESIGNED ROYAL JODHPUR IMAGE GALLERY SECTION */}
        <div id="jodhpur-gallery">
          {/* Gallery Header & Controls */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 text-rose-800 text-xs font-semibold mb-2 shadow-xs border border-amber-200/70">
              <Camera className="w-3.5 h-3.5 text-amber-600" />
              <span>Royal Jodhpur Gallery &bull; 20 Hand-Curated Moments</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-elegant font-bold text-slate-800 mb-2">
              Our Royal Memories in the Blue City
            </h2>

            <p className="text-xs sm:text-sm text-rose-900/70 max-w-lg mx-auto mb-6">
              Every photograph is a doorway to our special journey in Jodhpur. Browse through our footsteps or filter your favorite moments!
            </p>

            {/* Filter Tabs & View Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl bg-white/70 backdrop-blur-md border border-rose-200/70 shadow-sm max-w-4xl mx-auto">
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 w-full sm:w-auto">
                {[
                  { id: 'all', label: 'All 20 Moments', count: 20 },
                  { id: 'arrival', label: 'The Arrival', count: 5 },
                  { id: 'courtyard', label: 'Golden Courtyard', count: 5 },
                  { id: 'romance', label: 'Royal Romance', count: 5 },
                  { id: 'sunset', label: 'Sunset & Vows', count: 5 },
                  { id: 'liked', label: `❤️ Favorites (${likedCount})`, count: likedCount }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                      activeFilter === tab.id
                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-500/20'
                        : 'bg-rose-50/80 text-rose-800 hover:bg-rose-100/80'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* View Layout Controls (Grid vs Masonry) */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setLayoutMode('grid')}
                  className={`p-2 rounded-xl text-xs font-semibold transition-all ${
                    layoutMode === 'grid'
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                  }`}
                  title="Editorial Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode('masonry')}
                  className={`p-2 rounded-xl text-xs font-semibold transition-all ${
                    layoutMode === 'masonry'
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                  }`}
                  title="Royal Magazine Masonry View"
                >
                  <Layers className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Empty state when filter has no items */}
          {filteredPhotos.length === 0 && (
            <div className="text-center py-16 bg-white/60 rounded-3xl border border-rose-200/80 max-w-md mx-auto p-6">
              <Heart className="w-12 h-12 text-rose-300 mx-auto mb-3 animate-pulse" />
              <h3 className="font-serif-elegant font-bold text-lg text-slate-800 mb-1">
                No Favorite Moments Yet!
              </h3>
              <p className="text-xs text-slate-600 mb-4">
                Click the heart icon on any photo card to save your favorite moments here.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="px-4 py-2 rounded-full bg-rose-500 text-white text-xs font-semibold shadow-md hover:bg-rose-600"
              >
                View All 20 Moments
              </button>
            </div>
          )}

          {/* GALLERY CARDS DISPLAY */}
          {layoutMode === 'grid' ? (
            /* Luxury Editorial 4-Column Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredPhotos.map((photo) => {
                const isLiked = !!likedPhotos[photo.id];
                const realIndex = jodhpurPhotos.findIndex((p) => p.id === photo.id);
                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setActivePhotoIndex(realIndex);
                      setIsSlideshowPlaying(false);
                    }}
                    className="group relative rounded-3xl p-3 sm:p-3.5 border border-rose-200/90 hover:border-amber-400/90 ring-1 ring-amber-300/30 shadow-md hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between bg-white/95 overflow-hidden"
                  >
                    {/* Top Tag & Like Button */}
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-50/90 px-2.5 py-0.5 rounded-full border border-amber-200/80 shadow-xs flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5 text-amber-600 fill-amber-500" />
                        #{photo.id < 10 ? `0${photo.id}` : photo.id} &bull; {photo.sectionLabel}
                      </span>

                      <button
                        onClick={(e) => toggleLike(e, photo.id)}
                        className={`p-1.5 rounded-full transition-all duration-300 ${
                          isLiked
                            ? 'bg-rose-500 text-white scale-110 shadow-sm'
                            : 'bg-rose-50 text-rose-400 hover:text-rose-600 hover:bg-rose-100'
                        }`}
                        title={isLiked ? 'Loved!' : 'Tap to Love'}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Photo Frame in Sharp Portrait Aspect Ratio */}
                    <div className="relative aspect-[9/14] rounded-2xl overflow-hidden bg-rose-50/60 mb-2.5 shadow-inner">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      />

                      {/* Slide-Up Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-rose-300" />
                          Expand Photo
                        </span>
                        <span className="text-[10px] text-amber-200 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full border border-amber-300/40">
                          Jodhpur 2026
                        </span>
                      </div>
                    </div>

                    {/* Caption & Romantic Description (UNCHANGED TEXT) */}
                    <div className="px-1 pt-0.5">
                      <h4 className="font-serif-elegant font-bold text-sm text-slate-800 truncate mb-1 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 group-hover:bg-rose-600 shrink-0" />
                        <span>{photo.title}</span>
                      </h4>
                      <p className="text-[11.5px] text-slate-600 leading-snug line-clamp-2 italic font-serif-elegant">
                        "{photo.note}"
                      </p>
                    </div>

                    {/* Golden accent line */}
                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 mt-2.5" />
                  </div>
                );
              })}
            </div>
          ) : (
            /* Royal Magazine Masonry Flow */
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
              {filteredPhotos.map((photo) => {
                const isLiked = !!likedPhotos[photo.id];
                const realIndex = jodhpurPhotos.findIndex((p) => p.id === photo.id);
                // Subtle varying aspect ratios for dynamic editorial look
                const aspectVariants = ['aspect-[9/13]', 'aspect-[9/15]', 'aspect-[9/14]', 'aspect-[9/16]'];
                const cardAspect = aspectVariants[(photo.id - 1) % aspectVariants.length];

                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setActivePhotoIndex(realIndex);
                      setIsSlideshowPlaying(false);
                    }}
                    className="break-inside-avoid group relative rounded-3xl p-3.5 border border-rose-200/90 hover:border-amber-400/90 ring-1 ring-amber-300/30 shadow-md hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer bg-white/95 overflow-hidden"
                  >
                    {/* Top Tag & Like Button */}
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-50/90 px-2.5 py-0.5 rounded-full border border-amber-200/80 shadow-xs flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5 text-amber-600 fill-amber-500" />
                        #{photo.id < 10 ? `0${photo.id}` : photo.id} &bull; {photo.sectionLabel}
                      </span>

                      <button
                        onClick={(e) => toggleLike(e, photo.id)}
                        className={`p-1.5 rounded-full transition-all duration-300 ${
                          isLiked
                            ? 'bg-rose-500 text-white scale-110 shadow-sm'
                            : 'bg-rose-50 text-rose-400 hover:text-rose-600 hover:bg-rose-100'
                        }`}
                        title={isLiked ? 'Loved!' : 'Tap to Love'}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Image with dynamic aspect ratio */}
                    <div className={`relative ${cardAspect} rounded-2xl overflow-hidden bg-rose-50/60 mb-2.5 shadow-inner`}>
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-rose-300" />
                          Expand Photo
                        </span>
                        <span className="text-[10px] text-amber-200 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full border border-amber-300/40">
                          View
                        </span>
                      </div>
                    </div>

                    {/* Caption & Romantic Description (UNCHANGED TEXT) */}
                    <div className="px-1 pt-0.5">
                      <h4 className="font-serif-elegant font-bold text-sm text-slate-800 mb-1 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 group-hover:bg-rose-600 shrink-0" />
                        <span>{photo.title}</span>
                      </h4>
                      <p className="text-[11.5px] text-slate-600 leading-relaxed italic font-serif-elegant">
                        "{photo.note}"
                      </p>
                    </div>

                    {/* Golden accent line */}
                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 mt-2.5" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Back Button */}
        <div className="text-center pt-8 border-t border-rose-200/60">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-sm shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Birthday Celebration</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* FULLSCREEN INTERACTIVE LIGHTBOX MODAL WITH THUMBNAILS CAROUSEL */}
      {activePhoto && (
        <div
          onClick={() => {
            setActivePhotoIndex(null);
            setIsSlideshowPlaying(false);
          }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-amber-300/40 relative animate-scale-up flex flex-col max-h-[96vh]"
          >
            {/* Slideshow Progress Bar */}
            {isSlideshowPlaying && (
              <div className="w-full h-1 bg-rose-200/40 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 transition-all duration-75 ease-linear"
                  style={{ width: `${slideshowProgress}%` }}
                />
              </div>
            )}

            {/* Lightbox Header */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-rose-100 flex items-center justify-between bg-gradient-to-r from-rose-50/80 via-white to-amber-50/80">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-800 bg-amber-100/90 px-2.5 py-0.5 rounded-full border border-amber-200">
                  Photo #{activePhoto.id} of {jodhpurPhotos.length}
                </span>
                <span className="hidden sm:inline text-xs text-rose-800/80 font-medium">
                  {activePhoto.sectionLabel} &bull; Jodhpur 2026
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Slideshow Toggle Button */}
                <button
                  onClick={() => setIsSlideshowPlaying((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    isSlideshowPlaying
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                  }`}
                  title={isSlideshowPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
                >
                  {isSlideshowPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span className="hidden sm:inline">Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span className="hidden sm:inline">Play</span>
                    </>
                  )}
                </button>

                {/* Like Button */}
                <button
                  onClick={(e) => toggleLike(e, activePhoto.id)}
                  className={`p-1.5 rounded-full transition-all ${
                    likedPhotos[activePhoto.id]
                      ? 'bg-rose-500 text-white'
                      : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                  }`}
                  title="Like this photo"
                >
                  <Heart className={`w-4 h-4 ${likedPhotos[activePhoto.id] ? 'fill-current' : ''}`} />
                </button>

                {/* Close Button */}
                <button
                  onClick={() => {
                    setActivePhotoIndex(null);
                    setIsSlideshowPlaying(false);
                  }}
                  className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 flex items-center justify-center transition-colors"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Container with Navigation Arrows */}
            <div className="relative bg-slate-950 flex items-center justify-center flex-1 overflow-hidden min-h-[300px] sm:min-h-[460px] max-h-[62vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[60vh] w-auto max-w-full object-contain mx-auto select-none"
              />

              {/* Prev Button */}
              <button
                onClick={goToPrevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={goToNextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Next photo (Right arrow)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Caption */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-white border-t border-rose-100 text-center">
              <h3 className="font-serif-elegant text-base sm:text-lg font-bold text-slate-800 mb-0.5">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-serif-elegant italic max-w-xl mx-auto">
                "{activePhoto.note}"
              </p>
            </div>

            {/* Bottom Horizontal Thumbnails Strip */}
            <div className="px-3 py-2 bg-slate-100/90 border-t border-rose-200/50 overflow-x-auto flex items-center gap-2 scrollbar-thin">
              {jodhpurPhotos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  onClick={() => {
                    setActivePhotoIndex(idx);
                    setIsSlideshowPlaying(false);
                  }}
                  className={`relative w-11 h-14 sm:w-12 sm:h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === activePhotoIndex
                      ? 'border-rose-500 scale-105 shadow-md ring-2 ring-rose-300'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  title={thumb.title}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.title}
                    className="w-full h-full object-cover"
                  />
                  {likedPhotos[thumb.id] && (
                    <div className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-rose-500 flex items-center justify-center">
                      <Heart className="w-1.5 h-1.5 text-white fill-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
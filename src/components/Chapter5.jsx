import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Heart,
  Sparkles,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Crown,
  Shuffle,
  Play,
  Pause,
  Grid,
  Layers,
  Image as ImageIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';

const loveLetterCards = [
  {
    step: '01',
    tag: 'My Complete World',
    icon: '🌸',
    title: 'Aapke Bina Meri Zindagi Incomplete Hai',
    text: 'Main aapse sirf pyaar nahi karta, main aapko apni zindagi ka woh hissa maanta hoon jiske bina meri zindagi incomplete hai. Aap mere liye sirf meri wife nahi hain, aap meri khushi hain, mera peace hain, meri sabse pyaari aadat hain aur woh insaan hain jinke saath main apni poori zindagi bitana chahta hoon.',
    accent: 'from-rose-500/15 via-pink-500/10 to-transparent',
    borderColor: 'border-rose-200/90',
    badgeClass: 'bg-rose-100 text-rose-800'
  },
  {
    step: '02',
    tag: 'The Miracle Day',
    icon: '🎂',
    title: '8 December • Meri Poori Duniya Ka Janm',
    text: '8 December mere liye sirf calendar ki ek date nahi hai. Yeh woh din hai jis din meri duniya ko banane wali meri little princess is duniya mein aayi thi. Sochiye, agar aap nahi aayi hoti, toh shayad main is pyaar aur khushi ko kabhi mehsoos hi nahi kar pata. Aap jab bubu, bachcha, little baby bolte hain to ham ekdam bachche ban jate hain.',
    accent: 'from-amber-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-amber-200/90',
    badgeClass: 'bg-amber-100 text-amber-800'
  },
  {
    step: '03',
    tag: 'Princess & Equal Partner',
    icon: '👑',
    title: 'Meri First Kid & Equal Partner',
    text: 'Aap meri first kid hain aur hamesha rahengi. Mere saamne kabhi apni masoomiyat mat chhupaiye — jab naraz hona ho, naraz ho sakein; jab bachchon ki tarah khush hona ho, khush ho sakein. Par meri princess, jitna main aapko bachchi ki tarah pamper karunga, utna hi apni patni aur equal partner ki tarah respect karunga.',
    accent: 'from-pink-500/15 via-purple-500/10 to-transparent',
    borderColor: 'border-pink-200/90',
    badgeClass: 'bg-pink-100 text-pink-800'
  },
  {
    step: '04',
    tag: 'Freedom & Protection',
    icon: '🛡️',
    title: 'Aapka Pati Hai Ab Ladne Ke Liye',
    text: 'Main nahi chahta ki aapko kabhi apni importance samjhaani pade. Aur haan, ab aapko apne freedom ke liye ladne ki zarurat nahi hai — aapka pati hai ab ladne ke liye. Main aapko ek khoobsurat aur secure future dena chahta hoon. Aap bas sapne dekhiye, unhe poora karne ki journey mein main hamesha saath chalunga.',
    accent: 'from-blue-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-blue-200/90',
    badgeClass: 'bg-blue-100 text-blue-800'
  },
  {
    step: '05',
    tag: 'Lifetime Dreams',
    icon: '🏔️',
    title: 'Growing Old & Kedarnath Ki Yaadein',
    text: 'Mujhe aapke saath subah uthkar blush karna hai, shopping karni hai, favourite food khana hai, memories banani hain... aur Kedarnath bhi toh jaana hai! Aur jab hum bahut budhe ho jaayein, tab bhi har saal aapse kahunga ki aap aaj bhi meri wahi pyari little princess hain jisse main behad pyaar karta hoon.',
    accent: 'from-emerald-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-emerald-200/90',
    badgeClass: 'bg-emerald-100 text-emerald-800'
  },
  {
    step: '06',
    tag: 'Best Friends Forever',
    icon: '🏡',
    title: 'Aapke Saath Ghar Aur Sukoon Ki Feeling',
    text: 'Aapke saath mujhe ghar ki feeling aati hai, woh sukoon milta hai jise main kahin aur dhoondhna hi nahi chahta. Hum sirf husband-wife bankar nahi, balki ek-doosre ke sabse achhe dost bankar rahein. Ek-doosre se har baat share karein, aur kabhi apne beech doori na aane dein.',
    accent: 'from-rose-500/20 via-amber-500/15 to-transparent',
    borderColor: 'border-rose-300',
    badgeClass: 'bg-rose-200/90 text-rose-900 font-bold'
  }
];

const chapter5Photos = [
  { id: 1, src: 'chapter-5/photo-1.jpg', title: 'Meri Little Princess', note: 'You rule my heart with your sweetness, innocence, and charming smile.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 2, src: 'chapter-5/photo-2.jpg', title: '8 December • The Miracle', note: 'The blessed day the universe sent my whole world into this life.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 3, src: 'chapter-5/photo-3.jpg', title: 'Aapka Chhota Bubu', note: 'Jab aap bubu, bachcha, little baby bolti hain toh main ekdam bachcha ban jaata hoon.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 4, src: 'chapter-5/photo-4.jpg', title: 'My Safe Haven & Home', note: 'With you, I feel home. With you, I found my eternal peace and sukoon.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 5, src: 'chapter-5/photo-5.jpg', title: 'Pampered Like A Baby', note: 'Aap meri first kid hain aur hamesha rahengi — never hide your innocence from me.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 6, src: 'chapter-5/photo-6.jpg', title: 'Equal Queen & Respect', note: 'Pampered like my little princess, respected as my equal life partner.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 7, src: 'chapter-5/photo-7.jpg', title: 'Freedom & Protection Shield', note: 'Ab aapko apne freedom ke liye ladne ki zarurat nahi hai, aapka pati hai ab ladne ke liye.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 8, src: 'chapter-5/photo-8.jpg', title: 'Blushing Morning Smiles', note: 'Waking up next to you, looking at you and blushing at how blessed I am.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 9, src: 'chapter-5/photo-9.jpg', title: 'Laughing For No Reason', note: 'Countless silly jokes, playful fights, and warm reconciliations.', section: 'princess', sectionLabel: 'Little Princess' },
  { id: 10, src: 'chapter-5/photo-10.jpg', title: 'Our Sacred Connection', note: 'Two souls tied by destiny, walking through life hand in hand.', section: 'princess', sectionLabel: 'Little Princess' },
  
  { id: 11, src: 'chapter-5/photo-11.jpg', title: 'Our Kedarnath Dream', note: 'Holding hands and walking through the holy peaks of Kedarnath together.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 12, src: 'chapter-5/photo-12.jpg', title: 'Food & Shopping Adventures', note: 'Exploring new places, tasting favourite food, and collecting countless memories.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 13, src: 'chapter-5/photo-13.jpg', title: 'Growing Old With You', note: 'Even when we turn old and grey, you will forever be my little princess.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 14, src: 'chapter-5/photo-14.jpg', title: 'My Proudest Achievement', note: 'Making you happy and earning your trust is the greatest badge of my life.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 15, src: 'chapter-5/photo-15.jpg', title: 'The Best Decision Ever', note: 'I want you to look at me every single day and feel happy about your choice.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 16, src: 'chapter-5/photo-16.jpg', title: 'Beyond Wealth & Success', note: 'No career or achievement matters if I don’t have your hand in mine.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 17, src: 'chapter-5/photo-17.jpg', title: 'Simple Joys Of Life', note: 'In your smile, your sweet text, and your warm hug, I find my whole galaxy.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 18, src: 'chapter-5/photo-18.jpg', title: 'My Greatest Sukoon', note: 'The unshakeable calm and contentment I feel only when I am with you.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 19, src: 'chapter-5/photo-19.jpg', title: 'Best Friends For Life', note: 'Sharing every thought, every secret, and every joy without hesitation.', section: 'miracle', sectionLabel: 'The Miracle' },
  { id: 20, src: 'chapter-5/photo-20.jpg', title: 'Endless Playful Talks', note: 'Chatting for hours about everything and nothing at all.', section: 'miracle', sectionLabel: 'The Miracle' },

  { id: 21, src: 'chapter-5/photo-21.jpg', title: 'Ghar Ki Feeling', note: 'Aapke saath mujhe apnapan aur ghar ka sukoon milta hai.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 22, src: 'chapter-5/photo-22.jpg', title: 'Sweetest Habit', note: 'Aap meri sabse pyaari aadat hain jise main kabhi chhodna nahi chahta.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 23, src: 'chapter-5/photo-23.jpg', title: 'Unbreakable Trust', note: 'Standing together against every obstacle life might throw our way.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 24, src: 'chapter-5/photo-24.jpg', title: 'Purest Masoomiyat', note: 'Your innocent laughter is the medicine to my tired soul.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 25, src: 'chapter-5/photo-25.jpg', title: 'Chhoti-Chhoti Khushiyan', note: 'Finding complete happiness in your presence and sweet gestures.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 26, src: 'chapter-5/photo-26.jpg', title: 'Your Smile, My Beacon', note: 'Lighting up even the darkest days with your bright aura.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 27, src: 'chapter-5/photo-27.jpg', title: 'A Thousand Promises', note: 'Every promise made to you is written in the stars.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 28, src: 'chapter-5/photo-28.jpg', title: 'Adoring You Silently', note: 'Just sitting beside you and thanking God for giving me you.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 29, src: 'chapter-5/photo-29.jpg', title: 'Warm Cuddles & Comfort', note: 'Your arms are the safest place on this entire planet.', section: 'adventures', sectionLabel: 'Adventures' },
  { id: 30, src: 'chapter-5/photo-30.jpg', title: 'Stepping Into Tomorrow', note: 'Excited for every single tomorrow because you will be in it.', section: 'adventures', sectionLabel: 'Adventures' },

  { id: 31, src: 'chapter-5/photo-31.jpg', title: 'Every Birthday More Magical', note: 'I promise to celebrate every upcoming year with even more joy and surprises.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 32, src: 'chapter-5/photo-32.jpg', title: 'Aapka Equal Support', note: 'In every dream and wish of yours, I am your biggest cheerleader.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 33, src: 'chapter-5/photo-33.jpg', title: 'My Queen Forever', note: 'Ruling my heart today, tomorrow, and across every lifetime.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 34, src: 'chapter-5/photo-34.jpg', title: 'Never Feeling Alone', note: 'No matter what happens, you will never have to face anything alone.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 35, src: 'chapter-5/photo-35.jpg', title: 'Unconditional Devotion', note: 'Loving you not for a reason, but with every beat of my heart.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 36, src: 'chapter-5/photo-36.jpg', title: 'Growing Better For You', note: 'Constantly improving myself so I can give you the life you deserve.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 37, src: 'chapter-5/photo-37.jpg', title: 'Sweet Shy Giggles', note: 'Those precious moments where love needs no words at all.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 38, src: 'chapter-5/photo-38.jpg', title: 'Har Janam Mein Sirf Aap', note: 'Even if given a thousand rebirths, I would choose you every single time.', section: 'bubu', sectionLabel: 'Forever Bubu' },
  { id: 39, src: 'chapter-5/photo-39.jpg', title: 'Forever Yours, Chhota Bubu', note: 'Loving you more and more with every single passing day. Happy Birthday Meri Jaan ❤️', section: 'bubu', sectionLabel: 'Forever Bubu' }
];

export default function Chapter5({ onBack, partnerName = 'Palak' }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [layoutMode, setLayoutMode] = useState('grid');
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(false);
  const [slideshowProgress, setSlideshowProgress] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  const slideshowTimerRef = useRef(null);
  const progressIntervalRef = useRef(null);

  const [likedPhotos, setLikedPhotos] = useState(() => {
    try {
      const saved = localStorage.getItem('palak_chapter5_likes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('palak_chapter5_likes', JSON.stringify(likedPhotos));
    } catch {
      // safe fallback
    }
  }, [likedPhotos]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    confetti({
      particleCount: 70,
      spread: 85,
      origin: { y: 0.25 },
      colors: ['#f43f5e', '#ec4899', '#fbbf24', '#f59e0b', '#fb7185']
    });
  }, []);

  const filteredPhotos = chapter5Photos.filter((photo) => {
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
      if (e.key === 'ArrowRight') goToNextPhoto();
      if (e.key === 'ArrowLeft') goToPrevPhoto();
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
    setActivePhotoIndex((prev) => (prev + 1) % chapter5Photos.length);
    setSlideshowProgress(0);
  };

  const goToPrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + chapter5Photos.length) % chapter5Photos.length);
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
    const randomIndex = Math.floor(Math.random() * chapter5Photos.length);
    setActivePhotoIndex(randomIndex);
    setIsSlideshowPlaying(false);
  };

  const startSlideshow = () => {
    setActivePhotoIndex(0);
    setIsSlideshowPlaying(true);
  };

  const showerPetals = () => {
    confetti({
      particleCount: 85,
      spread: 110,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#fb7185', '#ec4899', '#fda4af', '#fde047']
    });
  };

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const activePhoto = activePhotoIndex !== null ? chapter5Photos[activePhotoIndex] : null;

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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-gradient-to-tr from-pink-300/25 via-rose-300/20 to-amber-200/25 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/90 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-4 shadow-xs">
            <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-bounce" />
            <span>Chapter 5 &bull; The Birthday of My Whole World</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-elegant font-bold text-slate-800 tracking-tight mb-4">
            Meri Little Princess,
            <br />
            <span className="font-cursive text-5xl sm:text-7xl md:text-8xl text-gradient-rose font-normal block py-2">
              Meri Zindagi, Mera Sab Kuch &hearts;
            </span>
          </h1>

          <p className="font-handwriting text-2xl sm:text-3xl text-rose-700 font-bold max-w-xl mx-auto">
            "8 December mere liye calendar ki ek date nahi hai — meri duniya ka janm hai."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-rose-800/80 mt-4">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-rose-500" /> 8 December &bull; The Miracle Day
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Crown className="w-3.5 h-3.5 text-rose-500" /> Equal Partner &amp; My Queen
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Camera className="w-3.5 h-3.5 text-rose-500" /> 39 Hand-Captured Memories
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {likedCount} Loved Moments
            </span>
          </div>
        </div>

        {/* 6 Themed Story / Vow Cards */}
        <div>
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-rose-500 font-bold block mb-1">
              Chapter 5 In Six Eternal Promises
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-elegant font-bold text-slate-800">
              The Six Pillars of My Little Princess
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {loveLetterCards.map((card, idx) => (
              <div
                key={idx}
                className={`group glass-panel rounded-3xl p-6 sm:p-7 border ${card.borderColor} shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden bg-gradient-to-br ${card.accent}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${card.badgeClass}`}>
                    Vow {card.step} &bull; {card.tag}
                  </span>
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                    {card.icon}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif-elegant font-bold text-slate-800 mb-2.5 leading-snug group-hover:text-rose-700 transition-colors">
                  {card.title}
                </h3>

                <p className="text-sm text-slate-700 leading-relaxed font-sans">
                  {card.text}
                </p>

                <div className="mt-4 pt-3 border-t border-rose-200/50 flex items-center justify-between text-[11px] text-rose-500 font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
                  <span>To My Little Princess</span>
                  <Heart className="w-3 h-3 fill-current text-rose-400 group-hover:scale-125 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Centerpiece Royal Love Letter (Parchment with Wax Seal) */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-rose-300/90 shadow-2xl max-w-4xl mx-auto relative overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-rose-50/80">
          
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-60 h-60 bg-rose-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />

          {/* Letter Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-rose-200/80">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/30 ring-4 ring-rose-200/60">
                <Crown className="w-6 h-6 fill-amber-300 text-amber-300" />
              </div>
              <div>
                <span className="font-serif-elegant font-bold text-lg text-rose-950 block">
                  A Royal Birthday Letter To My Wife
                </span>
                <span className="text-xs text-rose-600 font-medium">
                  8 December &bull; Chapter 5 &bull; Meri Little Princess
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

          {/* The Entire Heartfelt Letter Verbatim */}
          <div className="space-y-4 font-serif-elegant text-slate-800 text-sm sm:text-base leading-relaxed px-1 sm:px-4">
            <p className="font-handwriting text-3xl sm:text-4xl text-rose-700 font-bold mb-4">
              Meri Little Princess, Meri Zindagi, Mera Sab Kuch ❤️
            </p>

            <p>
              Aapko shayad kabhi poori tarah samajh hi na aaye ki aap mere liye kya hain, kyunki main jitna bhi aapko bata doon, jitne bhi words likh doon, jitna bhi pyaar express kar doon, mujhe hamesha lagega ki abhi bhi bahut kuch kehna baaki hai.
            </p>

            <p>
              Main aapse sirf pyaar nahi karta, main aapko apni zindagi ka woh hissa maanta hoon jiske bina meri zindagi incomplete hai. Aap mere liye sirf meri wife nahi hain, aap meri khushi hain, mera peace hain, meri sabse pyaari aadat hain aur woh insaan hain jinke saath main apni poori zindagi bitana chahta hoon.
            </p>

            <p>
              Aapka birthday mere liye saal ka sabse important day hai. Aur iska reason sirf itna nahi hai ki is din aapka birthday celebrate hota hai, isliye hai kyunki isi din us insaan ka janm hua tha jo aaj meri poori duniya ban chuki hain. Sochiye, agar aaj se itne saal pehle aap is duniya mein nahi aayi hoti, toh shayad main us pyaar, us care aur us khushi ko kabhi mehsoos hi nahi kar pata jo aaj aapke saath mehsoos karta hoon. Aap jab bubu, bachcha, little baby bolte hain to ham ekdam bachche ban jate hain.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/90 border border-rose-200/80 my-4 text-rose-950 font-serif-elegant italic">
              "8 December mere liye sirf calendar ki ek date nahi hai. Yeh woh din hai jis din meri duniya ko banane wali meri little princess is duniya mein aayi thi. Main Bhagwan ko jitna thank you bolu, kam hai ki unhone aapko is duniya mein bheja isliye kabhi iss date ko ordinary mat boliye. Meri pyari patni ka birthday."
            </div>

            <p>
              Aaj hum dono saath hain, ek-doosre se itna pyaar karte hain, ek-doosre ke saath itne khush hain. Humari chhoti-chhoti baatein, ek-doosre ko manana, ek-doosre ka khayal rakhna — yeh sab mere liye duniya ki sabse sundar cheezein hain. Main chahta hoon ki hum aise hi saath rahein aur har aane wale saal mein humari khushiyan aur humara pyaar badhta rahe.
            </p>

            <p>
              Aap meri first kid hain aur hamesha rahengi. Main chahta hoon ki aap mere saamne kabhi apni masoomiyat chhupayein nahi. Aapko jab bachchon ki tarah khush hona ho, toh ho sakein. Jab kisi baat par naraz hoke muh fulana ho, toh naraz ho sakein. Jab kuch maangna ho, toh bina soche maang sakein. Jab kamzor mehsoos ho, toh mere paas aakar apna dil halka kar sakein aur main jor se aapko apne arms me bhar lu.
            </p>

            <p>
              Lekin meri princess, ek baat hamesha yaad rakhiyega — main aapko jitna apni bachchi ki tarah pamper karna chahta hoon, utna hi aapko apni patni aur apni equal partner ki tarah respect karna chahta hoon. Aapki feelings, aapki choices, aapke dreams mere liye utni hi important hain jitna aapka saath rehna.
            </p>

            <p>
              Main nahi chahta ki aapko kabhi apni importance samjhaani pade. Main chahta hoon ki meri har chhoti-badi action se aapko mehsoos ho ki aap mere liye kitni special hain.
            </p>

            <p>
              Mujhe aapke saath subah uthna hai, aapko dekhkar blush karna hai, aapke saath bina kisi wajah ke hansna hai, ghanton baatein karni hain, kabhi bachchon ki tarah ladna hai, phir aapko manana hai. Mujhe aapke saath shopping karni hai, ghoomna hai, naye-naye places explore karne hain, favourite food khana hai aur bahut saari memories banani hain. Aur Kedarnath bhi toh jaana hai!
            </p>

            <p>
              Aur kabhi-kabhi toh bas aapke paas baithkar aapko dekhna hai aur yeh sochna hai ki kitna lucky hoon main ki aap meri wife hain. Mujhe aapke saath har woh birthday celebrate karna hai jo aage aane wala hai. Main chahta hoon ki aapka har birthday pichhle birthday se zyada achha ho. Har saal aapko yeh feel ho ki aap kitni loved hain aur aapki zindagi mein koi hai jo aapse duniya me sabse zyada pyaar karta hai.
            </p>

            <p>
              Main chahta hoon ki jab hum bahut budhe ho jaayein, tab bhi main aapka birthday utne hi excitement se celebrate karoon. Aapke liye surprises plan karoon, gifts laoon, aapko pamper karoon aur har saal aapse kahoon ki aap aaj bhi meri wahi little princess hain jisse main bahot pyaar karta hoon.
            </p>

            <p>
              Main chahta hoon ki aap jab bhi meri taraf dekhein, toh aapko apne decision par khushi mehsoos ho. Aapko lage ki haan, yahi woh insaan hai jiske saath main apni poori zindagi bitana chahti hoon.
            </p>

            <p>
              Main jaanta hoon ki main perfect nahi hoon. Mujhse galtiyan hongi, kabhi main aapki baat samajhne mein der kar sakta hoon, kabhi aapko mujhse shikayat bhi ho sakti hai. Lekin main aapse promise karta hoon ki main in saari cheezon ka dhyan rakhunga.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200/80 my-4 text-amber-950 font-serif-elegant font-semibold">
              "Main apni personality, apni soch, apne career, apni responsibilities aur apni har cheez mein improve karne ki koshish karta rahunga. Main chahta hoon ki main aapko ek khoobsurat aur secure future de sakoon. Aapke sapne poore karne mein aapka partner ban sakoon. Aur haan, ab aapko apne freedom ke liye ladne ki zarurat nahi hai — aapka pati hai ab ladne ke liye."
            </div>

            <p>
              Mere liye aapki khushi se badhkar kuch nahi hai. Main chahta hoon ki aapko zindagi ki har woh khushi mile jiski aap haqdar hain. Main chahta hoon ki aap kabhi apni wishes ko sirf isliye na rokein ki aapko lagta hai ki unhe poora karna mushkil hoga. Aap bas apne sapne dekhiye, unhe poora karne ki journey mein main aapke saath chalna chahta hoon.
            </p>

            <p>
              Mujhe duniya ki har cheez se zyada aapka saath important lagta hai. Career, paisa, success aur achievements — yeh sab meri zindagi ka hissa hain, lekin in sabko paane ki khushi bhi tabhi poori hogi jab aap mere saath hongi. Main jitna bhi successful ho jaaun, meri sabse badi achievement hamesha yahi rahegi ki main aapko khush rakh paaun, aapka bharosa jeet paaun aur ek aisa husband ban paaun jis par aap bina kisi hesitation ke proud feel karein.
            </p>

            <p>
              Aap mujhe complete karti hain. Main yeh nahi kehta ki aapke bina main kuch nahi hoon, balki yeh kehta hoon ki aapke saath main apne aap ka sabse khoobsurat version mehsoos karta hoon. Aapke saath mujhe ghar ki feeling aati hai. Aapke saath mujhe apnapan milta hai. Aapke saath mujhe woh sukoon milta hai jise main kahin aur dhoondhna hi nahi chahta.
            </p>

            <p>
              Main chahta hoon ki hum sirf husband-wife bankar nahi, balki ek-doosre ke sabse achhe dost bankar bhi rahein. Hum ek-doosre se har baat share karein. Ek-doosre ki problems sunein. Ek-doosre ko samjhein. Aur kabhi bhi apne beech itni doori na aane dein ki humein ek-doosre se apni feelings kehne mein hesitation ho.
            </p>

            <p className="font-bold text-rose-600 text-lg sm:text-xl pt-2">
              Happy Birthday, meri jaan. ❤️
            </p>

            <p>
              Aapka birthday isliye itna special hai kyunki aaj hi ke din meri duniya ka sabse khoobsurat insaan is duniya mein aaya tha. Aur aaj main kitna khush hoon ki woh insaan mere saath hai, meri wife hai aur hum dono ek-doosre ke saath itne khush hain. Main chahta hoon ki aapki zindagi ka har aane wala saal pyaar, khushiyon, success, sukoon aur khoobsurat memories se bhara ho.
            </p>

            <p className="font-bold text-rose-700 text-lg">
              I love you, meri little princess.
            </p>

            <div className="pt-6 border-t border-rose-200/70 text-right">
              <span className="text-xs uppercase tracking-widest text-rose-500 font-bold block mb-1">
                Forever yours,
              </span>
              <span className="font-cursive text-3xl sm:text-4xl text-rose-700 block">
                Aapka Chhota Bubu &hearts;
              </span>
              <span className="text-xs text-rose-500 italic block mt-1">
                jo aapse har guzarte din ke saath aur zyada pyaar karta hai.
              </span>
            </div>
          </div>
        </div>

        {/* REDESIGNED ROYAL CHAPTER 5 PHOTO GALLERY (ALL 39 PHOTOS) */}
        <div id="chapter5-gallery">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-pink-100 to-rose-100 text-rose-800 text-xs font-semibold mb-2 shadow-xs border border-pink-200/70">
              <Camera className="w-3.5 h-3.5 text-rose-600" />
              <span>Chapter 5 Album &bull; 39 Hand-Curated Moments</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-elegant font-bold text-slate-800 mb-2">
              Our Sweet Daily Adventures &amp; Memories
            </h2>

            <p className="text-xs sm:text-sm text-rose-900/70 max-w-lg mx-auto mb-6">
              Every picture holds the warmth of our love, silly laughter, and the promise of growing old together.
            </p>

            {/* Filter Tabs & View Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl bg-white/70 backdrop-blur-md border border-rose-200/70 shadow-sm max-w-4xl mx-auto">
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 w-full sm:w-auto">
                {[
                  { id: 'all', label: 'All 39 Moments' },
                  { id: 'princess', label: 'Little Princess' },
                  { id: 'miracle', label: 'The Miracle' },
                  { id: 'adventures', label: 'Daily Adventures' },
                  { id: 'bubu', label: 'Forever Bubu' },
                  { id: 'liked', label: `❤️ Favorites (${likedCount})` }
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

          {/* GALLERY CARDS DISPLAY */}
          {layoutMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredPhotos.map((photo) => {
                const isLiked = !!likedPhotos[photo.id];
                const realIndex = chapter5Photos.findIndex((p) => p.id === photo.id);
                const hasError = !!imageErrors[photo.id];

                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setActivePhotoIndex(realIndex);
                      setIsSlideshowPlaying(false);
                    }}
                    className="group relative rounded-3xl p-3 sm:p-3.5 border border-rose-200/90 hover:border-pink-400/90 ring-1 ring-pink-300/30 shadow-md hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between bg-white/95 overflow-hidden"
                  >
                    {/* Top Tag & Like Button */}
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] font-bold text-rose-800 bg-rose-50/90 px-2.5 py-0.5 rounded-full border border-rose-200/80 shadow-xs flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5 text-rose-600 fill-rose-500" />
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

                    {/* Photo Frame in Landscape Aspect Ratio (16/10) */}
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br from-rose-100/60 to-pink-50 mb-2.5 shadow-inner flex items-center justify-center">
                      {!hasError ? (
                        <img
                          src={photo.src}
                          alt={photo.title}
                          loading="lazy"
                          onError={() => handleImageError(photo.id)}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 flex items-center justify-center text-rose-500 mb-2 shadow-xs">
                            <ImageIcon className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-serif-elegant font-bold text-rose-800 block">
                            Memory #{photo.id}
                          </span>
                        </div>
                      )}

                      {/* Slide-Up Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-rose-300" />
                          Expand Photo
                        </span>
                        <span className="text-[10px] text-pink-200 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full border border-pink-300/40">
                          8 Dec &bull; Chhota Bubu
                        </span>
                      </div>
                    </div>

                    {/* Caption & Romantic Description */}
                    <div className="px-1 pt-0.5">
                      <h4 className="font-serif-elegant font-bold text-sm text-slate-800 truncate mb-1 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 group-hover:bg-rose-600 shrink-0" />
                        <span>{photo.title}</span>
                      </h4>
                      <p className="text-[11.5px] text-slate-600 leading-snug line-clamp-2 italic font-serif-elegant">
                        "{photo.note}"
                      </p>
                    </div>

                    {/* Decorative bottom line */}
                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-pink-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 mt-2.5" />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
              {filteredPhotos.map((photo) => {
                const isLiked = !!likedPhotos[photo.id];
                const realIndex = chapter5Photos.findIndex((p) => p.id === photo.id);
                const hasError = !!imageErrors[photo.id];
                const aspectVariants = ['aspect-[16/10]', 'aspect-[4/3]', 'aspect-[16/11]', 'aspect-[16/9]'];
                const cardAspect = aspectVariants[(photo.id - 1) % aspectVariants.length];

                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setActivePhotoIndex(realIndex);
                      setIsSlideshowPlaying(false);
                    }}
                    className="break-inside-avoid group relative rounded-3xl p-3.5 border border-rose-200/90 hover:border-pink-400/90 ring-1 ring-pink-300/30 shadow-md hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer bg-white/95 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] font-bold text-rose-800 bg-rose-50/90 px-2.5 py-0.5 rounded-full border border-rose-200/80 shadow-xs flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5 text-rose-600 fill-rose-500" />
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

                    <div className={`relative ${cardAspect} rounded-2xl overflow-hidden bg-gradient-to-br from-rose-100/60 to-pink-50 mb-2.5 shadow-inner flex items-center justify-center`}>
                      {!hasError ? (
                        <img
                          src={photo.src}
                          alt={photo.title}
                          loading="lazy"
                          onError={() => handleImageError(photo.id)}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <ImageIcon className="w-6 h-6 mx-auto text-rose-400 mb-1" />
                          <span className="text-xs font-serif-elegant font-bold text-rose-800 block">
                            Memory #{photo.id}
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-rose-300" />
                          Expand Photo
                        </span>
                        <span className="text-[10px] text-pink-200 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full border border-pink-300/40">
                          View
                        </span>
                      </div>
                    </div>

                    <div className="px-1 pt-0.5">
                      <h4 className="font-serif-elegant font-bold text-sm text-slate-800 mb-1 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 group-hover:bg-rose-600 shrink-0" />
                        <span>{photo.title}</span>
                      </h4>
                      <p className="text-[11.5px] text-slate-600 leading-relaxed italic font-serif-elegant">
                        "{photo.note}"
                      </p>
                    </div>

                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-pink-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 mt-2.5" />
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

      {/* FULLSCREEN INTERACTIVE LIGHTBOX MODAL */}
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
            className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-pink-300/40 relative animate-scale-up flex flex-col max-h-[96vh]"
          >
            {isSlideshowPlaying && (
              <div className="w-full h-1 bg-rose-200/40 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 via-rose-500 to-amber-500 transition-all duration-75 ease-linear"
                  style={{ width: `${slideshowProgress}%` }}
                />
              </div>
            )}

            <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-rose-100 flex items-center justify-between bg-gradient-to-r from-rose-50/80 via-white to-pink-50/80">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-800 bg-rose-100/90 px-2.5 py-0.5 rounded-full border border-rose-200">
                  Photo #{activePhoto.id} of {chapter5Photos.length}
                </span>
                <span className="hidden sm:inline text-xs text-rose-800/80 font-medium">
                  {activePhoto.sectionLabel} &bull; 8 December Birthday
                </span>
              </div>

              <div className="flex items-center gap-2">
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

            <div className="relative bg-slate-950 flex items-center justify-center flex-1 overflow-hidden min-h-[300px] sm:min-h-[460px] max-h-[62vh]">
              {!imageErrors[activePhoto.id] ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  onError={() => handleImageError(activePhoto.id)}
                  className="max-h-[60vh] w-auto max-w-full object-contain mx-auto select-none"
                />
              ) : (
                <div className="text-center p-8 text-white">
                  <ImageIcon className="w-16 h-16 mx-auto text-rose-400 mb-3" />
                  <h4 className="text-lg font-serif-elegant font-bold mb-1">
                    {activePhoto.title}
                  </h4>
                  <p className="text-xs text-rose-200/80 max-w-xs mx-auto">
                    Place your photo inside the <code>chapter-5</code> folder to view it here.
                  </p>
                </div>
              )}

              <button
                onClick={goToPrevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={goToNextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Next photo (Right arrow)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-white border-t border-rose-100 text-center">
              <h3 className="font-serif-elegant text-base sm:text-lg font-bold text-slate-800 mb-0.5">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-serif-elegant italic max-w-xl mx-auto">
                "{activePhoto.note}"
              </p>
            </div>

            <div className="px-3 py-2 bg-slate-100/90 border-t border-rose-200/50 overflow-x-auto flex items-center gap-2 scrollbar-thin">
              {chapter5Photos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  onClick={() => {
                    setActivePhotoIndex(idx);
                    setIsSlideshowPlaying(false);
                  }}
                  className={`relative w-16 h-11 sm:w-20 sm:h-13 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === activePhotoIndex
                      ? 'border-rose-500 scale-105 shadow-md ring-2 ring-rose-300'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  title={thumb.title}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.title}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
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
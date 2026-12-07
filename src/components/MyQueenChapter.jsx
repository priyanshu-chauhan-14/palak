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
  Smile,
  Gift,
  PartyPopper,
  Image as ImageIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';

const loveLetterCards = [
  {
    step: '01',
    tag: 'The Blessed Day',
    icon: '✨',
    title: 'Aaj Ka Din Duniya Ka Sabse Achha Din Hai',
    text: 'Aaj ka din mere liye duniya ke sabse achhe dino mein se ek hai, kyunki aaj hi ke din meri sabse pyaari insaan ka janm hua tha. Aap meri poori duniya ban chuki hain aur meri zindagi ko itna khoobsurat bana diya hai.',
    accent: 'from-amber-500/20 via-rose-500/10 to-transparent',
    borderColor: 'border-amber-300/90',
    badgeClass: 'bg-amber-100 text-amber-900 font-bold'
  },
  {
    step: '02',
    tag: 'Endless Joy & Surprises',
    icon: '🎁',
    title: 'Dher Saari Khushiyan, Pyaar & Surprises',
    text: 'Meri jaan, main chahta hoon ki aapka har birthday aapke liye dher saari khushiyan, pyaar, surprises aur khoobsurat yaadein lekar aaye. Har saal aapko yeh mehsoos ho ki aap kitni lucky aur kitni deeply loved hain.',
    accent: 'from-rose-500/15 via-pink-500/10 to-transparent',
    borderColor: 'border-rose-200/90',
    badgeClass: 'bg-rose-100 text-rose-800'
  },
  {
    step: '03',
    tag: 'Year After Year',
    icon: '🎉',
    title: 'Har Saal Aur Bhi Zyada Excitement & Pyaar',
    text: 'Main har saal is din ko aapke saath aur bhi zyada pyaar aur excitement ke saath celebrate karna chahta hoon. Har birthday par aapse pehle se bhi kahin zyada pyaar karna meri sabse pyaari aadat ban chuki hai.',
    accent: 'from-pink-500/15 via-purple-500/10 to-transparent',
    borderColor: 'border-pink-200/90',
    badgeClass: 'bg-pink-100 text-pink-800'
  },
  {
    step: '04',
    tag: 'My Greatest Celebration',
    icon: '🌟',
    title: 'Aapki Smile Hi Mera Sabse Bada Celebration Hai',
    text: 'Aapki smile dekhna aur aapko special feel karwana hi mere liye sabse bada celebration hai. Jab aap dil se muskurati hain, toh meri poori zindagi roshan ho jaati hai.',
    accent: 'from-yellow-500/20 via-amber-500/10 to-transparent',
    borderColor: 'border-amber-200/90',
    badgeClass: 'bg-amber-100 text-amber-800'
  },
  {
    step: '05',
    tag: 'My Whole Universe',
    icon: '👸',
    title: 'Chhoti Bubu, Little Princess & My Queen',
    text: 'Aap meri pyari si chhoti bubu hain, meri little princess hain aur meri sabse khoobsurat duniya hain. ❤️ Aapki masoomiyat aur aapka apnapan mere liye is poore sansar mein sabse khaas hai.',
    accent: 'from-rose-500/15 via-amber-500/15 to-transparent',
    borderColor: 'border-rose-200/90',
    badgeClass: 'bg-rose-100 text-rose-800'
  },
  {
    step: '06',
    tag: 'Eternal Love',
    icon: '👑',
    title: 'Aapki Khushi Hi Meri Sabse Badi Khushi Hai',
    text: 'Happy Birthday, meri pyaari patni! I love you so much, meri pyaari Bubu. Hamesha aise hi smile karte rahiye, kyunki aapki khushi hi meri sabse badi khushi hai. ❤️👑',
    accent: 'from-rose-500/25 via-amber-400/20 to-transparent',
    borderColor: 'border-rose-300',
    badgeClass: 'bg-gradient-to-r from-amber-400 to-rose-400 text-white font-bold'
  }
];

const queenPhotos = [
  { id: 1, src: 'my-queen/photo-1.jpg', title: 'Celebrating My Queen', note: 'The girl who owns my heart completely. Today and for all eternity.', section: 'smile', sectionLabel: 'My Queen & Smile' },
  { id: 2, src: 'my-queen/photo-2.jpg', title: 'Aap Meri Poori Duniya Hain', note: 'Aapke aane se meri zindagi itni khoobsurat aur poori ban gayi hai.', section: 'smile', sectionLabel: 'My Queen & Smile' },
  { id: 3, src: 'my-queen/photo-3.jpg', title: 'Sweet Shy Giggles', note: 'Every time you smile, every worry in my world melts away in a heartbeat.', section: 'smile', sectionLabel: 'My Queen & Smile' },
  { id: 4, src: 'my-queen/photo-4.jpg', title: 'Purest Soul & Grace', note: 'Looking at you is the sweetest privilege of my entire life.', section: 'smile', sectionLabel: 'My Queen & Smile' },
  { id: 5, src: 'my-queen/photo-5.jpg', title: 'My Little Princess', note: 'Forever my little baby girl whom I will cherish, spoil, and protect.', section: 'smile', sectionLabel: 'My Queen & Smile' },
  { id: 6, src: 'my-queen/photo-6.jpg', title: 'Your Warmest Aura', note: 'Your gentle touch and sweet presence turn every simple day into gold.', section: 'smile', sectionLabel: 'My Queen & Smile' },

  { id: 7, src: 'my-queen/photo-7.jpg', title: 'Aapka Chhota Bubu', note: 'Jab aap bubu ya bachcha bolte hain, toh mera dil khushi se jhoom uthta hai.', section: 'bubu', sectionLabel: 'Sweetest Bubu' },
  { id: 8, src: 'my-queen/photo-8.jpg', title: 'Moments Of Pure Bliss', note: 'Nothing in this universe compares to the warmth of being with you.', section: 'bubu', sectionLabel: 'Sweetest Bubu' },
  { id: 9, src: 'my-queen/photo-9.jpg', title: 'Timeless Connection', note: 'Two hearts beating as one, promising forever with every glance.', section: 'bubu', sectionLabel: 'Sweetest Bubu' },
  { id: 10, src: 'my-queen/photo-10.jpg', title: 'Adoring You Infinitely', note: 'I could spend hours just looking at you and thanking God for you.', section: 'bubu', sectionLabel: 'Sweetest Bubu' },
  { id: 11, src: 'my-queen/photo-11.jpg', title: 'My Safe Haven', note: 'In your sweet smile, I found my shelter and my forever home.', section: 'bubu', sectionLabel: 'Sweetest Bubu' },
  { id: 12, src: 'my-queen/photo-12.jpg', title: 'Playful Laughter', note: 'Our silly jokes, cute banter, and the sweetest smiles.', section: 'bubu', sectionLabel: 'Sweetest Bubu' },

  { id: 13, src: 'my-queen/photo-13.jpg', title: 'Elegance Personified', note: 'You walk with such royal grace and radiant beauty, my queen.', section: 'grace', sectionLabel: 'Adoring Your Grace' },
  { id: 14, src: 'my-queen/photo-14.jpg', title: 'Chhoti-Chhoti Khushiyan', note: 'Finding the whole world of happiness in your soft gentle voice.', section: 'grace', sectionLabel: 'Adoring Your Grace' },
  { id: 15, src: 'my-queen/photo-15.jpg', title: 'The Light Of My Life', note: 'You brighten even the gloomiest day with just one sweet text.', section: 'grace', sectionLabel: 'Adoring Your Grace' },
  { id: 16, src: 'my-queen/photo-16.jpg', title: 'My Best Friend & Wife', note: 'No secrets, no filters — just pure unconditional companionship.', section: 'grace', sectionLabel: 'Adoring Your Grace' },
  { id: 17, src: 'my-queen/photo-17.jpg', title: 'Cherished Every Second', note: 'Every passing day makes me love you more deeply and passionately.', section: 'grace', sectionLabel: 'Adoring Your Grace' },
  { id: 18, src: 'my-queen/photo-18.jpg', title: 'A Heart Of Gold', note: 'Your kindness, your care, and your innocence make you one in a billion.', section: 'grace', sectionLabel: 'Adoring Your Grace' },

  { id: 19, src: 'my-queen/photo-19.jpg', title: 'Celebrating You Today & Always', note: 'Aaj ka din duniya ka sabse khaas din hai — meri patni ka birthday!', section: 'celebration', sectionLabel: 'Forever Celebrating' },
  { id: 20, src: 'my-queen/photo-20.jpg', title: 'A Lifetime Of Surprises', note: 'I promise to celebrate your special day with growing excitement every year.', section: 'celebration', sectionLabel: 'Forever Celebrating' },
  { id: 21, src: 'my-queen/photo-21.jpg', title: 'Growing Old Together', note: 'Holding hands and laughing even when we turn old and grey.', section: 'celebration', sectionLabel: 'Forever Celebrating' },
  { id: 22, src: 'my-queen/photo-22.jpg', title: 'Aapki Smile, Meri Khushi', note: 'Hamesha aise hi muskurate rahiye, kyunki aapki khushi hi meri zindagi hai.', section: 'celebration', sectionLabel: 'Forever Celebrating' },
  { id: 23, src: 'my-queen/photo-23.jpg', title: 'Happy Birthday Meri Pyaari Patni', note: 'To the queen of my heart, the sweetest bubu, and my little princess.', section: 'celebration', sectionLabel: 'Forever Celebrating' },
  { id: 24, src: 'my-queen/photo-24.jpg', title: 'Forever Yours, Aapka Chhota Bubu', note: 'I love you to infinity and beyond. Happy Birthday Meri Jaan ❤️👑', section: 'celebration', sectionLabel: 'Forever Celebrating' }
];

export default function MyQueenChapter({ onBack, partnerName = 'Palak' }) {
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
      const saved = localStorage.getItem('palak_myqueen_likes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('palak_myqueen_likes', JSON.stringify(likedPhotos));
    } catch {
      // safe fallback
    }
  }, [likedPhotos]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.25 },
      colors: ['#fbbf24', '#f59e0b', '#f43f5e', '#fb7185', '#ec4899']
    });
  }, []);

  const filteredPhotos = queenPhotos.filter((photo) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'liked') return !!likedPhotos[photo.id];
    return photo.section === activeFilter;
  });

  const likedCount = Object.values(likedPhotos).filter(Boolean).length;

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
    setActivePhotoIndex((prev) => (prev + 1) % queenPhotos.length);
    setSlideshowProgress(0);
  };

  const goToPrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + queenPhotos.length) % queenPhotos.length);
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
          colors: ['#fbbf24', '#f59e0b', '#e11d48', '#fb7185']
        });
      }
      return next;
    });
  };

  const surpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * queenPhotos.length);
    setActivePhotoIndex(randomIndex);
    setIsSlideshowPlaying(false);
  };

  const startSlideshow = () => {
    setActivePhotoIndex(0);
    setIsSlideshowPlaying(true);
  };

  const showerPetals = () => {
    confetti({
      particleCount: 90,
      spread: 120,
      origin: { y: 0.5 },
      colors: ['#fbbf24', '#f59e0b', '#f43f5e', '#fb7185', '#ec4899', '#fda4af']
    });
  };

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const activePhoto = activePhotoIndex !== null ? queenPhotos[activePhotoIndex] : null;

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
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 hover:opacity-90 text-white text-xs font-semibold shadow-md shadow-rose-500/25 hover:scale-105 active:scale-95 transition-all"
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-amber-300/25 via-rose-300/20 to-pink-300/25 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 border border-amber-300/80 text-rose-800 text-xs font-bold mb-4 shadow-xs">
            <Crown className="w-3.5 h-3.5 text-amber-600 fill-amber-500 animate-bounce" />
            <span>Grand Finale &bull; Celebrating You, My Queen</span>
            <PartyPopper className="w-3.5 h-3.5 text-rose-500" />
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-elegant font-bold text-slate-800 tracking-tight mb-4">
            Aaj Ka Din Duniya Ka Sabse Achha Din Hai
            <br />
            <span className="font-cursive text-5xl sm:text-7xl md:text-8xl text-gradient-rose font-normal block py-2">
              Celebrating You, My Queen &hearts;
            </span>
          </h1>

          <p className="font-handwriting text-2xl sm:text-3xl text-rose-700 font-bold max-w-xl mx-auto">
            "Aap meri poori duniya ban chuki hain aur meri zindagi ko itna khoobsurat bana diya hai."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-rose-800/80 mt-4">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <PartyPopper className="w-3.5 h-3.5 text-amber-500" /> Today &bull; Grand Birthday Finale
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> Meri Pyaari Patni
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Camera className="w-3.5 h-3.5 text-rose-500" /> 24 Hand-Curated Moments
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {likedCount} Loved Moments
            </span>
          </div>
        </div>

        {/* 6 Themed Story / Vow Cards */}
        <div>
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-amber-600 font-bold block mb-1">
              The Grand Celebration In Six Pillars
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-elegant font-bold text-slate-800">
              The Six Crowns of My Queen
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
                    Crown {card.step} &bull; {card.tag}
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
                  <span>To My Queen</span>
                  <Crown className="w-3.5 h-3.5 fill-amber-400 text-amber-500 group-hover:scale-125 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Centerpiece Royal Love Letter (Parchment with Golden Wax Seal) */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-amber-300/90 shadow-2xl max-w-4xl mx-auto relative overflow-hidden bg-gradient-to-b from-amber-50/80 via-white to-rose-50/85">
          
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-60 h-60 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-rose-200/40 rounded-full blur-3xl pointer-events-none" />

          {/* Letter Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-amber-200/80">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30 ring-4 ring-amber-200/60">
                <Crown className="w-6 h-6 fill-amber-200 text-amber-200" />
              </div>
              <div>
                <span className="font-serif-elegant font-bold text-lg text-rose-950 block">
                  A Royal Grand Birthday Letter
                </span>
                <span className="text-xs text-rose-600 font-medium">
                  Grand Finale &bull; Celebrating You, My Queen
                </span>
              </div>
            </div>

            <button
              onClick={showerPetals}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 hover:from-amber-200 hover:to-rose-200 text-rose-900 text-xs font-semibold border border-amber-300/80 shadow-xs hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Shower Royal Confetti</span>
            </button>
          </div>

          {/* The Entire Heartfelt Letter Verbatim */}
          <div className="space-y-4 font-serif-elegant text-slate-800 text-sm sm:text-base leading-relaxed px-1 sm:px-4">
            <p className="font-handwriting text-3xl sm:text-4xl text-rose-700 font-bold mb-4">
              Celebrating You, My Queen ❤️👑
            </p>

            <p>
              Aaj ka din mere liye duniya ke sabse achhe dino mein se ek hai, kyunki aaj hi ke din meri sabse pyaari insaan ka janm hua tha. Aap meri poori duniya ban chuki hain aur meri zindagi ko itna khoobsurat bana diya hai.
            </p>

            <p>
              Meri jaan, main chahta hoon ki aapka har birthday aapke liye dher saari khushiyan, pyaar, surprises aur khoobsurat yaadein lekar aaye. Main har saal is din ko aapke saath aur bhi zyada pyaar aur excitement ke saath celebrate karna chahta hoon. Aapki smile dekhna aur aapko special feel karwana hi mere liye sabse bada celebration hai.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200/80 my-4 text-amber-950 font-serif-elegant italic">
              "Aap meri pyari si chhoti bubu hain, meri little princess hain aur meri sabse khoobsurat duniya hain. ❤️"
            </div>

            <p className="font-bold text-rose-600 text-lg sm:text-xl pt-2">
              Happy Birthday, meri pyaari patni!
            </p>

            <p className="font-serif-elegant text-base leading-relaxed">
              I love you so much, meri pyaari Bubu. Hamesha aise hi smile karte rahiye, kyunki aapki khushi hi meri sabse badi khushi hai. ❤️👑
            </p>

            <div className="pt-6 border-t border-rose-200/70 text-right">
              <span className="text-xs uppercase tracking-widest text-amber-600 font-bold block mb-1">
                Forever Yours,
              </span>
              <span className="font-cursive text-3xl sm:text-4xl text-rose-700 block">
                Aapka Chhota Bubu &hearts;
              </span>
              <span className="text-xs text-rose-500 italic block mt-1">
                jo aapse har din aur har janam mein sirf aapse hi pyaar karta hai.
              </span>
            </div>
          </div>
        </div>

        {/* REDESIGNED ROYAL QUEEN GALLERY (24 PHOTOS) */}
        <div id="queen-gallery">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 text-rose-800 text-xs font-semibold mb-2 shadow-xs border border-amber-200/70">
              <Camera className="w-3.5 h-3.5 text-amber-600" />
              <span>Queen Album &bull; 24 Hand-Curated Moments</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-elegant font-bold text-slate-800 mb-2">
              The Radiant Glimpses of My Queen
            </h2>

            <p className="text-xs sm:text-sm text-rose-900/70 max-w-lg mx-auto mb-6">
              Capturing your sweetest smiles, royal grace, and the moments that make you the queen of my heart.
            </p>

            {/* Filter Tabs & View Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl bg-white/70 backdrop-blur-md border border-rose-200/70 shadow-sm max-w-4xl mx-auto">
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 w-full sm:w-auto">
                {[
                  { id: 'all', label: 'All 24 Memories' },
                  { id: 'smile', label: 'Queen & Smile' },
                  { id: 'bubu', label: 'Sweetest Bubu' },
                  { id: 'grace', label: 'Radiant Grace' },
                  { id: 'celebration', label: 'Forever Celebrating' },
                  { id: 'liked', label: `❤️ Favorites (${likedCount})` }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                      activeFilter === tab.id
                        ? 'bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white shadow-md shadow-rose-500/20'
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
                const realIndex = queenPhotos.findIndex((p) => p.id === photo.id);
                const hasError = !!imageErrors[photo.id];

                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setActivePhotoIndex(realIndex);
                      setIsSlideshowPlaying(false);
                    }}
                    className="group relative rounded-3xl p-3 sm:p-3.5 border border-amber-200/90 hover:border-amber-400 ring-1 ring-amber-300/30 shadow-md hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between bg-white/95 overflow-hidden"
                  >
                    {/* Top Tag & Like Button */}
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] font-bold text-amber-900 bg-amber-50/90 px-2.5 py-0.5 rounded-full border border-amber-200/80 shadow-xs flex items-center gap-1">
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
                    <div className="relative aspect-[9/14] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100/50 via-rose-50/60 to-pink-50 mb-2.5 shadow-inner flex items-center justify-center">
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
                          <ImageIcon className="w-6 h-6 mx-auto text-amber-500 mb-1" />
                          <span className="text-xs font-serif-elegant font-bold text-amber-900 block">
                            Memory #{photo.id}
                          </span>
                        </div>
                      )}

                      {/* Slide-Up Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                          Expand Photo
                        </span>
                        <span className="text-[10px] text-amber-200 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full border border-amber-300/40">
                          My Queen &bull; Palak
                        </span>
                      </div>
                    </div>

                    {/* Caption & Romantic Description */}
                    <div className="px-1 pt-0.5">
                      <h4 className="font-serif-elegant font-bold text-sm text-slate-800 truncate mb-1 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-rose-600 shrink-0" />
                        <span>{photo.title}</span>
                      </h4>
                      <p className="text-[11.5px] text-slate-600 leading-snug line-clamp-2 italic font-serif-elegant">
                        "{photo.note}"
                      </p>
                    </div>

                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 mt-2.5" />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
              {filteredPhotos.map((photo) => {
                const isLiked = !!likedPhotos[photo.id];
                const realIndex = queenPhotos.findIndex((p) => p.id === photo.id);
                const hasError = !!imageErrors[photo.id];
                const aspectVariants = ['aspect-[9/13]', 'aspect-[9/15]', 'aspect-[9/14]', 'aspect-[9/16]'];
                const cardAspect = aspectVariants[(photo.id - 1) % aspectVariants.length];

                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setActivePhotoIndex(realIndex);
                      setIsSlideshowPlaying(false);
                    }}
                    className="break-inside-avoid group relative rounded-3xl p-3.5 border border-amber-200/90 hover:border-amber-400 ring-1 ring-amber-300/30 shadow-md hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer bg-white/95 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] font-bold text-amber-900 bg-amber-50/90 px-2.5 py-0.5 rounded-full border border-amber-200/80 shadow-xs flex items-center gap-1">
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

                    <div className={`relative ${cardAspect} rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100/50 via-rose-50/60 to-pink-50 mb-2.5 shadow-inner flex items-center justify-center`}>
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
                          <ImageIcon className="w-6 h-6 mx-auto text-amber-500 mb-1" />
                          <span className="text-xs font-serif-elegant font-bold text-amber-900 block">
                            Memory #{photo.id}
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                          <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                          Expand Photo
                        </span>
                        <span className="text-[10px] text-amber-200 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full border border-amber-300/40">
                          View
                        </span>
                      </div>
                    </div>

                    <div className="px-1 pt-0.5">
                      <h4 className="font-serif-elegant font-bold text-sm text-slate-800 mb-1 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-rose-600 shrink-0" />
                        <span>{photo.title}</span>
                      </h4>
                      <p className="text-[11.5px] text-slate-600 leading-relaxed italic font-serif-elegant">
                        "{photo.note}"
                      </p>
                    </div>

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
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-semibold text-sm shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Birthday Celebration</span>
            <Crown className="w-4 h-4 fill-amber-300 text-amber-200" />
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
            className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-amber-300/40 relative animate-scale-up flex flex-col max-h-[96vh]"
          >
            {isSlideshowPlaying && (
              <div className="w-full h-1 bg-rose-200/40 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 transition-all duration-75 ease-linear"
                  style={{ width: `${slideshowProgress}%` }}
                />
              </div>
            )}

            <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-rose-100 flex items-center justify-between bg-gradient-to-r from-amber-50/80 via-white to-rose-50/80">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-2.5 py-0.5 rounded-full border border-amber-200">
                  Photo #{activePhoto.id} of {queenPhotos.length}
                </span>
                <span className="hidden sm:inline text-xs text-rose-800/80 font-medium">
                  {activePhoto.sectionLabel} &bull; Celebrating My Queen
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
                  <ImageIcon className="w-16 h-16 mx-auto text-amber-400 mb-3" />
                  <h4 className="text-lg font-serif-elegant font-bold mb-1">
                    {activePhoto.title}
                  </h4>
                  <p className="text-xs text-rose-200/80 max-w-xs mx-auto">
                    Photo from the <code>my-queen</code> album.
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
              {queenPhotos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  onClick={() => {
                    setActivePhotoIndex(idx);
                    setIsSlideshowPlaying(false);
                  }}
                  className={`relative w-12 h-15 sm:w-14 sm:h-18 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === activePhotoIndex
                      ? 'border-amber-500 scale-105 shadow-md ring-2 ring-amber-300'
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
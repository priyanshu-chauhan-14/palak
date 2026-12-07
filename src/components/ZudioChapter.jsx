import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Heart,
  Sparkles,
  Calendar,
  MapPin,
  Camera,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  ShieldCheck,
  Home,
  Crown,
  ShoppingBag,
  Eye,
  Smile,
  Shuffle
} from 'lucide-react';
import confetti from 'canvas-confetti';

const storyCards = [
  {
    step: '01',
    tag: 'Soul Certainty',
    icon: '💍',
    title: 'Pehle Din Ki Sure-Wali Mohabbat',
    text: 'Mujhe pehle din se ye surity thi ki aap hi meri patni banengi aur main aapka achha husband banne ke liye kuchh bhi karunga. Dil ne pehli hi nazar me aapko apna jeevansathi aur apni manzil chun liya tha.',
    accent: 'from-rose-500/15 via-pink-500/10 to-transparent',
    borderColor: 'border-rose-200/90',
    badgeClass: 'bg-rose-100 text-rose-800'
  },
  {
    step: '02',
    tag: 'Your Safe Haven',
    icon: '🛡️',
    title: 'Aapka Darr & Meri Samajh',
    text: 'Par aap reluctant thi... aap bas darti thi ki aapko aisa pati mile jo aapki value kare, aapko samjhe, aur aapko apni worth prove na karni pade uske samne. Main aapke is darr ko hamesha ke liye mitana chahta tha.',
    accent: 'from-blue-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-blue-200/90',
    badgeClass: 'bg-blue-100 text-blue-800'
  },
  {
    step: '03',
    tag: 'Lifetime Promise',
    icon: '🕊️',
    title: 'Aisa Pati Jispe Hamesha Garv Ho',
    text: 'Main poori zindagi koshish karunga ki aapka achha pati banu jispe aapko hamesha garv ho. Aapka samman, aapki khushi aur aapka sukoon meri zindagi ka sabse bada maqsad aur meri sabse badi jimmedari hai.',
    accent: 'from-emerald-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-emerald-200/90',
    badgeClass: 'bg-emerald-100 text-emerald-800'
  },
  {
    step: '04',
    tag: 'Complete Family',
    icon: '🏡',
    title: 'Aap Sirf Patni Nahi, Meri Poori Duniya Ho',
    text: 'Aapka meri life me hona bahot badi baat hai. Main jab bhi aapko dekhta hu to mujhe sirf meri patni nahi dikhti — mujhe meri beti ke liye achhi maa, mummy papa ke liye unki dusri beti aur ek bahot pyaari bahu dikhti hai.',
    accent: 'from-amber-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-amber-200/90',
    badgeClass: 'bg-amber-100 text-amber-800'
  },
  {
    step: '05',
    tag: 'Unconditional Love',
    icon: '👑',
    title: 'Mujhe Sab Kuch Aapme Dikhta Hai',
    text: 'Mujhe sab kuch aapme dikhta hai aur main aapse bepanah pyaar karta hu. Aap meri taqdeer ho, mera garv ho aur meri poori zindagi ka sabse khoobsurat aur anmol tohfa ho.',
    accent: 'from-purple-500/15 via-rose-500/10 to-transparent',
    borderColor: 'border-purple-200/90',
    badgeClass: 'bg-purple-100 text-purple-800'
  }
];

const zudioPhotos = [
  { id: 1, src: 'zudio/photo-1.jpg', title: 'Pehle Din Se Sure Tha', note: 'Looking at you, my soul instantly knew: this is my future wife.' },
  { id: 2, src: 'zudio/photo-2.jpg', title: 'Zudio Moments Together', note: 'Walking beside you at Zudio, stealing glances at your radiant smile.' },
  { id: 3, src: 'zudio/photo-3.jpg', title: 'A Safe Place For Your Heart', note: 'You will never have to prove your worth to me — you are my treasure.' },
  { id: 4, src: 'zudio/photo-4.jpg', title: 'Purest Soul I Know', note: 'Every shy smile of yours makes me want to be the best man in the world for you.' },
  { id: 5, src: 'zudio/photo-5.jpg', title: 'The Husband You Deserve', note: 'A promise for a lifetime: you will always be proud to call me yours.' },
  { id: 6, src: 'zudio/photo-6.jpg', title: 'Mummy Papa Ki Beti', note: 'I see a loving daughter for my parents in you, bringing joy to our family.' },
  { id: 7, src: 'zudio/photo-7.jpg', title: 'Beti Ke Liye Achhi Maa', note: 'I see the gentlest, sweetest, and most caring mother for our future daughter.' },
  { id: 8, src: 'zudio/photo-8.jpg', title: 'Beyond Measure Blessing', note: 'Having you in my life is the greatest turning point of my destiny.' },
  { id: 9, src: 'zudio/photo-9.jpg', title: 'Adoring Your Elegance', note: 'The way you carry yourself with grace and purity melts my heart every single time.' },
  { id: 10, src: 'zudio/photo-10.jpg', title: 'No Worries, Only Love', note: 'Your vulnerabilities are safe with me. I value you more than life itself.' },
  { id: 11, src: 'zudio/photo-11.jpg', title: 'My Whole World In You', note: 'Every dream of my future has your face painted on it.' },
  { id: 12, src: 'zudio/photo-12.jpg', title: 'Winter Outing Warmth', note: 'Cold winds outside, but pure golden sunshine in our hearts.' },
  { id: 13, src: 'zudio/photo-13.jpg', title: 'Realizing You Are The One', note: 'Chapter 3: the day my heart completely surrendered to your love.' },
  { id: 14, src: 'zudio/photo-14.jpg', title: 'Your Smile, My Peace', note: 'Seeing you happy is the single greatest reward I could ever ask for.' },
  { id: 15, src: 'zudio/photo-15.jpg', title: 'Sweetest Bahu & Partner', note: 'The perfect partner in every role life has in store for us.' },
  { id: 16, src: 'zudio/photo-16.jpg', title: 'Always Proud Of You', note: 'Standing next to you fills my heart with immeasurable pride and gratitude.' },
  { id: 17, src: 'zudio/photo-17.jpg', title: 'Cherished Every Second', note: 'Every minute spent shopping and laughing with you was pure poetry.' },
  { id: 18, src: 'zudio/photo-18.jpg', title: 'True Worth & Respect', note: 'I will cherish, honor, and protect your dignity until my last breath.' },
  { id: 19, src: 'zudio/photo-19.jpg', title: 'Glimpse Of Our Tomorrow', note: 'Looking into your eyes and seeing decades of laughter and peace.' },
  { id: 20, src: 'zudio/photo-20.jpg', title: 'Main Aapse Bahot Pyaar Karta Hu', note: 'More than words could ever convey, more than life itself.' },
  { id: 21, src: 'zudio/photo-21.jpg', title: 'Queen Of My Soul', note: 'Standing tall and beautiful — my little princess, my forever wife.' },
  { id: 22, src: 'zudio/photo-22.jpg', title: 'Grace In Every Frame', note: 'Your elegance lights up every room and every memory we share.' },
  { id: 23, src: 'zudio/photo-23.jpg', title: 'The Miracle Of Us', note: 'Two hearts beating as one, ready to take on the world together.' },
  { id: 24, src: 'zudio/photo-24.jpg', title: 'Where Promises Turn Eternal', note: 'Forever begins right here, with you holding my hand.' }
];

export default function ZudioChapter({ onBack, partnerName = 'Palak' }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [likedPhotos, setLikedPhotos] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Soft celebration confetti burst on mount
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.25 },
      colors: ['#f43f5e', '#ec4899', '#f59e0b', '#fb7185']
    });
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % zudioPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev - 1 + zudioPhotos.length) % zudioPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex]);

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedPhotos((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (next[id]) {
        confetti({
          particleCount: 20,
          spread: 45,
          origin: { y: 0.7 },
          colors: ['#e11d48', '#fb7185', '#fda4af']
        });
      }
      return next;
    });
  };

  const surpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * zudioPhotos.length);
    setActivePhotoIndex(randomIndex);
  };

  const activePhoto = activePhotoIndex !== null ? zudioPhotos[activePhotoIndex] : null;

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

        <button
          onClick={surpriseMe}
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100/80 hover:bg-rose-200/80 text-rose-800 text-xs font-semibold border border-rose-300/70 shadow-sm hover:scale-105 active:scale-95 transition-all"
          title="Open a random treasured moment"
        >
          <Shuffle className="w-3.5 h-3.5 text-rose-600" />
          <span>Surprise Memory</span>
        </button>
      </div>

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero Section */}
        <div className="text-center relative">
          {/* Subtle Ambient Backing Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/90 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Chapter 3 &bull; Realizing You Are "The One"</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-elegant font-bold text-slate-800 tracking-tight mb-4">
            Pehle Din Se Sure Tha,
            <br />
            <span className="font-cursive text-5xl sm:text-7xl md:text-8xl text-gradient-rose font-normal block py-1.5">
              Aap Sirf Meri Patni Nahi, Meri Duniya Ho
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-rose-800/80 mt-3">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-rose-500" /> 27 December 2025
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <ShoppingBag className="w-3.5 h-3.5 text-rose-500" /> Zudio Date &amp; Bonding
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-rose-200/70 shadow-xs hover:border-rose-300 transition-colors">
              <Camera className="w-3.5 h-3.5 text-rose-500" /> 24 Captured Memories
            </span>
          </div>
        </div>

        {/* Story Section: Dynamic & Elegant Cards */}
        <div>
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-rose-500 font-bold block mb-1">
              Words From The Depth Of My Heart
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-elegant font-bold text-slate-800">
              A Sacred Promise &amp; Soul Realization
            </h2>
          </div>

          {/* 5 Dynamic Story Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {storyCards.map((card, idx) => (
              <div
                key={idx}
                className={`group glass-panel rounded-3xl p-6 sm:p-7 border ${card.borderColor} shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden bg-gradient-to-br ${card.accent}`}
              >
                {/* Step & Tag Pill */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${card.badgeClass}`}>
                    Step {card.step} &bull; {card.tag}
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
                  <span>Forever &amp; Always</span>
                  <Heart className="w-3 h-3 fill-current text-rose-400 group-hover:scale-125 transition-transform" />
                </div>
              </div>
            ))}

            {/* Special Feature Highlight Card */}
            <div className="md:col-span-2 lg:col-span-1 glass-panel rounded-3xl p-6 sm:p-7 border border-rose-300/90 shadow-xl bg-gradient-to-br from-rose-500/15 via-pink-500/10 to-amber-100/60 flex flex-col justify-between hover:-translate-y-2 transition-all duration-300">
              <div>
                <div className="flex items-center gap-1.5 text-rose-600 text-xs font-bold uppercase tracking-wider mb-3">
                  <Crown className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>The Ultimate Vow</span>
                </div>
                <h3 className="text-lg sm:text-xl font-serif-elegant font-bold text-rose-950 mb-2">
                  "Jispe Aapko Hamesha Garv Ho"
                </h3>
                <p className="text-xs sm:text-sm text-rose-900/85 italic leading-relaxed font-serif-elegant">
                  "Aapko apni worth kisi ke samne kabhi prove nahi karni padegi. Meri nazron me aap anmol ho, aur meri poori zindagi aapko khush rakhne ke naam hai."
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-rose-200/80 flex items-center justify-between text-xs text-rose-700 font-bold">
                <span>Zudio &bull; 27 Dec 2025</span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
                  Dil Se Hamesha
                </span>
              </div>
            </div>
          </div>

          {/* Centerpiece Parchment Card with Full Hindi Story */}
          <div className="mt-10 glass-panel rounded-3xl p-6 sm:p-10 border border-rose-200/90 shadow-2xl max-w-4xl mx-auto text-center relative overflow-hidden bg-gradient-to-b from-white/95 to-rose-50/70">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-56 h-56 bg-rose-200/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-56 h-56 bg-pink-200/40 rounded-full blur-3xl pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-100/90 text-rose-700 text-xs font-semibold mb-5 shadow-xs">
              <BookOpen className="w-3.5 h-3.5" />
              <span>In Your Own Authentic Words</span>
            </div>

            <p className="font-serif-elegant italic text-base sm:text-xl text-rose-950 leading-relaxed max-w-3xl mx-auto px-2">
              "Mujhe pehle din se ye surity thi ki aap hi meri patni banengi aur main apka achha husband banne ke liye kuchh v karunga....... Par aap reluctant thi aap bass darti thi ki apko aisa pati mile jo apki value kare, apko samjhe, apko apni worth prove na karni pare uske samne. Main puri zindagi koshish karunga ki apka achha pati banu jispe apko hamesha garv ho........ Aapka meri life me hona bahot bari baat hai main jab v apko dekhta hu to mujhe sirf meri patni nahi dikhti. Mujhe meri beti ke liye achhi maaa, mammi papa ke liye unki dusri beti aur ek bahot pyari bahu, mujhe sab aapme dikhta hai aur main apse bahot pyarr karta hai."
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-rose-600 font-handwriting text-2xl sm:text-3xl font-bold">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-bounce" />
              <span>Meri Hone Wali Patni, Mera Garv &hearts;</span>
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-bounce" />
            </div>
          </div>
        </div>

        {/* 24 Dynamic & Stylish Image Cards Section */}
        <div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-2 shadow-xs">
              <Camera className="w-3.5 h-3.5 text-rose-500" />
              <span>Photo Album &bull; 24 Treasured Moments</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-elegant font-bold text-slate-800 mb-2">
              24 Glimpses From Our Zudio Day
            </h2>

            <p className="text-xs sm:text-sm text-rose-900/70 max-w-md mx-auto">
              Tap any photo card to expand into fullscreen view, read the sweet note, or tap the heart to like it!
            </p>
          </div>

          {/* 24 Dynamic Image Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
            {zudioPhotos.map((photo, index) => {
              const isLiked = !!likedPhotos[photo.id];
              return (
                <div
                  key={photo.id}
                  onClick={() => setActivePhotoIndex(index)}
                  className="group relative glass-panel rounded-3xl p-3 sm:p-3.5 border border-rose-200/90 shadow-md hover:shadow-2xl hover:border-rose-400 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between bg-white/85 overflow-hidden"
                >
                  {/* Chic Decorative Top Tag */}
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50/90 px-2.5 py-0.5 rounded-full border border-rose-200/70 shadow-xs">
                      #{photo.id < 10 ? `0${photo.id}` : photo.id} &bull; Zudio
                    </span>

                    {/* Interactive Like Button */}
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

                  {/* Photo Frame with Dynamic Hover Zoom */}
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-rose-50/60 mb-2.5 shadow-inner">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />

                    {/* Slide-Up Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                      <span className="text-[11px] text-white font-medium flex items-center gap-1.5 drop-shadow-md">
                        <Maximize2 className="w-3.5 h-3.5 text-rose-300" />
                        Expand Photo
                      </span>
                      <span className="text-[10px] text-white/90 bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded-full">
                        View
                      </span>
                    </div>
                  </div>

                  {/* Caption & Romantic Description */}
                  <div className="px-1 pt-0.5">
                    <h4 className="font-serif-elegant font-bold text-sm text-slate-800 truncate mb-0.5 group-hover:text-rose-600 transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 leading-snug line-clamp-2 italic font-sans">
                      "{photo.note}"
                    </p>
                  </div>

                  {/* Animated micro bottom bar on hover */}
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 mt-2" />
                </div>
              );
            })}
          </div>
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

      {/* Fullscreen Interactive Lightbox Modal */}
      {activePhoto && (
        <div
          onClick={() => setActivePhotoIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-rose-200 relative animate-scale-up flex flex-col max-h-[92vh]"
          >
            {/* Lightbox Header */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-rose-100 flex items-center justify-between bg-rose-50/60">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-600 bg-rose-100/90 px-2.5 py-0.5 rounded-full">
                  Photo #{activePhoto.id} of {zudioPhotos.length}
                </span>
                <span className="hidden sm:inline text-xs text-rose-800/80 font-medium">
                  Chapter 3 &bull; Zudio Date &amp; Soul Realization
                </span>
              </div>

              <div className="flex items-center gap-2">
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
                  onClick={() => setActivePhotoIndex(null)}
                  className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 flex items-center justify-center transition-colors"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Container with Navigation Arrows */}
            <div className="relative bg-slate-950 flex items-center justify-center flex-1 overflow-hidden min-h-[300px] sm:min-h-[480px]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[65vh] w-auto max-w-full object-contain mx-auto select-none"
              />

              {/* Prev Button */}
              <button
                onClick={() =>
                  setActivePhotoIndex((prev) => (prev - 1 + zudioPhotos.length) % zudioPhotos.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={() => setActivePhotoIndex((prev) => (prev + 1) % zudioPhotos.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Next photo (Right arrow)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Caption Footer */}
            <div className="p-4 sm:p-5 bg-white border-t border-rose-100 text-center">
              <h3 className="font-serif-elegant text-lg sm:text-xl font-bold text-slate-800 mb-1">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-serif-elegant italic max-w-xl mx-auto">
                "{activePhoto.note}"
              </p>
              <div className="mt-2 text-[10px] text-rose-400 font-medium">
                Tip: Use Left/Right arrow keys to browse &bull; Esc to close &bull; Click heart to save love
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

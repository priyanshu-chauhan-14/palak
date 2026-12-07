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
  Coffee,
  Utensils
} from 'lucide-react';
import confetti from 'canvas-confetti';

const storyBoxes = [
  {
    step: '01',
    tag: 'Unstoppable Love',
    icon: '❄️',
    title: 'The Cold Day Could Never Stop Me',
    text: 'The day was very cold, par wo thandi mujhe rok nahi payi meri hone wali patni tak pahochne me. Dil me aapse milne ki aisi aag aur khushi thi ki mausam ka koi asar hi nahi tha.',
    color: 'from-blue-500/15 via-rose-500/10 to-transparent',
    border: 'border-blue-200/80',
    badgeBg: 'bg-blue-100 text-blue-800'
  },
  {
    step: '02',
    tag: 'Our Cozy Spot',
    icon: '☕',
    title: 'MBA Chai Wala & Quality Time',
    text: 'Ham dono MBA Chai Wala me mile. Waha baith kar dher saari baatein ki, khoob time spend kiya. Main bas aapko dekh dekh kar khush tha aur blush kar raha tha.',
    color: 'from-amber-500/15 via-rose-500/10 to-transparent',
    border: 'border-amber-200/80',
    badgeBg: 'bg-amber-100 text-amber-800'
  },
  {
    step: '03',
    tag: 'The Proposal',
    icon: '💍',
    title: 'Maine Propose Kiya & Apko Butterflies',
    text: 'Maine aapko propose kiya aur aapke chehre pe wo pyaari si sharm aur pet me butterflies aa rahi thi... Ham dono itne zyada khush the ki wo lamha hamesha ke liye dil me bas gaya.',
    color: 'from-rose-500/15 via-pink-500/10 to-transparent',
    border: 'border-rose-200/80',
    badgeBg: 'bg-rose-100 text-rose-800'
  },
  {
    step: '04',
    tag: 'Maggie & Coffee',
    icon: '🍜',
    title: 'Sath Me Maggie Khayi & Coffee Pii',
    text: 'Hamne sath me garam garam maggie khayi aur sath me coffee pii. Us thandi hawa me aapke sath coffee ka har sip aur maggie ka har bite jannat jaisa lag raha tha.',
    color: 'from-orange-500/15 via-rose-500/10 to-transparent',
    border: 'border-orange-200/80',
    badgeBg: 'bg-orange-100 text-orange-800'
  },
  {
    step: '05',
    tag: 'Pure Adoration',
    icon: '👸',
    title: 'Main Bass Apko Adore Kar Rha Tha',
    text: 'Main bas bina palke jhukaye aapko adore kar raha tha. Aap us din itni bahot zyada sundar lag rahi thi ki meri nazar aapse ek pal ke liye bhi nahi hat rahi thi!',
    color: 'from-pink-500/15 via-purple-500/10 to-transparent',
    border: 'border-pink-200/80',
    badgeBg: 'bg-pink-100 text-pink-800'
  }
];

const firstDatePhotos = [
  { id: 1, src: 'first-date/photo-1.jpg', title: 'Freezing Cold, Warming Heart', note: 'The weather was cold, but reaching my hone wali patni was my only mission.' },
  { id: 2, src: 'first-date/photo-2.jpg', title: 'At MBA Chai Wala', note: 'Our cozy little table where hours melted away like seconds.' },
  { id: 3, src: 'first-date/photo-3.jpg', title: 'Endless Conversations', note: 'Sitting across from you, talking about everything and smiling shyly.' },
  { id: 4, src: 'first-date/photo-4.jpg', title: 'That Blushing Glow', note: 'I couldn’t stop blushing every time your beautiful eyes met mine.' },
  { id: 5, src: 'first-date/photo-5.jpg', title: 'The Proposal Moment', note: 'When I gathered all my courage and proposed to my forever person.' },
  { id: 6, src: 'first-date/photo-6.jpg', title: 'Butterflies In Your Tummy', note: 'The sweetest smile and butterflies when you heard my heartfelt proposal.' },
  { id: 7, src: 'first-date/photo-7.jpg', title: 'Purest Happiness', note: 'We were both over the moon, living in our own magical little world.' },
  { id: 8, src: 'first-date/photo-8.jpg', title: 'Warm Maggie Together', note: 'Sharing hot noodles on a cold winter afternoon with you.' },
  { id: 9, src: 'first-date/photo-9.jpg', title: 'Coffee & Cuddly Vibes', note: 'Sipping coffee together, wishing this beautiful day would never end.' },
  { id: 10, src: 'first-date/photo-10.jpg', title: 'Breathtakingly Beautiful', note: 'You looked stunningly gorgeous, I was totally mesmerized by your grace.' },
  { id: 11, src: 'first-date/photo-11.jpg', title: 'Adoring You Constantly', note: 'Couldn’t take my eyes off you for even a single second.' },
  { id: 12, src: 'first-date/photo-12.jpg', title: 'A Dream Come True', note: 'Sitting with the love of my life, feeling like the luckiest man alive.' },
  { id: 13, src: 'first-date/photo-13.jpg', title: 'Shy Sweet Smiles', note: 'Your radiant laughter and shy giggles made my entire heart sing.' },
  { id: 14, src: 'first-date/photo-14.jpg', title: 'Special Bond Growing', note: 'Every minute together felt so natural, so peaceful, so right.' },
  { id: 15, src: 'first-date/photo-15.jpg', title: 'Winter Magic', note: 'Cold winds outside, but pure warmth and love inside our hearts.' },
  { id: 16, src: 'first-date/photo-16.jpg', title: 'My Hone Wali Patni', note: 'Looking at you and knowing with certainty: she is the one.' },
  { id: 17, src: 'first-date/photo-17.jpg', title: 'Cherished Memories', note: 'A date that will stay forever engraved in our souls.' },
  { id: 18, src: 'first-date/photo-18.jpg', title: 'Love In The Air', note: 'The whole cafe felt like our private romantic sanctuary.' },
  { id: 19, src: 'first-date/photo-19.jpg', title: 'Unmatched Joy', note: 'Two souls deeply in love, smiling together through the winter chill.' },
  { id: 20, src: 'first-date/photo-20.jpg', title: 'Forever In My Heart', note: 'Chapter 2 of our story — where promises turned into forever.' }
];

export default function FirstDateChapter({ onBack, partnerName = 'Palak' }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Light celebration burst on opening Chapter 2
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.3 },
      colors: ['#38bdf8', '#fb7185', '#fda4af', '#f43f5e']
    });
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % firstDatePhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev - 1 + firstDatePhotos.length) % firstDatePhotos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex]);

  const activePhoto = activePhotoIndex !== null ? firstDatePhotos[activePhotoIndex] : null;

  return (
    <div className="min-h-screen relative pt-6 pb-24 px-4 sm:px-6 lg:px-8 selection:bg-rose-200 selection:text-rose-900">
      
      {/* Top Floating Navigation */}
      <div className="max-w-6xl mx-auto mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel hover:bg-white text-rose-700 hover:text-rose-900 font-semibold text-xs sm:text-sm border border-rose-200/80 shadow-md hover:scale-105 active:scale-95 transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Birthday Celebration</span>
        </button>
      </div>

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero Header */}
        <div className="text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-200/70 text-rose-700 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 2 &bull; Our First Real Date &amp; The Proposal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-elegant font-bold text-slate-800 tracking-tight mb-4">
            Butterflies, Coffee &amp; Maggie,
            <br />
            <span className="font-cursive text-5xl sm:text-7xl md:text-8xl text-gradient-rose font-normal block py-1">
              When I Proposed To My Hone Wali Patni
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-rose-800/80 mt-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-rose-200/60 shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-rose-500" /> 28 December 2025
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-rose-200/60 shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-rose-500" /> MBA Chai Wala
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-rose-200/60 shadow-xs">
              <Camera className="w-3.5 h-3.5 text-rose-500" /> 20 Captured Memories
            </span>
          </div>
        </div>

        {/* Story Boxes Section */}
        <div>
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-rose-500 font-bold block mb-1">
              Our Journey In Words
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-elegant font-bold text-slate-800">
              The Story Of Our First Date
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {storyBoxes.map((box, idx) => (
              <div
                key={idx}
                className={`glass-panel rounded-3xl p-6 border ${box.border} shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 relative overflow-hidden bg-gradient-to-br ${box.color}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${box.badgeBg}`}>
                    Step {box.step} &bull; {box.tag}
                  </span>
                  <span className="text-2xl">{box.icon}</span>
                </div>

                <h3 className="text-lg font-serif-elegant font-bold text-slate-800 mb-2.5 leading-snug">
                  {box.title}
                </h3>

                <p className="text-sm text-slate-700 leading-relaxed font-sans">
                  {box.text}
                </p>
              </div>
            ))}

            {/* Special Highlight Card */}
            <div className="md:col-span-2 lg:col-span-1 glass-panel rounded-3xl p-6 border border-rose-300/80 shadow-lg bg-gradient-to-br from-rose-500/10 via-pink-500/10 to-rose-100/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-rose-600 text-xs font-bold uppercase tracking-wider mb-3">
                  <Heart className="w-4 h-4 fill-current" />
                  <span>The Butterflies Moment</span>
                </div>
                <h3 className="text-lg font-serif-elegant font-bold text-rose-950 mb-2">
                  "Maine Propose Kiya Aur Apko Butterflies"
                </h3>
                <p className="text-xs sm:text-sm text-rose-900/80 italic leading-relaxed font-serif-elegant">
                  "Main bass apko adore kar rha tha, aap bahot sundar lag rahi thi... Us thandi me hamari dilon ki garmi ne sab kuch hamesha ke liye roshan kar diya."
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-rose-200/60 flex items-center justify-between text-xs text-rose-600 font-semibold">
                <span>MBA Chai Wala &bull; Maggie &amp; Coffee</span>
                <span>✨ Forever Yours</span>
              </div>
            </div>
          </div>

          {/* Full Original Hindi/Hinglish Story Parchment */}
          <div className="mt-8 glass-panel rounded-3xl p-6 sm:p-8 border border-rose-200/90 shadow-xl max-w-4xl mx-auto text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 bg-rose-200/40 rounded-full blur-2xl pointer-events-none" />
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>In Your Own Heartfelt Words</span>
            </div>
            <p className="font-serif-elegant italic text-base sm:text-xl text-rose-950 leading-relaxed max-w-3xl mx-auto px-2">
              "The day was very cold par wo mujhe rok nahi paya meri hone wali patni tak pahochne me. Main bahot khush tha ham dono MBA Chai Wala me mile waha baithe time spend kiye baat ki ham dono ne main khush tha blush kar raha tha maine propose kiya aur apko butterflies aa rhi thi. Ham dono khush the bahot. Hamne sath me maggie khayi hamne sath me coffee pii. Main bass apko adore kar rha tha aap bahot sundar lag rahi thi."
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-rose-600 font-handwriting text-2xl sm:text-3xl font-bold">
              <span>Hamari Pehli Date Aur Wo Butterflies &hearts;</span>
            </div>
          </div>
        </div>

        {/* 20 Photos Album Section */}
        <div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>First Date Photo Gallery &bull; 20 Special Moments</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-elegant font-bold text-slate-800 mb-2">
              20 Glimpses Of Our First Date
            </h2>
            <p className="text-xs sm:text-sm text-rose-900/70 max-w-md mx-auto">
              Tap any photo box to view full size, read the sweet memory note, and relive our date!
            </p>
          </div>

          {/* 20 Responsive Photo Boxes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {firstDatePhotos.map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => setActivePhotoIndex(index)}
                className="group glass-panel rounded-2xl p-3 sm:p-3.5 border border-rose-200/80 shadow-md hover:shadow-2xl hover:border-rose-400/80 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between relative bg-white/80"
              >
                {/* Photo Badge */}
                <div className="flex items-center justify-between mb-2 px-1">
                  <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200/60">
                    Photo #{photo.id < 10 ? `0${photo.id}` : photo.id}
                  </span>
                  <Maximize2 className="w-3.5 h-3.5 text-rose-400 group-hover:text-rose-600 group-hover:scale-110 transition-transform" />
                </div>

                {/* Photo Image Frame */}
                <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-rose-50 mb-2.5">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                    <span className="text-[11px] text-white font-medium flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                      Click to expand
                    </span>
                  </div>
                </div>

                {/* Caption & Romantic Note */}
                <div className="px-1">
                  <h4 className="font-serif-elegant font-bold text-sm text-slate-800 truncate mb-0.5 group-hover:text-rose-600 transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-snug line-clamp-2 italic font-sans">
                    "{photo.note}"
                  </p>
                </div>
              </div>
            ))}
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

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div
          onClick={() => setActivePhotoIndex(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-rose-200 relative animate-scale-up flex flex-col max-h-[92vh]"
          >
            {/* Lightbox Header */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-rose-100 flex items-center justify-between bg-rose-50/50">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-600 bg-rose-100/90 px-2.5 py-0.5 rounded-full">
                  Photo #{activePhoto.id} of {firstDatePhotos.length}
                </span>
                <span className="hidden sm:inline text-xs text-rose-800/80 font-medium">
                  Chapter 2 &bull; First Date &amp; Proposal
                </span>
              </div>

              <button
                onClick={() => setActivePhotoIndex(null)}
                className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 flex items-center justify-center transition-colors"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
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
                  setActivePhotoIndex((prev) => (prev - 1 + firstDatePhotos.length) % firstDatePhotos.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={() => setActivePhotoIndex((prev) => (prev + 1) % firstDatePhotos.length)}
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
                Tip: Use Left/Right arrow keys to browse &bull; Esc to close
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

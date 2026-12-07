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
  Maximize2
} from 'lucide-react';
import confetti from 'canvas-confetti';

const storyBoxes = [
  {
    step: '01',
    tag: 'Pavitra Shuruat',
    icon: '🛕',
    title: 'Sai Baba Ke Mandir Se Shuruat',
    text: 'Hamare rishte ki shuruat Sai Baba ke mandir se hui. Ek pavitra jagah par bhagwan ke charnon me hamari is anokhi kahani ka pehla panna likha gaya.',
    color: 'from-amber-500/15 via-rose-500/10 to-transparent',
    border: 'border-amber-200/80',
    badgeBg: 'bg-amber-100 text-amber-800'
  },
  {
    step: '02',
    tag: 'Pehla Deedaar',
    icon: '🌸',
    title: 'Ye Mere Liye Bahot Important Din Hai',
    text: 'Ye mere liye bahot important din hai kyuki isi din aap mere se mili. Ham dono ek dusre ko dekh ke sharma rahe the, blush kar rhe the... aankhon hi aankhon me pyaar ka ehsaas tha.',
    color: 'from-pink-500/15 via-rose-500/10 to-transparent',
    border: 'border-pink-200/80',
    badgeBg: 'bg-pink-100 text-pink-800'
  },
  {
    step: '03',
    tag: 'Sweet Moments',
    icon: '🥤',
    title: 'Sath Me Juice & Pehle Din Ka Jhutha',
    text: 'Hamne sath me juice piya. Aur socho, pehle hi din maine apka jhutha khaya... wo chhota sa lamha hamare dilon ko bina bole aur gehre se jod gaya.',
    color: 'from-rose-500/15 via-red-500/10 to-transparent',
    border: 'border-rose-200/80',
    badgeBg: 'bg-rose-100 text-rose-800'
  },
  {
    step: '04',
    tag: 'Growing Closer',
    icon: '💑',
    title: 'Har Action Jo Hamein Aur Karib Laa Rahi Thi',
    text: 'Har action, har baat aur har muskaan ham dono ko aur bhi zyada karib laa rhi thi. Lag hi nahi raha tha ki hum pehli baar mil rahe hain, lag raha tha sadiyon purana rishta ho.',
    color: 'from-purple-500/15 via-pink-500/10 to-transparent',
    border: 'border-purple-200/80',
    badgeBg: 'bg-purple-100 text-purple-800'
  },
  {
    step: '05',
    tag: 'Pure Happiness',
    icon: '💖',
    title: 'Jaise Kitni Badi Cheez Mil Gayi Ho',
    text: 'Hamlog bass ek dusre ke presence se bahot zyada khush the jaise ki pata nahi dono ko kitni badi cheez mil gayi ho... aur sach me, us din mujhe meri poori duniya mil gayi thi!',
    color: 'from-rose-500/15 via-amber-500/10 to-transparent',
    border: 'border-rose-200/80',
    badgeBg: 'bg-rose-100 text-rose-800'
  }
];

const firstMeetPhotos = [
  { id: 1, src: 'first-meet/photo-1.jpg', title: 'The Very First Glimpse', note: 'The moment my eyes found yours, everything else simply faded away.' },
  { id: 2, src: 'first-meet/photo-2.jpg', title: 'Blushing Smiles', note: 'We both couldn’t stop blushing and looking down with a shy smile.' },
  { id: 3, src: 'first-meet/photo-3.jpg', title: 'Sai Baba Ka Mandir', note: 'Our sacred beginning with prayers and blessings for a lifetime together.' },
  { id: 4, src: 'first-meet/photo-4.jpg', title: 'When Destiny Smiled', note: 'The day that changed my entire universe forever.' },
  { id: 5, src: 'first-meet/photo-5.jpg', title: 'Sharing Juice Together', note: 'Sweet sips, sweeter laughs, and wishing that time would freeze.' },
  { id: 6, src: 'first-meet/photo-6.jpg', title: 'Pehle Din Ka Jhutha', note: 'Eating your jhutha on day one — my heart already belonged to you.' },
  { id: 7, src: 'first-meet/photo-7.jpg', title: 'Shy Eye Contact', note: 'Those stolen glances where words were completely unnecessary.' },
  { id: 8, src: 'first-meet/photo-8.jpg', title: 'Growing Closer', note: 'Every little movement brought our hearts closer and warmer.' },
  { id: 9, src: 'first-meet/photo-9.jpg', title: 'The Joy of Your Presence', note: 'Just being next to you felt like the safest, happiest place.' },
  { id: 10, src: 'first-meet/photo-10.jpg', title: 'A Priceless Treasure', note: 'Feeling like we found the greatest treasure in the entire world.' },
  { id: 11, src: 'first-meet/photo-11.jpg', title: 'Pure Radiance', note: 'Your innocence, charm, and grace left me completely speechless.' },
  { id: 12, src: 'first-meet/photo-12.jpg', title: 'Unspoken Soul Connection', note: 'First time meeting, yet feeling like we had known each other forever.' },
  { id: 13, src: 'first-meet/photo-13.jpg', title: 'Racing Heartbeats', note: 'Trying so hard to play it cool while my heart was leaping with joy.' },
  { id: 14, src: 'first-meet/photo-14.jpg', title: 'That Beautiful Smile', note: 'The smile that became my favorite sight in the whole world.' },
  { id: 15, src: 'first-meet/photo-15.jpg', title: 'Sacred Bond Begins', note: 'Walking out of the temple hand-in-hand with destiny.' },
  { id: 16, src: 'first-meet/photo-16.jpg', title: 'Cherished Every Second', note: 'I never wanted that meeting or that evening to ever end.' },
  { id: 17, src: 'first-meet/photo-17.jpg', title: 'My Little Princess', note: 'The sweet girl who walked into my life and made it magical.' },
  { id: 18, src: 'first-meet/photo-18.jpg', title: 'Endless Sweetness', note: 'Looking at these photos brings that exact butterflies feeling back.' },
  { id: 19, src: 'first-meet/photo-19.jpg', title: 'Soulmates Realized', note: 'Knowing deep down in my bones that you are my forever.' },
  { id: 20, src: 'first-meet/photo-20.jpg', title: 'Where Forever Began', note: 'Chapter 1 of the most beautiful love story ever written.' }
];

export default function FirstMeetChapter({ onBack, partnerName = 'Palak' }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Light celebration burst on opening Chapter 1
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.3 },
      colors: ['#f43f5e', '#fb7185', '#fda4af']
    });
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % firstMeetPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev - 1 + firstMeetPhotos.length) % firstMeetPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex]);

  const activePhoto = activePhotoIndex !== null ? firstMeetPhotos[activePhotoIndex] : null;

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
            <span>Chapter 1 &bull; Hamari Pehli Mulaqaat</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-elegant font-bold text-slate-800 tracking-tight mb-4">
            The Moment I Met You,
            <br />
            <span className="font-cursive text-5xl sm:text-7xl md:text-8xl text-gradient-rose font-normal block py-1">
              Where Forever Began
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-rose-800/80 mt-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-rose-200/60 shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-rose-500" /> 26 December 2025
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-rose-200/60 shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-rose-500" /> Sai Baba Mandir &amp; Juice Corner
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
              The Story Of Our First Day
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

            {/* Special Highlight Card spanning full or balancing */}
            <div className="md:col-span-2 lg:col-span-1 glass-panel rounded-3xl p-6 border border-rose-300/80 shadow-lg bg-gradient-to-br from-rose-500/10 via-pink-500/10 to-rose-100/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-rose-600 text-xs font-bold uppercase tracking-wider mb-3">
                  <Heart className="w-4 h-4 fill-current" />
                  <span>The Sweetest Blessing</span>
                </div>
                <h3 className="text-lg font-serif-elegant font-bold text-rose-950 mb-2">
                  "Ek Dusre Ki Presence Me Khushi"
                </h3>
                <p className="text-xs sm:text-sm text-rose-900/80 italic leading-relaxed font-serif-elegant">
                  "Har action ham dono ko aur karib laa rhi thi... us din se lekar aaj tak, har lamha sirf aapke naam hai."
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-rose-200/60 flex items-center justify-between text-xs text-rose-600 font-semibold">
                <span>With Sai Baba's Blessings</span>
                <span>✨ Forever Yours</span>
              </div>
            </div>
          </div>

          {/* Full Original Hindi Story Parchment */}
          <div className="mt-8 glass-panel rounded-3xl p-6 sm:p-8 border border-rose-200/90 shadow-xl max-w-4xl mx-auto text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 bg-rose-200/40 rounded-full blur-2xl pointer-events-none" />
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>In Your Own Heartfelt Words</span>
            </div>
            <p className="font-serif-elegant italic text-base sm:text-xl text-rose-950 leading-relaxed max-w-3xl mx-auto px-2">
              "Ye mere liye bahot important Din hai kyuki isi din aap mere se mili. Ham dono ekdusre ko dekh ke blush kar rhe the. Hamne sath me juice piya. Pehle din maine apka jhutha khaya. Har action ham dono ko aur karib laa rhi thi. Hamare rishte ki shuruat Sai Baba ke mandir se hui. Hamlog bass ek dusre ke presence se bahot zyada khush the jaise ki pata nhi dono ko kitni bari chiz mil gyi ho."
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-rose-600 font-handwriting text-2xl sm:text-3xl font-bold">
              <span>Hamari Kahani Ki Pavitra Shuruat &hearts;</span>
            </div>
          </div>
        </div>

        {/* 20 Photos Album Section */}
        <div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>First Meet Photo Gallery &bull; 20 Special Moments</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-elegant font-bold text-slate-800 mb-2">
              20 Glimpses Of Our First Meet
            </h2>
            <p className="text-xs sm:text-sm text-rose-900/70 max-w-md mx-auto">
              Tap any photo box to view full size, read the sweet note, and relive our first meeting!
            </p>
          </div>

          {/* 20 Responsive Photo Boxes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {firstMeetPhotos.map((photo, index) => (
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
                  Photo #{activePhoto.id} of {firstMeetPhotos.length}
                </span>
                <span className="hidden sm:inline text-xs text-rose-800/80 font-medium">
                  Chapter 1 &bull; Pehli Mulaqaat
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
                  setActivePhotoIndex((prev) => (prev - 1 + firstMeetPhotos.length) % firstMeetPhotos.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-rose-800 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={() => setActivePhotoIndex((prev) => (prev + 1) % firstMeetPhotos.length)}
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

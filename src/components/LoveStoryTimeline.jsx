import React from 'react';
import { Heart, Sparkles, MapPin, BookOpen, Crown } from 'lucide-react';

const initialMilestones = [
  {
    id: 1,
    year: "Chapter 1",
    title: "The Moment I Met You",
    subtitle: "The day destiny smiled upon me",
    description: "The moment our paths crossed, the entire world seemed to fade into the background. I never knew a single glance could begin the most beautiful chapter of my life.",
    icon: "✨",
    tag: "A Lucky Day"
  },
  {
    id: 2,
    year: "Chapter 2",
    title: "Our First Real Date & Late Talks",
    subtitle: "When hours felt like seconds",
    description: "Remember how nervous yet eager I was? We started talking and suddenly hours melted away like minutes. I walked away knowing my heart had found its true home.",
    icon: "☕",
    tag: "Butterflies"
  },
  {
    id: 3,
    year: "Chapter 3",
    title: "Realizing You're 'The One'",
    subtitle: "My safe haven & sweetest comfort",
    description: "It wasn't just one big dramatic thing; it was all the little things. The way your eyes crinkle when you laugh, how you care for everyone, and how my soul breathes easier whenever you are near.",
    icon: "💫",
    tag: "Unconditional"
  },
  {
    id: 4,
    year: "Chapter 4",
    title: "Har Janam Mein, Har Baar... Meri Pasand Sirf Aap",
    subtitle: "A Royal Love Letter & Lifetime Vow",
    description: "Agar mujhe hazaar janam bhi milen, toh main har baar aapko hi dhoondhunga aur apna life partner chununga. Mera har hissa aapne occupy kar rakha hai. Main har janam mein aapka hi hona chahta hoon.",
    icon: "👑",
    tag: "Royal Love Letter"
  },
  {
    id: 5,
    year: "Chapter 5",
    title: "Meri Little Princess, Meri Zindagi, Mera Sab Kuch",
    subtitle: "8 December • The Birthday of My Whole World",
    description: "8 December mere liye sirf calendar ki ek date nahi hai — yeh woh din hai jis din meri duniya ko banane wali meri little princess is duniya mein aayi thi. Forever Yours, Aapka Chhota Bubu.",
    icon: "👸",
    tag: "Little Princess"
  },
  {
    id: 6,
    year: "Today",
    title: "Celebrating You, My Queen",
    subtitle: "Happy Birthday Meri Pyaari Patni! 👑",
    description: "Aaj ka din mere liye duniya ke sabse achhe dino mein se ek hai. Aap meri pyari si chhoti bubu hain, meri little princess hain aur meri sabse khoobsurat duniya hain. I love you so much, meri pyaari Bubu! ❤️👑",
    icon: "👑",
    tag: "My Queen"
  }
];

export default function LoveStoryTimeline({ partnerName = "Palak", onOpenChapter }) {
  const milestones = initialMilestones;

  return (
    <section id="story" className="py-20 px-4 relative z-10 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-3">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>Our Journey of Love</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-elegant font-bold text-slate-800 mb-3">
            The Story of <span className="font-cursive text-rose-600 text-4xl sm:text-6xl font-normal">Us</span>
          </h2>
          <p className="text-sm sm:text-base text-rose-900/70 max-w-lg mx-auto">
            Every step with you has been a blessing. Here are just a few of the million moments that made me fall forever in love.
          </p>
        </div>

        {/* Timeline Line & Cards */}
        <div className="relative border-l-2 border-rose-200/80 ml-4 sm:ml-32 space-y-12">
          {milestones.map((item) => (
            <div key={item.id} className="relative pl-6 sm:pl-10 group">
              {/* Timeline marker / Heart Node */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-rose-400 flex items-center justify-center text-sm shadow-md group-hover:scale-125 group-hover:border-rose-600 transition-all">
                <span>{item.icon}</span>
              </div>

              {/* Year / Chapter Pill for Desktop left alignment */}
              <div className="hidden sm:block absolute -left-32 top-2 w-24 text-right">
                <span className="text-xs font-bold text-rose-700 bg-rose-100/90 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {item.year}
                </span>
              </div>

              {/* Card Container */}
              <div
                onClick={() => {
                  if (item.id === 1) {
                    if (onOpenChapter) onOpenChapter(1);
                    else window.location.hash = '#chapter-1';
                  } else if (item.id === 2) {
                    if (onOpenChapter) onOpenChapter(2);
                    else window.location.hash = '#chapter-2';
                  } else if (item.id === 3) {
                    if (onOpenChapter) onOpenChapter(3);
                    else window.location.hash = '#chapter-3';
                  } else if (item.id === 4) {
                    if (onOpenChapter) onOpenChapter(4);
                    else window.location.hash = '#chapter-4';
                  } else if (item.id === 5) {
                    if (onOpenChapter) onOpenChapter(5);
                    else window.location.hash = '#chapter-5';
                  } else if (item.id === 6) {
                    if (onOpenChapter) onOpenChapter(6);
                    else window.location.hash = '#chapter-6';
                  }
                }}
                className={`glass-panel glass-card-hover rounded-2xl p-5 sm:p-6 border relative transition-all ${
                  item.id >= 1 && item.id <= 6
                    ? 'border-rose-300 shadow-lg hover:shadow-2xl hover:border-rose-400 cursor-pointer ring-1 ring-rose-200/80 bg-gradient-to-br from-white/95 to-rose-50/50'
                    : 'border-rose-200/90'
                }`}
              >
                {/* Mobile chapter badge */}
                <span className="sm:hidden inline-block text-[10px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full uppercase tracking-wider mb-2">
                  {item.year}
                </span>

                <>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold font-serif-elegant text-slate-800">
                          {item.title}
                        </h3>
                        {(item.id === 1 || item.id === 2 || item.id === 3) && (
                          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-100/90 px-2.5 py-0.5 rounded-full border border-rose-200 animate-pulse">
                            <Sparkles className="w-2.5 h-2.5" /> Click to View Story &amp; Photos
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-medium text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200/60">
                        {item.tag}
                      </span>
                    </div>

                    <h4 className="text-xs font-semibold text-rose-500 uppercase tracking-wider mb-2.5">
                      {item.subtitle}
                    </h4>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {item.description}
                    </p>

                    {item.id === 1 && (
                      <div className="mt-4 pt-3 border-t border-rose-100/90 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-rose-600/90 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> Sai Baba Mandir &bull; First Meeting
                        </span>
                        <a
                          href="#chapter-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenChapter) onOpenChapter(1);
                            else window.location.hash = '#chapter-1';
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-xs shadow-md shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all group/btn"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Chapter 1 Story &amp; 20 Photos</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                      </div>
                    )}

                    {item.id === 2 && (
                      <div className="mt-4 pt-3 border-t border-rose-100/90 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-rose-600/90 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> MBA Chai Wala &bull; Proposal &amp; First Date
                        </span>
                        <a
                          href="#chapter-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenChapter) onOpenChapter(2);
                            else window.location.hash = '#chapter-2';
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-xs shadow-md shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all group/btn"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Chapter 2 Story &amp; 20 Photos</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                      </div>
                    )}

                    {item.id === 3 && (
                      <div className="mt-4 pt-3 border-t border-rose-100/90 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-rose-600/90 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> Zudio &bull; Soul Realization &amp; Vow
                        </span>
                        <a
                          href="#chapter-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenChapter) onOpenChapter(3);
                            else window.location.hash = '#chapter-3';
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-xs shadow-md shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all group/btn"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Chapter 3 Story &amp; 24 Photos</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                      </div>
                    )}

                    {item.id === 4 && (
                      <div className="mt-4 pt-3 border-t border-rose-100/90 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-rose-600/90 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> Jodhpur &bull; Royal Love Letter &amp; 20 Photos
                        </span>
                        <a
                          href="#chapter-4"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenChapter) onOpenChapter(4);
                            else window.location.hash = '#chapter-4';
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-xs shadow-md shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all group/btn"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Chapter 4 Love Letter &amp; 20 Photos</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                      </div>
                    )}

                    {item.id === 5 && (
                      <div className="mt-4 pt-3 border-t border-rose-100/90 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-rose-600/90 font-medium flex items-center gap-1">
                          <Crown className="w-3.5 h-3.5 text-amber-500" /> 8 December &bull; Little Princess &amp; 39 Photos
                        </span>
                        <a
                          href="#chapter-5"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenChapter) onOpenChapter(5);
                            else window.location.hash = '#chapter-5';
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-xs shadow-md shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all group/btn"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Chapter 5 Story &amp; 39 Photos</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                      </div>
                    )}

                    {item.id === 6 && (
                      <div className="mt-4 pt-3 border-t border-rose-100/90 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-amber-600 font-medium flex items-center gap-1">
                          <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> Grand Finale &bull; Celebrating You, My Queen &amp; 24 Photos
                        </span>
                        <a
                          href="#chapter-6"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenChapter) onOpenChapter(6);
                            else window.location.hash = '#chapter-6';
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-semibold text-xs shadow-md shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all group/btn"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Grand Finale: Celebrating You, My Queen</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                      </div>
                    )}

                  </>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

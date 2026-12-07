import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Cake, Mail, Calendar, Compass, Star, Home, Sun, Globe, Flame, Infinity } from 'lucide-react';
import confetti from 'canvas-confetti';

const loveQuotes = [
  "You are my favourite thought in the morning and my sweetest dream at night.",
  "In a world full of temporary things, you are my forever feeling.",
  "You make the ordinary moments feel like pure magic.",
  "Loving you is the easiest, most natural, and most beautiful thing I've ever done.",
  "Happy Birthday to the girl who stole my heart and made it her home."
];

export default function Hero({ partnerName = "My Little Princess" }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Love counter state (fixed start date: 26 December 2025)
  const [daysCount, setDaysCount] = useState(0);

  useEffect(() => {
    const startDate = new Date(2025, 11, 26);
    const now = new Date();
    const diffTime = Math.abs(now - startDate);
    const diffDays = Math.max(1, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
    setDaysCount(diffDays);
  }, []);

  // Quote rotator
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setQuoteIndex((prev) => (prev + 1) % loveQuotes.length);
        setFade(true);
      }, 500);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const triggerLoveBlast = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#ffe4e6']
    });
  };

  return (
    <section id="hero" className="relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Soft background ambient glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-200/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-pink-200/30 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill shadow-sm mb-6 border border-rose-200/80 hover:scale-105 transition-transform cursor-pointer" onClick={triggerLoveBlast}>
          <Sparkles className="w-4 h-4 text-rose-500 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-xs uppercase tracking-widest font-semibold text-rose-700">
            To My Queen &bull; The Most Special Soul
          </span>
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
        </div>

        {/* Main Grand Birthday Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-elegant font-bold text-slate-800 tracking-tight leading-[1.15] mb-4">
          Happy Birthday,
          <br />
          <span className="font-cursive text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-gradient-rose font-normal block py-2 drop-shadow-sm leading-tight">
            {partnerName && partnerName !== 'Palak' ? partnerName : 'My Little Princess'}
          </span>
        </h1>

        {/* Dynamic Rotating Love Quote */}
        <div className="h-16 flex items-center justify-center my-4">
          <p
            className={`text-lg sm:text-xl font-handwriting text-rose-900/90 max-w-2xl px-4 transition-all duration-500 transform ${
              fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            "{loveQuotes[quoteIndex]}"
          </p>
        </div>

        {/* Interactive Love Counter Card */}
        <div className="my-8 max-w-md mx-auto glass-panel rounded-2xl p-4 sm:p-5 shadow-lg border border-rose-200/80">
          <div className="flex items-center justify-center mb-3">
            <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Days Celebrating Your Love
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="bg-rose-50/80 rounded-xl p-2.5 border border-rose-100">
              <span className="block text-2xl sm:text-3xl font-bold text-rose-700 font-serif-elegant">
                {daysCount.toLocaleString()}
              </span>
              <span className="text-[10px] sm:text-xs text-rose-600/80 font-medium uppercase tracking-wide">
                Days of Love
              </span>
            </div>
            <div className="bg-rose-50/80 rounded-xl p-2.5 border border-rose-100">
              <span className="block text-2xl sm:text-3xl font-bold text-rose-700 font-serif-elegant">
                &infin;
              </span>
              <span className="text-[10px] sm:text-xs text-rose-600/80 font-medium uppercase tracking-wide">
                Smiles Shared
              </span>
            </div>
            <div className="bg-rose-50/80 rounded-xl p-2.5 border border-rose-100">
              <span className="block text-2xl sm:text-3xl font-bold text-rose-700 font-serif-elegant">
                &infin;
              </span>
              <span className="text-[10px] sm:text-xs text-rose-600/80 font-medium uppercase tracking-wide">
                Yours Forever
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#cake"
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-semibold text-sm shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 hover:scale-105 active:scale-95 transition-all"
          >
            <Cake className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Blow Your Birthday Candles</span>
            <Sparkles className="w-4 h-4" />
          </a>

          <a
            href="#letter"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-panel text-rose-800 hover:text-rose-950 font-semibold text-sm hover:bg-white hover:scale-105 active:scale-95 transition-all border border-rose-200/80 shadow-sm"
          >
            <Mail className="w-4 h-4 text-rose-500" />
            <span>Open Secret Love Letter</span>
          </a>
        </div>

        {/* Floating tags */}
        <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-2.5 max-w-2xl mx-auto text-xs text-rose-700 font-medium">
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>My Best Friend</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>The Prettiest Wife</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span>My Peace</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Home className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
            <span>My Home</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Globe className="w-3.5 h-3.5 text-pink-500" />
            <span>My World</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Flame className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            <span>My Jaan</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white border border-rose-200/60 hover:border-rose-300 shadow-xs hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center gap-1.5 cursor-default select-none">
            <Infinity className="w-3.5 h-3.5 text-rose-500" />
            <span>My Everything</span>
          </span>
        </div>
      </div>
    </section>
  );
}

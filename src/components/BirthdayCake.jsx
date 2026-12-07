import React, { useState, useCallback } from 'react';
import { Flame, Sparkles, RotateCcw, Heart, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import SkyshotsFireworks from './SkyshotsFireworks';

export default function BirthdayCake({ partnerName = "Palak" }) {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [fireworkRunKey, setFireworkRunKey] = useState(0);

  const handleFireworksComplete = useCallback(() => {
    setShowFireworks(false);
  }, []);

  const blowCandles = () => {
    if (candlesBlown) return;

    setCandlesBlown(true);
    setWishMade(true);
    setFireworkRunKey((prev) => prev + 1);
    setShowFireworks(true);

    // Crisp romantic confetti burst paired smoothly with Skyshots fireworks
    const count = 90;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
      disableForReducedMotion: true,
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.35, {
      spread: 45,
      startVelocity: 50,
      colors: ['#f43f5e', '#fb7185', '#ffe4e6']
    });
    fire(0.35, {
      spread: 80,
      decay: 0.92,
      colors: ['#ffd700', '#f59e0b', '#ec4899']
    });
    fire(0.3, {
      spread: 110,
      startVelocity: 35,
      decay: 0.92,
      scalar: 0.9,
      colors: ['#ffffff', '#fb7185', '#e11d48']
    });
  };

  const relightCandles = (e) => {
    e.stopPropagation();
    setCandlesBlown(false);
    setWishMade(false);
    setShowFireworks(false);
  };

  return (
    <section id="cake" className="py-20 px-4 relative z-10 scroll-mt-20">
      <SkyshotsFireworks
        active={showFireworks}
        runKey={fireworkRunKey}
        onComplete={handleFireworksComplete}
      />
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-serif-elegant font-bold text-slate-800 mb-3">
          Make A Wish, <span className="font-cursive text-rose-600 text-4xl sm:text-6xl font-normal">{partnerName}</span>
        </h2>
        <p className="text-sm sm:text-base text-rose-900/70 max-w-lg mx-auto mb-10">
          Close your eyes, picture the happiest wish your heart desires, and tap the candles to blow them out!
        </p>

        {/* Interactive Cake Container */}
        <div
          onClick={blowCandles}
          className="relative max-w-md mx-auto p-8 rounded-3xl glass-panel shadow-2xl border border-rose-200/90 cursor-pointer group select-none transition-all hover:shadow-rose-500/10"
        >
          {/* Subtle click guide */}
          <div className="absolute top-4 right-4">
            {!candlesBlown ? (
              <span className="text-[11px] font-semibold text-rose-500 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200/60 animate-bounce flex items-center gap-1">
                Tap to Blow! 🌬️
              </span>
            ) : (
              <button
                onClick={relightCandles}
                className="text-[11px] font-semibold text-rose-700 hover:text-rose-900 bg-rose-100/90 px-3 py-1 rounded-full flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Relight Candles
              </button>
            )}
          </div>

          {/* Candle Flame Glow backdrop */}
          {!candlesBlown && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-32 h-20 bg-amber-300/30 rounded-full blur-xl pointer-events-none animate-pulse" />
          )}

          {/* CAKE ARTWORK (CSS / SVG) */}
          <div className="py-6 flex flex-col items-center justify-center">
            {/* Candles Row */}
            <div className="flex justify-center gap-6 mb-1 relative z-20">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center">
                  {/* Flame */}
                  <div className="h-8 flex items-end">
                    {!candlesBlown ? (
                      <div
                        className="w-4 h-7 rounded-full bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 animate-flame shadow-md"
                        style={{ animationDelay: `${i * 200}ms` }}
                      />
                    ) : (
                      <div className="w-1.5 h-3 bg-slate-400/50 rounded-full blur-[1px] animate-pulse" />
                    )}
                  </div>
                  {/* Candle Wick */}
                  <div className="w-0.5 h-2 bg-slate-800" />
                  {/* Candle Body */}
                  <div className={`w-3.5 h-12 rounded-t-sm shadow-sm ${
                    i === 1 
                      ? 'bg-gradient-to-b from-rose-300 via-rose-200 to-rose-300' 
                      : 'bg-gradient-to-b from-amber-200 via-pink-100 to-amber-200'
                  } border-x border-rose-300/60 flex flex-col justify-evenly items-center`}>
                    <div className="w-full h-1 bg-white/60 -rotate-12" />
                    <div className="w-full h-1 bg-white/60 -rotate-12" />
                  </div>
                </div>
              ))}
            </div>

            {/* Cake Top Tier */}
            <div className="w-44 h-16 bg-gradient-to-r from-rose-200 via-pink-100 to-rose-200 rounded-t-2xl relative shadow-md border-t border-x border-rose-300/40 flex items-center justify-center">
              {/* Frosting drips */}
              <div className="absolute top-0 left-0 right-0 flex justify-around text-rose-300/90 text-xs">
                <span>🍓</span>
                <span>✨</span>
                <span>🍓</span>
                <span>✨</span>
                <span>🍓</span>
              </div>
              <span className="font-handwriting font-bold text-rose-700 text-lg tracking-wide pt-2">
                Palak
              </span>
            </div>

            {/* Cake Middle Layer separator */}
            <div className="w-48 h-3 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full shadow-inner z-10" />

            {/* Cake Bottom Tier */}
            <div className="w-64 h-24 bg-gradient-to-r from-rose-300 via-pink-200 to-rose-300 rounded-b-xl relative shadow-lg border border-rose-300/50 flex flex-col items-center justify-center overflow-hidden">
              {/* Pearl decorations */}
              <div className="w-full flex justify-around px-2">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div key={idx} className="w-2.5 h-2.5 rounded-full bg-white shadow-xs" />
                ))}
              </div>
              <div className="pt-2 text-center">
                <span className="font-serif-elegant text-xs uppercase tracking-widest text-rose-800 font-semibold block">
                  Queen of My Heart
                </span>
                <span className="font-cursive text-xl text-rose-600 block">
                  Happy Birthday
                </span>
              </div>
            </div>

            {/* Cake Golden Stand */}
            <div className="w-72 h-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 rounded-full shadow-lg border border-amber-300 mt-0.5" />
            <div className="w-36 h-3 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 rounded-b-md shadow-md" />
          </div>

          {/* Interactive Wish Result Message */}
          {wishMade && (
            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 text-center animate-fade-in">
              <div className="inline-flex items-center gap-1.5 text-rose-600 font-bold text-sm mb-1">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <span>Wish Sealed &amp; Sent to the Universe! ⭐</span>
              </div>
              <p className="text-xs sm:text-sm text-rose-900/80 italic font-serif-elegant">
                "May every prayer whispered by your kind heart come true. I promise to be the reason for your smile every single day."
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

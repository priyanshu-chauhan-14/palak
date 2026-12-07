import React, { useState } from 'react';
import { Heart, Sparkles, Shuffle, Star, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

const loveReasons = [
  "The gentle warmth in your eyes when you look at me after a long day.",
  "How you make our home feel like the safest, most comforting place on Earth.",
  "The sweet little sound of your contagious laughter when something is truly funny.",
  "Your kindness and empathy toward every living being you meet.",
  "The way you remember small details about me that even I forget.",
  "How gorgeous you look first thing in the morning with messy hair and sleepy smiles.",
  "The way you reach for my hand unconsciously when we are walking.",
  "Your unwavering support whenever I doubt myself.",
  "The way you sing softly to your favorite songs in the car.",
  "How tight you hug me when you've missed me.",
  "Your silly dance moves when you're super excited.",
  "The quiet peace that fills my chest every time your head rests on my shoulder.",
  "How deeply you care for our family and everyone we love.",
  "The way your face lights up when you eat your absolute favorite dessert.",
  "How you can make the most mundane grocery trip feel like a fun adventure.",
  "Your sweet words of encouragement that keep me going.",
  "The cute pout you make when you're playfully disagreeing with me.",
  "How you make every single holiday and celebration feel ten times more festive.",
  "The patience you show even when things get overwhelming.",
  "The feeling of holding your soft hand in mine — it fits so perfectly.",
  "How you listen to me talk about random things with genuine curiosity.",
  "Your breathtaking grace, inside and out.",
  "The way you bring calm into my storms and light into my darkest days.",
  "How cute you look bundled up in oversized sweaters.",
  "The cute little traditions we’ve built that belong only to us.",
  "Your honesty, your integrity, and your beautiful soul.",
  "The way you make me want to be the best husband in the world.",
  "How you laugh at my terrible jokes just to make me feel funny.",
  "Your gentle touch that can soothe away any stress.",
  "The sparkle in your eyes when you talk about your dreams.",
  "How safe and complete I feel whenever I am with you.",
  "The delicious food and tea we share while gossiping about life.",
  "The sweet forehead kisses we share before falling asleep.",
  "How you forgive easily and love unconditionally.",
  "The way you look at me as if I'm the only person in a crowded room.",
  "Because you are my favorite chapter, my home, and my happily ever after."
];

export default function LoveJar({ partnerName = "Palak" }) {
  const [currentReason, setCurrentReason] = useState(null);
  const [openedIndices, setOpenedIndices] = useState(new Set());

  const pickReason = () => {
    let nextIndex;
    if (openedIndices.size >= loveReasons.length) {
      // All opened, pick random
      nextIndex = Math.floor(Math.random() * loveReasons.length);
    } else {
      do {
        nextIndex = Math.floor(Math.random() * loveReasons.length);
      } while (openedIndices.has(nextIndex));
    }

    setOpenedIndices(new Set(openedIndices).add(nextIndex));
    setCurrentReason({
      index: nextIndex + 1,
      text: loveReasons[nextIndex]
    });

    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#f43f5e', '#fb7185', '#ffd700']
    });
  };

  return (
    <section id="reasons" className="py-20 px-4 relative z-10 scroll-mt-20">
      <div className="max-w-3xl mx-auto text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-3">
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
          <span>Little Love Notes</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif-elegant font-bold text-slate-800 mb-3">
          Why I Love <span className="font-cursive text-rose-600 text-4xl sm:text-6xl font-normal">{partnerName}</span>
        </h2>
        <p className="text-sm sm:text-base text-rose-900/70 max-w-lg mx-auto mb-10">
          A virtual jar filled with countless reasons why you hold my entire heart. Tap the jar to pull out a note!
        </p>

        {/* Jar Interactive Display */}
        <div className="relative max-w-md mx-auto p-8 rounded-3xl glass-panel shadow-2xl border border-rose-200/90 text-center">
          {/* Animated Illustrated Jar */}
          <div
            onClick={pickReason}
            className="w-48 h-60 mx-auto rounded-3xl bg-gradient-to-b from-white/70 via-rose-50/50 to-pink-100/70 border-4 border-rose-300/80 shadow-inner relative flex flex-col items-center justify-center cursor-pointer group hover:scale-105 transition-transform"
          >
            {/* Jar Lid */}
            <div className="absolute -top-4 w-32 h-6 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 rounded-lg border-2 border-amber-300 shadow-sm flex items-center justify-center">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">Love Notes</span>
            </div>
            {/* Ribbon around neck */}
            <div className="absolute top-2 w-36 h-2 bg-rose-500 rounded-full shadow-xs" />

            {/* Floating Origami Hearts inside Jar */}
            <div className="flex flex-wrap justify-center gap-2 p-4 text-2xl select-none group-hover:animate-pulse">
              <span>💖</span>
              <span>💌</span>
              <span>✨</span>
              <span>🌸</span>
              <span>💕</span>
              <span>🍯</span>
              <span>🌷</span>
              <span>⭐</span>
            </div>

            <div className="mt-2 bg-white/90 px-3 py-1 rounded-full shadow-xs border border-rose-200 text-xs font-semibold text-rose-700">
              Tap to Pull a Note!
            </div>
          </div>

          {/* Opened count */}
          <p className="text-xs text-rose-500 mt-4 font-medium">
            Opened {openedIndices.size} of {loveReasons.length} reasons
          </p>

          {/* Current Pulled Note Card */}
          {currentReason ? (
            <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 text-center animate-scale-up shadow-md">
              <span className="inline-block text-xs font-bold text-rose-600 uppercase tracking-wider bg-white px-3 py-0.5 rounded-full shadow-xs mb-3">
                Reason #{currentReason.index}
              </span>
              <p className="font-serif-elegant italic text-base sm:text-lg text-slate-800 leading-relaxed">
                "{currentReason.text}"
              </p>

              <button
                onClick={pickReason}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm transition-all"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Pull Another Reason</span>
              </button>
            </div>
          ) : (
            <div className="mt-6">
              <button
                onClick={pickReason}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-md hover:scale-105 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Pick Today's Reason</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

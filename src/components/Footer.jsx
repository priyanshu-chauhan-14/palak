import React from 'react';
import { Heart, Sparkles, ArrowUp } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Footer({ partnerName = "Palak" }) {
  const sendHug = () => {
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.8 },
      colors: ['#f43f5e', '#fb7185', '#ec4899', '#fda4af']
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-20 pb-12 px-4 border-t border-rose-200/60 bg-gradient-to-b from-transparent to-rose-100/60 z-10 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Infinite Hug Burst Button */}
        <div className="mb-10">
          <button
            onClick={sendHug}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-bold text-base shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all"
          >
            <Heart className="w-5 h-5 fill-current animate-bounce" />
            <span>Send Palak a Big Birthday Hug!</span>
            <Sparkles className="w-5 h-5" />
          </button>
        </div>

        {/* Romantic Closing Statement */}
        <p className="font-serif-elegant italic text-xl sm:text-2xl text-rose-950 mb-3 max-w-2xl mx-auto leading-relaxed">
          "If I had a flower for every time I thought of you, I could walk through my garden forever."
        </p>

        <p className="font-handwriting text-3xl sm:text-4xl text-rose-600 mb-8 font-bold">
          Happy Birthday, my forever love &hearts;
        </p>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-rose-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-rose-800/80">
          <div className="flex items-center gap-1.5">
            <span>Crafted with pure love for <strong>{partnerName}</strong></span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-rose-600 hover:text-rose-900 transition-colors font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

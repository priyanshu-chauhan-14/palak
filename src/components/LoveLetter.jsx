import React, { useState } from 'react';
import { Mail, Heart, Sparkles, Edit3, Check, Copy, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const defaultLetter = `My Dearest Palak,

Happy Birthday to the most precious person in my entire universe.

From the moment you came into my life, everything became brighter, warmer, and so much more meaningful. You have this quiet grace, a smile that can melt away my hardest days, and a heart so full of kindness that it inspires me every single morning.

Being your partner and walking hand-in-hand with you through life is the greatest blessing I have ever received. Thank you for your endless patience, for the way you make me laugh until my stomach hurts, for the comfort of your warm hugs, and for believing in us every single day.

On this special birthday, my only wish is for your eyes to sparkle with happiness, for all your dreams to find their wings, and for you to know, without a shadow of a doubt, that you are cherished beyond words.

I loved you yesterday, I love you today, and I will love you more with every tomorrow that comes.

Forever and always yours,
With all my heart & soul ❤️`;

export default function LoveLetter({ partnerName = "Palak" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [letterContent, setLetterContent] = useState(defaultLetter);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#ffd700']
      });
    } else {
      setIsOpen(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(letterContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="letter" className="py-20 px-4 relative z-10 scroll-mt-20">
      <div className="max-w-3xl mx-auto text-center">
        {/* Section Header */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-3">
          <Mail className="w-3.5 h-3.5" />
          <span>A Secret From My Heart</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif-elegant font-bold text-slate-800 mb-3">
          A Letter For <span className="font-cursive text-rose-600 text-4xl sm:text-6xl font-normal">{partnerName}</span>
        </h2>
        <p className="text-sm sm:text-base text-rose-900/70 max-w-lg mx-auto mb-10">
          Sealed with love. Tap the heart wax seal to open this letter written just for you.
        </p>

        {/* Envelope Container */}
        <div className="relative max-w-xl mx-auto">
          {!isOpen ? (
            /* Closed Envelope View */
            <div
              onClick={toggleOpen}
              className="cursor-pointer group relative bg-gradient-to-br from-rose-200 via-pink-100 to-rose-300 rounded-3xl p-8 sm:p-12 shadow-2xl border border-rose-300/80 hover:scale-102 transition-all duration-300 flex flex-col items-center justify-center min-h-[320px] overflow-hidden"
            >
              {/* Envelope flap lines */}
              <div className="absolute inset-0 border-t-[140px] border-t-rose-300/40 border-l-[280px] border-l-transparent border-r-[280px] border-r-transparent pointer-events-none" />

              {/* Heart Wax Seal */}
              <div className="wax-seal w-20 h-20 rounded-full flex flex-col items-center justify-center text-white relative z-20 group-hover:scale-110 group-active:scale-95 transition-transform shadow-xl">
                <Heart className="w-8 h-8 fill-white animate-pulse" />
                <span className="text-[9px] uppercase font-bold tracking-widest mt-0.5">Open</span>
              </div>

              <div className="relative z-10 mt-6 text-center">
                <p className="font-serif-elegant font-semibold text-rose-950 text-base sm:text-lg">
                  To: The Queen of My Heart, {partnerName}
                </p>
                <p className="text-xs text-rose-600/80 mt-1 font-medium flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3" /> Tap to break seal &amp; reveal
                </p>
              </div>
            </div>
          ) : (
            /* Unfolded Letter View */
            <div className="bg-[#fffdf9] rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-rose-200/80 relative animate-fade-in text-left">
              {/* Parchment Header Buttons */}
              <div className="flex items-center justify-between pb-4 border-b border-rose-100 mb-6">
                <span className="text-xs font-serif-elegant font-semibold text-rose-800 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  Birthday Confession
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-xs text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1 rounded-full flex items-center gap-1 transition-colors border border-rose-200/50"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isEditing ? 'Done' : 'Personalize Words'}</span>
                  </button>

                  <button
                    onClick={copyToClipboard}
                    className="text-xs text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1 rounded-full flex items-center gap-1 transition-colors border border-rose-200/50"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={toggleOpen}
                    className="text-xs text-slate-500 hover:text-slate-800 bg-slate-100 px-2.5 py-1 rounded-full"
                  >
                    Fold
                  </button>
                </div>
              </div>

              {/* Letter Text */}
              {isEditing ? (
                <div>
                  <textarea
                    value={letterContent}
                    onChange={(e) => setLetterContent(e.target.value)}
                    rows={12}
                    className="w-full p-4 rounded-xl border border-rose-300 text-slate-800 font-serif-elegant text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-rose-400 bg-amber-50/30"
                  />
                  <p className="text-[11px] text-rose-500 mt-2 italic">
                    Type your personal message above. Changes update live!
                  </p>
                </div>
              ) : (
                <div className="prose prose-rose max-w-none">
                  {letterContent.split('\n\n').map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="font-serif-elegant text-slate-800 text-base sm:text-lg leading-relaxed mb-4 italic first-letter:text-3xl first-letter:font-bold first-letter:text-rose-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* Decorative Stamp on bottom right */}
              <div className="mt-8 pt-4 border-t border-rose-100 flex justify-end">
                <div className="text-right">
                  <div className="w-12 h-12 rounded-full wax-seal inline-flex items-center justify-center text-white mb-1 shadow-md">
                    <Heart className="w-6 h-6 fill-white" />
                  </div>
                  <span className="block font-handwriting text-2xl font-bold text-rose-900">
                    Forever Yours
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

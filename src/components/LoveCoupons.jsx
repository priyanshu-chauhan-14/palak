import React, { useState } from 'react';
import { Ticket, Heart, Sparkles, CheckCircle2, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

const initialCoupons = [
  {
    id: 1,
    title: "1x Full Relaxation Massage",
    desc: "A soothing 30-minute back, neck, and shoulder massage with calming oils and zero interruptions.",
    tag: "Spa Night",
    icon: "💆‍♀️"
  },
  {
    id: 2,
    title: "1x 'You Win Every Argument' Pass",
    desc: "Present this card and I will instantly surrender, admit you are 100% right, and apologize with a hug.",
    tag: "Get Out Of Jail Free",
    icon: "👑"
  },
  {
    id: 3,
    title: "1x Midnight Ice Cream Drive",
    desc: "Late-night cravings? Any hour, any day, we grab your favorite gelato or waffles immediately.",
    tag: "Sweet Craving",
    icon: "🍦"
  },
  {
    id: 4,
    title: "1x Chef Husband Special Dinner",
    desc: "You sit back and relax with your favorite drink while I cook your favorite dinner and clean all dishes.",
    tag: "Home Gourmet",
    icon: "👩‍🍳"
  },
  {
    id: 5,
    title: "1x Movie & Cozy Blanket Fort Night",
    desc: "You get total control of the remote, infinite popcorn, cuddles, and your favorite comfort films.",
    tag: "Cozy Night In",
    icon: "🎬"
  },
  {
    id: 6,
    title: "1x Shopping Wishlist Pass",
    desc: "That special dress, book, or perfume you've been eyeing in your online cart? Approved instantly!",
    tag: "Spoil Yourself",
    icon: "🛍️"
  },
  {
    id: 7,
    title: "1x Breakfast in Bed with Chai",
    desc: "Sleep in as long as you want; wake up to freshly brewed warm chai and breakfast served with flowers.",
    tag: "Sunday Luxury",
    icon: "☕"
  },
  {
    id: 8,
    title: "1x Unlimited Warm Bear Hugs",
    desc: "Never expires. Redeemable infinitely for whenever you need comfort, warmth, or a quiet embrace.",
    tag: "Infinite Love",
    icon: "🫂"
  }
];

export default function LoveCoupons({ partnerName = "Palak" }) {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [redeemed, setRedeemed] = useState({});

  const redeemCoupon = (id) => {
    if (redeemed[id]) return;

    setRedeemed(prev => ({ ...prev, [id]: true }));

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f43f5e', '#ffd700', '#10b981']
    });
  };

  return (
    <section id="coupons" className="py-20 px-4 relative z-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold mb-3">
            <Gift className="w-3.5 h-3.5" />
            <span>Redeemable Anytime</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-elegant font-bold text-slate-800 mb-3">
            Birthday <span className="font-cursive text-rose-600 text-4xl sm:text-6xl font-normal">Love Coupons</span>
          </h2>
          <p className="text-sm sm:text-base text-rose-900/70 max-w-lg mx-auto">
            These vouchers are good for this birthday and all the days ahead. Tap "Claim / Redeem" anytime you want to cash one in!
          </p>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coupons.map((coupon) => {
            const isClaimed = !!redeemed[coupon.id];

            return (
              <div
                key={coupon.id}
                className={`relative rounded-2xl p-5 border-2 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-md ${
                  isClaimed
                    ? 'bg-rose-50/60 border-rose-300 opacity-90'
                    : 'bg-white/90 border-rose-200 hover:border-rose-400 hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                {/* Perforated ticket notches */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-rose-100/90 border border-rose-200" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-rose-100/90 border border-rose-200" />

                {/* Stamped Banner if Redeemed */}
                {isClaimed && (
                  <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center z-20 pointer-events-none">
                    <div className="border-4 border-rose-600 px-4 py-2 rounded-xl text-rose-700 font-bold uppercase tracking-widest text-sm rotate-[-15deg] shadow-lg animate-scale-up">
                      REDEEMED WITH LOVE ❤️
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{coupon.icon}</span>
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200/60 uppercase tracking-wide">
                      {coupon.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-800 font-serif-elegant mb-2">
                    {coupon.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {coupon.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-dashed border-rose-200 flex items-center justify-between">
                  <span className="text-[10px] text-rose-400 font-medium">
                    Valid for: {partnerName}
                  </span>

                  <button
                    disabled={isClaimed}
                    onClick={() => redeemCoupon(coupon.id)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all flex items-center gap-1 ${
                      isClaimed
                        ? 'bg-rose-200 text-rose-800 cursor-not-allowed'
                        : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                    }`}
                  >
                    {isClaimed ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Claimed</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>Redeem</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

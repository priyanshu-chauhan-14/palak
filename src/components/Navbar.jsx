import React, { useState, useEffect } from 'react';
import {
  Heart,
  Sparkles,
  Cake,
  BookHeart,
  Camera,
  Mail,
  Ticket,
  Play,
  Disc3,
  Menu,
  X
} from 'lucide-react';
import { romanticPlayer } from '../utils/audio';

const navItems = [
  { label: 'Candles', href: '#cake', icon: Cake },
  { label: 'Our Story', href: '#story', icon: BookHeart },
  { label: 'Memories', href: '#gallery', icon: Camera },
  { label: 'Love Letter', href: '#letter', icon: Mail },
  { label: '50 Reasons', href: '#reasons', icon: Sparkles },
  { label: 'Coupons', href: '#coupons', icon: Ticket },
];

export default function Navbar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const songName = 'Romantic Melody';

  useEffect(() => {
    const unsubscribe = romanticPlayer.subscribe((state) => {
      setIsPlaying(state.isPlaying);
    });
    return unsubscribe;
  }, []);

  const toggleMusic = () => {
    romanticPlayer.toggle();
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none transition-all duration-300">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Main Floating Glass Capsule */}
        <div className="backdrop-blur-xl bg-white/85 border border-white/90 shadow-[0_8px_30px_rgba(225,29,72,0.08),0_1px_2px_rgba(0,0,0,0.04)] rounded-full px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300">
          
          {/* Brand Logo & Affectionate Tag */}
          <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full blur-[6px] opacity-40 group-hover:opacity-75 transition-opacity duration-300 animate-pulse" />
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-rose-500 via-rose-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-500/25 group-hover:scale-105 transition-transform duration-300 ring-2 ring-white/90">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white drop-shadow-xs" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="font-serif-elegant font-bold text-base sm:text-lg text-slate-800 tracking-tight group-hover:text-rose-600 transition-colors">
                  Palak
                </span>
                <span className="font-cursive text-lg sm:text-xl text-rose-500 font-normal">
                  &amp; Forever
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.18em] font-semibold text-rose-400 mt-0.5 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-rose-400" />
                Birthday Edition
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links Dock */}
          <nav className="hidden lg:flex items-center gap-1 bg-rose-50/60 p-1 rounded-full border border-rose-100/70 shadow-inner">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-rose-600 hover:bg-white hover:shadow-xs transition-all duration-200 whitespace-nowrap group"
              >
                <item.icon className="w-3.5 h-3.5 text-rose-400 group-hover:text-rose-600 group-hover:scale-110 transition-transform" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Audio Controls Capsule & Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Master Music Player Capsule */}
            <button
              onClick={toggleMusic}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 shadow-sm shrink-0 active:scale-95 ${
                isPlaying
                  ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white shadow-rose-500/30 ring-2 ring-rose-300/50'
                  : 'bg-white/95 text-rose-800 hover:bg-rose-50 border border-rose-200/90 hover:border-rose-300 shadow-xs'
              }`}
            >
              {isPlaying ? (
                <>
                  <Disc3 className="w-4 h-4 animate-spin text-white shrink-0" style={{ animationDuration: '3s' }} />
                  <span className="truncate max-w-[80px] sm:max-w-[110px] font-medium text-[11px] sm:text-xs">
                    {songName}
                  </span>
                  <div className="flex items-end gap-0.5 h-3 ml-0.5 shrink-0">
                    <span className="w-0.5 bg-white rounded-full h-2 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-0.5 bg-white rounded-full h-3.5 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-0.5 bg-white rounded-full h-1.5 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </>
              ) : (
                <>
                  <div className="w-4 h-4 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600 shrink-0">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold">Play Music</span>
                  <Sparkles className="w-3 h-3 text-rose-400 hidden sm:inline" />
                </>
              )}
            </button>

            {/* Mobile Navigation Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 rounded-full text-slate-700 hover:text-rose-600 hover:bg-rose-50/80 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Card */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 backdrop-blur-2xl bg-white/95 rounded-3xl p-3.5 shadow-2xl shadow-rose-950/15 border border-rose-200/80 animate-fade-in">
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 p-2.5 rounded-2xl hover:bg-rose-50 text-slate-700 hover:text-rose-700 transition-all border border-rose-100/50 hover:border-rose-200"
                >
                  <div className="w-7 h-7 rounded-xl bg-rose-100/70 text-rose-600 flex items-center justify-center shrink-0">
                    <item.icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="truncate font-semibold">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

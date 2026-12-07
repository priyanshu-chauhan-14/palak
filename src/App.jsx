import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BirthdayCake from './components/BirthdayCake';
import LoveStoryTimeline from './components/LoveStoryTimeline';
import PolaroidGallery from './components/PolaroidGallery';
import LoveLetter from './components/LoveLetter';
import LoveJar from './components/LoveJar';
import LoveCoupons from './components/LoveCoupons';
import Footer from './components/Footer';
import FirstMeetChapter from './components/FirstMeetChapter';
import FirstDateChapter from './components/FirstDateChapter';
import ZudioChapter from './components/ZudioChapter';
import JodhpurChapter from './components/JodhpurChapter';
import Chapter5 from './components/Chapter5';
import MyQueenChapter from './components/MyQueenChapter';

export default function App() {
  const [partnerName, setPartnerName] = useState(() => {
    return localStorage.getItem('palak_partner_name') || 'Palak';
  });

  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash === '#chapter-1') return 'chapter-1';
      if (window.location.hash === '#chapter-2') return 'chapter-2';
      if (window.location.hash === '#chapter-3') return 'chapter-3';
      if (window.location.hash === '#chapter-4') return 'chapter-4';
      if (window.location.hash === '#chapter-5') return 'chapter-5';
      if (window.location.hash === '#chapter-6') return 'chapter-6';
    }
    return 'home';
  });

  useEffect(() => {
    localStorage.setItem('palak_partner_name', partnerName);
    document.title = `Happy Birthday, My Beloved ${partnerName}! 💖🎂`;
  }, [partnerName]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#chapter-1') {
        setCurrentView('chapter-1');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (window.location.hash === '#chapter-2') {
        setCurrentView('chapter-2');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (window.location.hash === '#chapter-3') {
        setCurrentView('chapter-3');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (window.location.hash === '#chapter-4') {
        setCurrentView('chapter-4');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (window.location.hash === '#chapter-5') {
        setCurrentView('chapter-5');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (window.location.hash === '#chapter-6') {
        setCurrentView('chapter-6');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenChapter = (chapterId) => {
    if (chapterId === 1) {
      window.location.hash = '#chapter-1';
      setCurrentView('chapter-1');
    } else if (chapterId === 2) {
      window.location.hash = '#chapter-2';
      setCurrentView('chapter-2');
    } else if (chapterId === 3) {
      window.location.hash = '#chapter-3';
      setCurrentView('chapter-3');
    } else if (chapterId === 4) {
      window.location.hash = '#chapter-4';
      setCurrentView('chapter-4');
    } else if (chapterId === 5) {
      window.location.hash = '#chapter-5';
      setCurrentView('chapter-5');
    } else if (chapterId === 6) {
      window.location.hash = '#chapter-6';
      setCurrentView('chapter-6');
    }
  };

  const handleBackToCelebration = () => {
    window.location.hash = '#story';
    setCurrentView('home');
    setTimeout(() => {
      const el = document.getElementById('story');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="relative min-h-screen selection:bg-rose-200 selection:text-rose-900">
      {/* Background Floating Petals & Hearts */}
      <FloatingHearts />

      {/* Top Floating Glass Navigation & Audio Player */}
      <Navbar />

      {currentView === 'chapter-1' ? (
        <main className="relative z-10 pt-16">
          <FirstMeetChapter
            onBack={handleBackToCelebration}
            partnerName={partnerName}
          />
        </main>
      ) : currentView === 'chapter-2' ? (
        <main className="relative z-10 pt-16">
          <FirstDateChapter
            onBack={handleBackToCelebration}
            partnerName={partnerName}
          />
        </main>
      ) : currentView === 'chapter-3' ? (
        <main className="relative z-10 pt-16">
          <ZudioChapter
            onBack={handleBackToCelebration}
            partnerName={partnerName}
          />
        </main>
      ) : currentView === 'chapter-4' ? (
        <main className="relative z-10 pt-16">
          <JodhpurChapter
            onBack={handleBackToCelebration}
            partnerName={partnerName}
          />
        </main>
      ) : currentView === 'chapter-5' ? (
        <main className="relative z-10 pt-16">
          <Chapter5
            onBack={handleBackToCelebration}
            partnerName={partnerName}
          />
        </main>
      ) : currentView === 'chapter-6' ? (
        <main className="relative z-10 pt-16">
          <MyQueenChapter
            onBack={handleBackToCelebration}
            partnerName={partnerName}
          />
        </main>
      ) : (
        <main className="relative z-10">
          {/* Hero Section */}
          <Hero partnerName={partnerName} />

          {/* Interactive Birthday Cake with Blowable Candles */}
          <BirthdayCake partnerName={partnerName} />

          {/* Our Love Story Timeline */}
          <LoveStoryTimeline
            partnerName={partnerName}
            onOpenChapter={handleOpenChapter}
          />

          {/* Polaroid Memory Photo Gallery */}
          <PolaroidGallery partnerName={partnerName} />

          {/* Wax-Sealed Romantic Love Letter */}
          <LoveLetter partnerName={partnerName} />

          {/* 50 Reasons Why I Love You Jar */}
          <LoveJar partnerName={partnerName} />

          {/* Birthday Love Coupons */}
          <LoveCoupons partnerName={partnerName} />
        </main>
      )}

      {/* Romantic Footer */}
      <Footer partnerName={partnerName} />
    </div>
  );
}

import React, { useMemo } from 'react';

export default function FloatingHearts() {
  // Generate random petals/hearts for floating background
  const particles = useMemo(() => {
    const symbols = ['💖', '🌸', '✨', '💕', '🌷', '🤍', '🎀'];
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      symbol: symbols[i % symbols.length],
      left: `${(i * 4.6 + Math.random() * 3) % 96}%`,
      animationDuration: `${12 + (i % 8) * 2.5}s`,
      animationDelay: `${(i * 0.7) % 10}s`,
      fontSize: `${16 + (i % 5) * 6}px`,
      opacity: 0.45 + (i % 4) * 0.12,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-petal select-none"
          style={{
            left: p.left,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            fontSize: p.fontSize,
            opacity: p.opacity,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}

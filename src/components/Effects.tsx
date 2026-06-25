import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const HeartsBackground = ({ active = true }: { active?: boolean }) => {
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; duration: number; delay: number }>>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${(i * 12) + Math.random() * 5}%`,
      duration: Math.random() * 8 + 12, // Much slower: 12 to 20 seconds
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute heart-particle text-[#ff0000]"
          style={{
            left: h.left,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          <Heart size={32} fill="#ff0000" color="#ff0000" strokeWidth={1} />
        </div>
      ))}
    </div>
  );
};

export const BalloonsBackground = () => {
  const [balloons, setBalloons] = useState<Array<{ id: number; left: string; color: string; duration: number; delay: number }>>([]);
  const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1', '#f368e0'];

  useEffect(() => {
    const newBalloons = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${(i * 12) + Math.random() * 5}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 5 + 7,
      delay: Math.random() * 3,
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="absolute balloon-particle"
          style={{
            left: b.left,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <div className="w-12 h-16 rounded-full relative shadow-md" style={{ backgroundColor: b.color }}>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px]" style={{ borderBottomColor: b.color }}></div>
            <div className="absolute -bottom-12 left-1/2 w-px h-12 bg-white/40"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const FairyLights = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-10 opacity-90 overflow-hidden">
      <CornerGarland position="left" />
      <CornerGarland position="right" />
    </div>
  );
};

const CornerGarland = ({ position }: { position: 'left' | 'right' }) => {
  const isLeft = position === 'left';
  return (
    <div className={`absolute top-0 ${isLeft ? 'left-0' : 'right-0'} w-64 h-64 md:w-96 md:h-96 pointer-events-none`}>
      <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d={isLeft ? "M 0,20 Q 50,80 100,0" : "M 0,0 Q 50,80 100,20"} fill="none" stroke="#2a2a2a" strokeWidth="0.5" />
      </svg>
      {Array.from({ length: 9 }).map((_, i) => {
        const t = 0.1 + (i * 0.1);
        const p0 = isLeft ? {x: 0, y: 20} : {x: 0, y: 0};
        const p1 = {x: 50, y: 80};
        const p2 = isLeft ? {x: 100, y: 0} : {x: 100, y: 20};
        
        const x = Math.pow(1-t, 2)*p0.x + 2*(1-t)*t*p1.x + Math.pow(t, 2)*p2.x;
        const y = Math.pow(1-t, 2)*p0.y + 2*(1-t)*t*p1.y + Math.pow(t, 2)*p2.y;

        return (
          <div 
            key={i} 
            className="absolute flex flex-col items-center" 
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -5px)' }}
          >
            <div className="w-[1px] h-2 bg-gray-600"></div>
            <div 
              className="w-2.5 h-3.5 md:w-3 md:h-4 rounded-full bg-yellow-200 twinkle"
              style={{ 
                boxShadow: '0 0 15px 6px rgba(253, 224, 71, 0.8), inset 0 0 4px rgba(255, 255, 255, 0.8)',
                animationDelay: `${Math.random() * 2}s`
              }}
            ></div>
          </div>
        );
      })}
    </div>
  );
};

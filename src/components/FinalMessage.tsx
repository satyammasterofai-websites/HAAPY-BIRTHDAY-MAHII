import React from 'react';
import { motion } from 'motion/react';

export const FinalMessage = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 z-20 relative overflow-hidden">
      
      {/* Red Curtains */}
      <motion.div 
        className="fixed top-0 left-0 w-1/2 h-full z-30 shadow-2xl border-r-[8px] border-[#d4af37]"
        style={{
          background: 'linear-gradient(90deg, #5c0000 0%, #8b0000 40%, #a50000 80%, #5c0000 100%)',
          boxShadow: 'inset -10px 0 30px rgba(0,0,0,0.5)'
        }}
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div 
        className="fixed top-0 right-0 w-1/2 h-full z-30 shadow-2xl border-l-[8px] border-[#d4af37]"
        style={{
          background: 'linear-gradient(270deg, #5c0000 0%, #8b0000 40%, #a50000 80%, #5c0000 100%)',
          boxShadow: 'inset 10px 0 30px rgba(0,0,0,0.5)'
        }}
        initial={{ x: 0 }}
        animate={{ x: '100%' }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
      />

      <motion.div 
        className="max-w-2xl bg-black/40 backdrop-blur-md p-12 rounded-3xl border border-[#d4af37]/40 text-center shadow-[0_0_50px_rgba(212,175,55,0.2)] z-20 mt-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <h1 className="font-serif text-4xl md:text-5xl font-light text-[#d4af37] mb-8 tracking-widest uppercase">MY DEAREST MAHII ✨</h1>
        <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-8"></div>
        <p className="text-xl md:text-2xl leading-relaxed text-gray-200 font-serif italic mb-10 flex flex-wrap justify-center gap-[0.3em]">
          {`"Today isn't just a date on the calendar, it's a celebration of the light you bring into my life. Every moment with you is like a frame from a beautiful movie, and I'm so lucky to be your co-star. May this year be filled with as much magic as you give to everyone around you. 🌹"`.split(' ').map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 + index * 0.2, duration: 0.5 }}
            >
              {word}
            </motion.span>
          ))}
        </p>

        <button
          onClick={onNext}
          className="px-10 py-4 bg-gradient-to-r from-[#d4af37] to-[#b38b22] rounded-full font-bold text-sm tracking-widest uppercase text-black shadow-[0_0_20px_rgba(212,175,55,0.5)] border border-[#fffacd]/50 hover:from-[#b38b22] hover:to-[#d4af37] transition-all hover:scale-105 active:scale-95"
        >
          OUR MEMORIES 📸
        </button>
      </motion.div>
    </div>
  );
};

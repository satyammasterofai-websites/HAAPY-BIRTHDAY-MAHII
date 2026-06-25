import React from 'react';
import { motion } from 'motion/react';

const images = [
  "/gallery/pic1.jpeg",
  "/gallery/pic2.jpeg",
  "/gallery/pic3.jpeg",
  "/gallery/pic4.jpeg",
  "/gallery/pic5.jpeg",
  "/gallery/pic6.jpeg"
];

export const Gallery = ({ onReplay }: { onReplay: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen w-full flex flex-col items-center justify-center p-8 pb-24 z-20 relative"
    >
      <h2 className="font-cursive text-5xl md:text-7xl text-pink-400 mb-12 text-center text-gradient-pink tracking-wider shadow-sm">Moment in time 📸</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {images.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-[#d4af37]/30 flex items-center justify-center bg-black/40"
          >
            <img src={src} alt="Memory" className="w-full h-auto object-contain hover:scale-105 transition-transform duration-700" />
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={onReplay}
        className="mt-16 px-8 py-3 bg-white/10 rounded-full font-bold text-xs tracking-widest uppercase text-white border border-white/20 hover:bg-white/20 transition-colors z-30"
      >
        Replay the Magic ✨
      </motion.button>
    </motion.div>
  );
};

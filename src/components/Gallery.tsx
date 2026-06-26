import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  { src: "/gallery/Pic1.jpeg", tagline: "A beautiful start to our journey together ❤️" },
  { src: "/gallery/pic2.jpeg", tagline: "Those eyes that I can get lost in forever 😍" },
  { src: "/gallery/pic3.jpeg", tagline: "The smile that lights up my whole world ✨" },
  { src: "/gallery/pic4.jpeg", tagline: "Every moment with you is a treasure 🎁" },
  { src: "/gallery/pic5.jpeg", tagline: "My favorite place is right by your side 💑" },
  { src: "/gallery/pic6.jpeg", tagline: "Here's to a lifetime of memories 🥂" }
];

export const Gallery = ({ onReplay }: { onReplay: () => void }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (isInteracting) return;
    
    const interval = setInterval(() => {
      setActiveIndex((current) => current === null ? 0 : (current + 1) % images.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isInteracting]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen w-full flex flex-col items-center justify-center p-8 pb-24 z-20 relative"
    >
      <h2 className="font-cursive text-5xl md:text-7xl text-pink-400 mb-12 text-center text-gradient-pink tracking-wider shadow-sm">Moment in time 📸</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-[#d4af37]/30 flex items-center justify-center bg-black/40 relative cursor-pointer"
            onMouseEnter={() => { setIsInteracting(true); setActiveIndex(i); }}
            onMouseLeave={() => { setIsInteracting(false); setActiveIndex(null); }}
            onClick={() => { setIsInteracting(true); setActiveIndex(activeIndex === i ? null : i); }}
          >
            <img 
              src={img.src} 
              alt="Memory" 
              className={`w-full h-auto object-contain transition-all duration-700 ${activeIndex === i ? 'scale-105 blur-[2px]' : ''}`} 
            />
            <AnimatePresence>
              {activeIndex === i && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 p-6 text-center pointer-events-none"
                >
                  <p className="font-serif text-xl md:text-2xl font-medium text-pink-100 leading-relaxed drop-shadow-md">
                    {img.tagline}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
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

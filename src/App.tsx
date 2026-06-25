import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartsBackground, BalloonsBackground, FairyLights } from './components/Effects';
import { FinalMessage } from './components/FinalMessage';
import { Gallery } from './components/Gallery';

export default function App() {
  const [step, setStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleNext = () => {
    if (step === 5) {
      // Play music
      if (audioRef.current) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
    }
    setStep(s => s + 1);
  };

  const handleReplay = () => {
    setStep(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 overflow-x-hidden ${step >= 4 ? 'bg-[#111111]' : 'bg-[#050505]'} border-4 border-[#ff2d75]/20 relative`}>
      
      {/* Background glow when lights are on */}
      <div 
        className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,200,0.15)_0%,transparent_80%)] pointer-events-none z-0 transition-opacity duration-1000 ${step >= 5 ? 'opacity-100' : 'opacity-0'}`}
      ></div>

      {/* Background Effects */}
      <HeartsBackground active={step === 0} />
      {step >= 5 && step < 9 && <FairyLights />}
      {step >= 7 && <BalloonsBackground />}

      {/* Audio element for music */}
      <audio ref={audioRef} src="/music/our-song.mp3" loop />

      <AnimatePresence mode="wait">
        
        {/* Step 0: Landing */}
        {step === 0 && (
          <motion.div 
            key="step0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen flex flex-col items-center justify-center p-6 z-20 absolute inset-0"
          >
            <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-center mb-12 tracking-wide leading-tight px-4 max-w-full break-words">
              <span className="text-gradient-pink">Happy Birthday, Mahii Bbu</span> 🎉
            </h1>
            <button
              onClick={handleNext}
              className="px-10 py-4 rounded-full bg-pink-600 font-bold text-sm tracking-widest uppercase text-white shadow-[0_0_20px_rgba(255,45,117,0.5)] border border-pink-400/50 hover:bg-pink-500 transition-all hover:scale-105 active:scale-95 z-30"
            >
              OPEN YOUR GIFT 🎁
            </button>
          </motion.div>
        )}

        {/* Popups 1-7 */}
        {step >= 1 && step <= 7 && (
          <motion.div
            key={`popup-${step}`}
            initial={{ opacity: 0, y: 30, scale: 0.95, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: -30, filter: "blur(5px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen flex flex-col items-center justify-center p-6 z-20 absolute inset-0"
          >
            <div className="bg-black/40 backdrop-blur-md border border-pink-500/40 p-12 rounded-3xl text-center max-w-xl w-full shadow-[0_0_50px_rgba(255,45,117,0.2)]">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-pink-100 mb-6 leading-relaxed">
                {step === 1 && "It's Your Special Day 🎂"}
                {step === 2 && "have a look at it Maalkin 👀❤️"}
                {step === 3 && "Ready For your surprise? 🙈"}
                {step === 4 && "Everything looks a bit dark... 🌑"}
                {step === 5 && "It's a bit quiet here... 🎵"}
                {step === 6 && "Let's add some colors! 🎈"}
                {step === 7 && (
                  <div className="flex flex-col gap-4">
                    <span>ALMOST THERE..... 🥺</span>
                    <span className="text-xl text-pink-300">Just one last click...</span>
                  </div>
                )}
              </h2>
              
              <button
                onClick={handleNext}
                className="px-10 py-4 rounded-full bg-pink-600 font-bold text-sm tracking-widest uppercase text-white shadow-[0_0_20px_rgba(255,45,117,0.5)] border border-pink-400/50 hover:bg-pink-500 transition-all hover:scale-105 active:scale-95 z-30"
              >
                {step === 1 && "NEXT ➡️"}
                {step === 2 && "NEXT ➡️"}
                {step === 3 && "LET'S GO 🚀"}
                {step === 4 && "TURN ON LIGHT 💡"}
                {step === 5 && "PLAY MUSIC 🎶"}
                {step === 6 && "FLY BALLOONS 🎈"}
                {step === 7 && "SHOW THE MESSAGE 💌"}
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 8: Final Message */}
        {step === 8 && (
          <motion.div key="step8" exit={{ opacity: 0 }} className="z-30 absolute inset-0">
            <FinalMessage onNext={handleNext} />
          </motion.div>
        )}

        {/* Step 9: Gallery */}
        {step === 9 && (
          <motion.div key="step9" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="z-30 relative">
            <Gallery onReplay={handleReplay} />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

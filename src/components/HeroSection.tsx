"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/content";
import { FaHeart } from "react-icons/fa";

let bgAudio: HTMLAudioElement | null = null;

export default function HeroSection() {
  const [showMusicMsg, setShowMusicMsg] = useState(false);
  const [clickedHearts, setClickedHearts] = useState<Set<number>>(new Set());

  const scrollToNext = () => {
    setShowMusicMsg(true);
    
    if (typeof window !== 'undefined' && !bgAudio) {
      try {
        bgAudio = new Audio('/music/background.mp3');
        bgAudio.loop = true;
        bgAudio.volume = 0;
        bgAudio.play().then(() => {
          let vol = 0;
          const fadeInterval = setInterval(() => {
            if (vol < 0.5) {
              vol += 0.05;
              if (bgAudio) bgAudio.volume = Math.min(vol, 0.5);
            } else {
              clearInterval(fadeInterval);
            }
          }, 200);
        }).catch(e => console.log("Audio playback prevented:", e));
      } catch (e) {}
    }

    setTimeout(() => {
      const nextSection = document.getElementById("live-counter");
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      }
      setTimeout(() => setShowMusicMsg(false), 1000);
    }, 2000); // 2 second delay to read the message
  };

  const handleHeartClick = (index: number) => {
    setClickedHearts(prev => {
      const newSet = new Set(prev);
      newSet.add(index);
      return newSet;
    });
    setTimeout(() => {
      setClickedHearts(prev => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
    }, 3000);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-pink-light to-pink-mid">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300 opacity-30 pointer-events-auto cursor-pointer flex flex-col items-center"
            style={{
              left: `${(i / 15) * 100}%`,
              bottom: "-10%",
              fontSize: `${Math.random() * 30 + 10}px`,
            }}
            animate={{
              y: ["0vh", "-120vh"],
              x: [0, Math.sin(i) * 50, Math.cos(i) * -50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              ease: "linear",
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            onClick={() => handleHeartClick(i)}
            whileHover={{ scale: 1.2, opacity: 0.8 }}
          >
            <FaHeart />
            <AnimatePresence>
              {clickedHearts.has(i) && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.5 }}
                  animate={{ opacity: 1, y: -20, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-full mb-2 whitespace-nowrap bg-white/90 text-pink-500 text-xs font-sans px-3 py-1 rounded-full shadow-lg"
                  style={{ transform: "rotate(0deg)" }} // counteract parent rotation visually if needed, though parent rotation makes this tricky. We'll wrap the heart.
                >
                  {config.hiddenMessages.heart}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="glass-card p-10 md:p-16 max-w-2xl w-11/12 mx-auto text-center z-10 flex flex-col items-center relative"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-4">
          {config.title}
        </h1>
        <p className="text-lg md:text-2xl font-sans text-foreground/80 mb-8">
          {config.hero.subtitle}
        </p>

        <div className="relative">
          <motion.button
            onClick={scrollToNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/50 hover:bg-white/70 border border-white/60 rounded-full text-foreground font-medium shadow-lg backdrop-blur-md transition-colors flex items-center gap-2 relative z-10"
          >
            {config.hero.buttonText}
          </motion.button>

          <AnimatePresence>
            {showMusicMsg && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 60 }}
                exit={{ opacity: 0 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-pink-500 font-sans text-sm bg-white/90 px-4 py-2 rounded-full shadow-lg pointer-events-none"
              >
                🎵 {config.hiddenMessages.music}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

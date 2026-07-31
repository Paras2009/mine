"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { config } from "@/content";
import confetti from "canvas-confetti";
import { FaHeart } from "react-icons/fa";

export default function FinalSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [heartOpened, setHeartOpened] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const bgOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
  const scaleHeart = useTransform(scrollYProgress, [0.7, 1], [0.5, 1]);

  const handleHeartClick = () => {
    if (!heartOpened) {
      setHeartOpened(true);
      triggerFireworks();
    }
  };

  const triggerFireworks = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FFDDAA', '#F8C8DC', '#FFD6E8']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FFDDAA', '#F8C8DC', '#FFD6E8']
      });
    }, 250);
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-[150vh] flex flex-col justify-end">
      
      {/* Darkening Background Overlay */}
      <motion.div 
        className="absolute inset-0 bg-[#1a0f14] z-0 pointer-events-none"
        style={{ opacity: bgOpacity }}
      />

      {/* Stars (Only visible when dark) */}
      <motion.div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" style={{ opacity: bgOpacity }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0, 1, 0.5, 1] }}
            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              boxShadow: "0 0 5px #fff",
            }}
          />
        ))}
      </motion.div>

      {/* Sticky Content Area */}
      <div className="sticky bottom-0 h-screen w-full flex flex-col items-center justify-center z-10 p-4">
        
        <AnimatePresence mode="wait">
          {!heartOpened ? (
            <motion.div
              key="closed-heart"
              style={{ scale: scaleHeart }}
              className="cursor-pointer group flex flex-col items-center"
              onClick={handleHeartClick}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="relative"
              >
                <FaHeart className="text-9xl text-pink-500 drop-shadow-[0_0_40px_rgba(236,72,153,0.8)]" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-white font-sans text-sm tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK ME
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-center flex flex-col items-center text-[#FDEEF5] w-full max-w-4xl px-4"
            >
              <h2 className="text-2xl md:text-4xl font-serif leading-relaxed mb-6 drop-shadow-lg">
                {config.final.message1.split('\n').map((line, i) => (
                  <span key={i} className="block mb-1">{line}</span>
                ))}
                <span className="block mt-2">{config.final.message2}</span>
              </h2>

              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <FaHeart className="text-5xl md:text-6xl text-pink-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-accent text-gold drop-shadow-md mb-6">
                {config.final.message3}
              </h1>

              <p className="text-lg md:text-xl font-serif text-white/80 whitespace-pre-line mb-6">
                {config.final.closing}
              </p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 2, delay: 3 }}
                className="text-xs md:text-sm font-serif tracking-widest text-pink-300/80 max-w-lg mx-auto leading-relaxed border border-pink-500/20 rounded-xl p-4 bg-pink-500/10 backdrop-blur-md shadow-lg"
              >
                I REMEMBER WHAT I SAID IN THAT VOICE NOTE THAT DAY JUST WAS EMBARISSED TO ADMIT IT UNTIL NOW
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 w-full text-center z-20">
        <p className="text-sm font-sans text-white/50 tracking-widest">
          Made with <span className="text-pink-500">❤️</span> For the prettiest girl.
        </p>
      </footer>
    </section>
  );
}
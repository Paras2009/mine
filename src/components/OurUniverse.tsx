"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { config } from "@/content";
import { FaStar } from "react-icons/fa";

// Approximate heart shape points (0-100 percentage)
const starPoints = [
  { id: 0, x: 50, y: 25 }, // Top middle dip
  { id: 1, x: 30, y: 15 }, // Top left
  { id: 2, x: 10, y: 35 }, // Far left
  { id: 3, x: 25, y: 65 }, // Bottom left
  { id: 4, x: 50, y: 90 }, // Bottom point
  { id: 5, x: 75, y: 65 }, // Bottom right
  { id: 6, x: 90, y: 35 }, // Far right
  { id: 7, x: 70, y: 15 }, // Top right
  { id: 8, x: 40, y: 18 }, // Inner left
  { id: 9, x: 60, y: 18 }, // Inner right
];

function ShootingStar() {
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        setKey(prev => prev + 1);
      }
    }, 6000); // Check every 6 seconds if we should shoot a star
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key={key}
        initial={{ x: "-10vw", y: "-10vh", opacity: 0, scale: 0 }}
        animate={{ x: "110vw", y: "110vh", opacity: [0, 1, 1, 0], scale: [0, 1, 0.5, 0] }}
        transition={{ duration: 2, ease: "linear" }}
        className="absolute w-[200px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none z-0 transform -rotate-45"
        style={{ filter: "drop-shadow(0 0 10px white)" }}
      />
    </AnimatePresence>
  );
}

export default function OurUniverse() {
  const [activeStar, setActiveStar] = useState<number | null>(null);
  const [viewedStars, setViewedStars] = useState<Set<number>>(new Set());
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const allViewed = viewedStars.size === config.universe.length;

  // Dim music when in view
  useEffect(() => {
    const audioEl = document.getElementById('bg-music') as HTMLAudioElement;
    if (audioEl) {
      if (isInView) {
        audioEl.volume = Math.max(0.1, audioEl.volume - 0.2); // Soften music
      } else {
        audioEl.volume = Math.min(0.5, audioEl.volume + 0.2); // Restore music
      }
    }
  }, [isInView]);

  const handleStarClick = (index: number) => {
    setActiveStar(index);
    setViewedStars(prev => new Set(prev).add(index));
  };

  return (
    <section ref={sectionRef} id="universe" className="relative w-full min-h-screen bg-[#050510] overflow-hidden py-20 flex flex-col items-center justify-center">
      
      {/* Background Nebula & Stars */}
      <motion.div style={{ opacity: backgroundOpacity }} className="absolute inset-0 pointer-events-none">
        {/* Nebula gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#050510] to-[#050510]"></div>
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-pink-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-900/20 rounded-full blur-[100px]"></div>
        
        {/* Random tiny stars */}
        {Array.from({ length: 150 }).map((_, i) => (
          <div
            key={`bg-star-${i}`}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              opacity: Math.random(),
              animation: `twinkle ${2 + Math.random() * 4}s infinite alternate`,
            }}
          />
        ))}

        {/* The Moon */}
        <div className="absolute top-12 right-12 md:top-24 md:right-24 w-16 h-16 md:w-24 md:h-24 rounded-full bg-yellow-100/80 shadow-[0_0_50px_rgba(255,255,200,0.4)] pointer-events-auto cursor-pointer group">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-[2px]"></div>
          <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-max right-full mr-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
            <p className="text-white font-sans text-sm">{config.hiddenMessages.moon}</p>
          </div>
        </div>

        <ShootingStar />
      </motion.div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Our Universe</h2>
        <p className="text-lg text-pink-200/80 font-sans">
          Click the stars to reveal our dreams.
        </p>
      </div>

      <div className="relative w-full max-w-3xl aspect-square md:aspect-video mx-auto z-10">
        
        {/* Heartbeat Constellation Wrapper */}
        <motion.div 
          className="absolute inset-0 w-full h-full"
          animate={{ scale: [1, 1.03, 1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
        >
          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" preserveAspectRatio="none">
            <motion.path
              d={`M ${starPoints[0].x}% ${starPoints[0].y}% 
                 L ${starPoints[8].x}% ${starPoints[8].y}% 
                 L ${starPoints[1].x}% ${starPoints[1].y}% 
                 L ${starPoints[2].x}% ${starPoints[2].y}% 
                 L ${starPoints[3].x}% ${starPoints[3].y}% 
                 L ${starPoints[4].x}% ${starPoints[4].y}% 
                 L ${starPoints[5].x}% ${starPoints[5].y}% 
                 L ${starPoints[6].x}% ${starPoints[6].y}% 
                 L ${starPoints[7].x}% ${starPoints[7].y}% 
                 L ${starPoints[9].x}% ${starPoints[9].y}% 
                 Z`}
              fill="transparent"
              stroke="rgba(255, 214, 232, 0.4)"
              strokeWidth="1.5"
              strokeDasharray="4,6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 4, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
          </svg>

          {/* Stars */}
          {starPoints.map((point, index) => {
            const isViewed = viewedStars.has(index);
            return (
              <motion.div
                key={point.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
                whileHover={{ scale: 1.5 }}
                onClick={() => handleStarClick(index)}
                animate={allViewed ? {
                  scale: [1, 1.2, 1],
                  color: ["#fff", "#FFD6E8", "#fff"],
                  transition: { repeat: Infinity, duration: 1.5 }
                } : {}}
              >
                <FaStar className={`text-2xl md:text-3xl drop-shadow-[0_0_15px_rgba(255,255,255,1)] ${isViewed ? "text-pink-300" : "text-white"} transition-colors duration-500`} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Active Star Card Modal */}
        <AnimatePresence>
          {activeStar !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 z-30 flex items-center justify-center p-4 pointer-events-none"
            >
              <div 
                className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto" 
                onClick={() => setActiveStar(null)} 
              />
              <motion.div 
                className="glass-card bg-white/10 border-white/20 p-8 md:p-12 max-w-md w-full text-center pointer-events-auto shadow-[0_0_40px_rgba(255,255,255,0.1)] relative rounded-2xl"
                layoutId={`star-${activeStar}`}
              >
                <button 
                  onClick={() => setActiveStar(null)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  ✕
                </button>
                <FaStar className="text-gold text-4xl mx-auto mb-6 drop-shadow-[0_0_15px_rgba(255,221,170,0.8)] animate-pulse" />
                <p className="text-xl md:text-2xl font-serif text-white leading-relaxed">
                  {config.universe[activeStar]}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {allViewed && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="z-10 mt-12 text-center"
          >
            <p className="text-2xl font-serif text-pink-200">Our universe is complete because I have you.</p>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

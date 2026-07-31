"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/content";

export default function OpeningAnimation({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Phase 0: Black screen, stars appear (0-2s)
    // Phase 1: Screen brightens, text 1 appears (2-6s)
    // Phase 2: Fade out text 1 (6-7s)
    // Phase 3: Heartbeat & Title reveal (7-11s)
    // Phase 4: Complete (11s)

    const timers = [
      setTimeout(() => setPhase(1), 2000),
      setTimeout(() => setPhase(2), 6000),
      setTimeout(() => setPhase(3), 7000),
      setTimeout(() => setPhase(4), 11000),
      setTimeout(() => onComplete(), 11500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 4 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-colors duration-[3000ms] ${
            phase === 0 ? "bg-black" : "bg-background"
          }`}
        >
          {/* Stars background */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: phase >= 0 ? [0, 1, 0.5, 1] : 0 }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  boxShadow: "0 0 4px #fff",
                }}
              />
            ))}
          </div>

          {/* Sakura Petals */}
          {phase >= 1 && (
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={`petal-${i}`}
                  initial={{ top: "-10%", left: `${Math.random() * 100}%`, rotate: 0, opacity: 0 }}
                  animate={{
                    top: "110%",
                    left: `${Math.random() * 100}%`,
                    rotate: 360,
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 5 + Math.random() * 5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: Math.random() * 3,
                  }}
                  className="absolute w-3 h-3 bg-pink-300 rounded-bl-full rounded-tr-full shadow-[0_0_10px_rgba(255,192,203,0.8)]"
                />
              ))}
            </div>
          )}

          {/* Phase 1 Text */}
          <AnimatePresence>
            {phase === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="relative z-10 text-center px-4"
              >
                <h2 className="text-3xl md:text-5xl font-accent text-foreground/80 drop-shadow-sm leading-relaxed">
                  {config.opening.text}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase 3 Text (Title Reveal) */}
          <AnimatePresence>
            {phase === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center text-center px-4"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                  className="text-pink-500 text-6xl mb-6 drop-shadow-[0_0_20px_rgba(236,72,153,0.5)]"
                >
                  ❤️
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-serif text-pink-deep mb-4 drop-shadow-md">
                  {config.title.replace(" ❤️", "")}
                </h1>
                <p className="text-2xl md:text-4xl font-accent text-foreground/70">
                  for {config.names.madeFor}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
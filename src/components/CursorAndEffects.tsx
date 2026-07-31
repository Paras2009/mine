"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export default function CursorAndEffects() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    let sparkleId = 0;
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      if (now - lastTime > 40) {
        setSparkles((prev) => [
          ...prev.slice(-12),
          { id: sparkleId++, x: e.clientX, y: e.clientY },
        ]);
        lastTime = now;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
        {/* Custom Heart Cursor */}
        <motion.div
          className="fixed top-0 left-0 text-pink-400 drop-shadow-[0_0_8px_rgba(255,182,193,0.8)] mix-blend-difference hidden md:block pointer-events-none"
          animate={{
            x: mousePos.x - 12,
            y: mousePos.y - 12,
          }}
          transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
        >
          <FaHeart size={24} />
        </motion.div>

        {/* Cursor Sparkles */}
        <AnimatePresence>
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              initial={{ opacity: 0.8, scale: 0, y: 0 }}
              animate={{
                opacity: 0,
                scale: 1.5,
                y: -20,
                x: (Math.random() - 0.5) * 20,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              style={{ left: sparkle.x, top: sparkle.y }}
            />
          ))}
        </AnimatePresence>
      </div>
      <style jsx global>{`
        body {
          cursor: none; /* Hide default cursor */
        }
        a, button, [role="button"], input, select, textarea {
          cursor: none;
        }
        @media (max-width: 768px) {
          body, a, button, [role="button"], input, select, textarea {
            cursor: auto; /* Show default cursor on mobile */
          }
        }
      `}</style>
    </>
  );
}
"use client";

import { useState, useEffect } from "react";
import OpeningAnimation from "@/components/OpeningAnimation";
import HeroSection from "@/components/HeroSection";
import LiveCounter from "@/components/LiveCounter";
import OurUniverse from "@/components/OurUniverse";
import PhotoGallery from "@/components/PhotoGallery";
import MeaningMessage from "@/components/MeaningMessage";
import Reasons from "@/components/Reasons";
import LoveLetter from "@/components/LoveLetter";
import FinalSection from "@/components/FinalSection";
import { motion, AnimatePresence } from "framer-motion";

function AmbientParticles() {

  const [particles, setParticles] = useState<{id: number, x: number, y: number, duration: number, delay: number}[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute w-1.5 h-1.5 bg-pink-200/40 rounded-full blur-[1px]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: ["0vh", "-100vh"],
            x: [0, Math.sin(p.id) * 50, 0],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [showOpening, setShowOpening] = useState(true);

  return (
    <main className="relative min-h-screen bg-background selection:bg-pink-300 selection:text-pink-900">
      
      {showOpening && <OpeningAnimation onComplete={() => setShowOpening(false)} />}
      
      {!showOpening && (
        <div className="opacity-0 animate-fade-in" style={{ animation: "fadeIn 2s forwards" }}>
          <AmbientParticles />
          
          <div className="relative z-10 flex flex-col w-full">
            <HeroSection />
            <LiveCounter />
            <OurUniverse />
            <Reasons />
            <LoveLetter />
            <PhotoGallery />
            <MeaningMessage />
            <FinalSection />
          </div>
        </div>
      )}
      
      <style jsx>{`
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </main>
  );
}

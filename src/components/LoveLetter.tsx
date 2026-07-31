"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/content";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  const fullText = config.letter;

  // Performant typewriter effect
  useEffect(() => {
    if (showLetter) {
      const timeout = setTimeout(() => {
        let i = 0;
        const interval = setInterval(() => {
          setDisplayedText(fullText.substring(0, i + 1));
          i++;
          if (i >= fullText.length) clearInterval(interval);
        }, 30);
        return () => clearInterval(interval);
      }, 1200);
      return () => clearTimeout(timeout);
    } else {
      setDisplayedText("");
    }
  }, [showLetter, fullText]);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => setShowLetter(true), 1200);
    }
  };

  return (
    <section className="relative w-full py-32 bg-pink-light overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      
      <motion.div 
        className="text-center mb-16 z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-4xl md:text-6xl font-serif text-pink-deep">A Letter For You</h2>
        <p className="text-lg text-foreground/70 font-sans mt-4">Click the envelope to open.</p>
      </motion.div>

      {/* Envelope Container */}
      <div 
        className="relative w-80 md:w-96 h-60 cursor-pointer z-20 group"
        onClick={handleOpen}
      >
        {/* Envelope Back */}
        <div className="absolute inset-0 bg-[#F8C8DC] rounded-xl shadow-lg border-2 border-[#f3b5ce]" />
        
        {/* Envelope Paper inside */}
        <motion.div 
          className="absolute left-4 right-4 bg-white rounded-t-xl shadow-inner border border-gray-100 overflow-hidden"
          initial={{ top: "10%", height: "80%" }}
          animate={{ 
            top: showLetter ? "-30%" : "10%", 
            height: showLetter ? "130%" : "80%",
            zIndex: showLetter ? 30 : 10
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
           {showLetter && (
             <div className="w-full h-full opacity-50 bg-[repeating-linear-gradient(transparent,transparent_23px,#e5e7eb_24px)]" />
           )}
        </motion.div>

        {/* Envelope Flap (Top) */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-1/2 origin-top z-20"
          style={{ perspective: 1000 }}
        >
          <motion.div
            className="w-full h-full bg-[#f3b5ce] border-b border-[#e8a3be]"
            style={{ 
              clipPath: "polygon(0 0, 50% 100%, 100% 0)",
              transformOrigin: "top"
            }}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpen ? 180 : 0, zIndex: isOpen ? 5 : 20 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Envelope Front (Left & Right Flaps) */}
        <div 
          className="absolute inset-0 bg-[#FFD6E8] z-10 rounded-xl"
          style={{ clipPath: "polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)" }}
        />

        {/* Wax Seal */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div 
              className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-red-700 rounded-full shadow-md z-30 flex items-center justify-center text-red-900 border-2 border-red-800"
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-accent text-xl text-red-200">P</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expanded Letter Overlay */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          >
            <div className="absolute inset-0 bg-white/30 backdrop-blur-md" onClick={() => setShowLetter(false)} />
            
            <motion.div 
              initial={{ scale: 0.8, y: 100, rotate: -5 }}
              animate={{ 
                scale: 1, 
                y: 0, 
                rotate: 0,
                transition: { duration: 1, type: "spring", bounce: 0.4 }
              }}
              style={{
                animation: "floatPaper 6s ease-in-out infinite"
              }}
              className="relative w-full max-w-2xl bg-[#fdfbf7] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-sm p-8 md:p-12 z-[70] max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setShowLetter(false)}
                className="absolute top-4 right-4 text-foreground/50 hover:text-foreground text-2xl"
              >
                &times;
              </button>

              <div className="w-full h-full bg-[repeating-linear-gradient(transparent,transparent_31px,#e5e7eb_32px)] absolute inset-0 pointer-events-none opacity-40 z-0" />
              
              <div className="relative z-10 font-accent text-2xl md:text-4xl text-foreground/80 leading-relaxed whitespace-pre-wrap min-h-[300px]">
                {displayedText}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes floatPaper {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
      `}</style>
    </section>
  );
}
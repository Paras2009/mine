"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { config } from "@/content";

export default function LiveCounter() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date(config.relationshipStartDate).getTime();

    const updateCounter = () => {
      const now = new Date().getTime();
      const difference = now - startDate;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTime({ days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-20 bg-background overflow-hidden flex flex-col items-center">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center z-10"
      >
        <h3 className="text-xl md:text-3xl font-serif text-pink-400 mb-8">We've been magical for...</h3>
        
        <div className="flex gap-4 md:gap-8 text-foreground/80 font-sans">
          {[
            { label: "Days", value: time.days },
            { label: "Hours", value: time.hours },
            { label: "Minutes", value: time.minutes },
            { label: "Seconds", value: time.seconds }
          ].map((item, i) => (
            <motion.div 
              key={item.label}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="glass-card flex flex-col items-center justify-center w-20 h-24 md:w-32 md:h-36 rounded-2xl"
            >
              <span className="text-3xl md:text-5xl font-serif text-pink-500 mb-1">
                {item.value}
              </span>
              <span className="text-xs md:text-sm uppercase tracking-widest text-foreground/50">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Parallax Clouds Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
         <motion.div 
            className="absolute top-10 left-10 w-32 h-10 bg-white rounded-full blur-2xl"
            animate={{ x: [0, 100, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         />
         <motion.div 
            className="absolute bottom-10 right-20 w-48 h-16 bg-pink-100 rounded-full blur-2xl"
            animate={{ x: [0, -150, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
         />
      </div>

    </section>
  );
}
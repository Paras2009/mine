"use client";

import { motion } from "framer-motion";

export default function MeaningMessage() {
  return (
    <section className="relative w-full py-24 md:py-32 px-6 flex flex-col items-center justify-center overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] bg-pink-300/20 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        {/* Top small accent */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <span className="text-pink-400 text-sm tracking-[0.3em] uppercase font-medium">To My Everything</span>
        </motion.div>

        {/* Main message */}
        <p className="text-2xl md:text-4xl lg:text-5xl font-serif text-foreground leading-relaxed md:leading-tight mb-8">
          &ldquo;You are not just my favorite memory, <br className="hidden md:block" />
          <span className="text-pink-500 italic font-light">you are the most beautiful part of my every day.</span>&rdquo;
        </p>
        
        {/* Secondary text */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-foreground/70 text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed"
        >
          Having you in my life is the greatest blessing I could ever ask for. 
          You make the mundane feel magical, and I love you more than words could ever possibly say.
        </motion.p>
        
        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-pink-300 to-transparent mx-auto mt-12 origin-center"
        />
      </motion.div>
    </section>
  );
}

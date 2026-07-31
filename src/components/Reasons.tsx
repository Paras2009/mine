"use client";

import { motion } from "framer-motion";
import { config } from "@/content";
import { FaHeart } from "react-icons/fa";

export default function Reasons() {
  return (
    <section className="relative w-full py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl md:text-6xl font-serif text-pink-deep">50 Reasons</h2>
          <p className="text-lg text-foreground/70 font-sans mt-4">Why I love you more every single day.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {config.reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 flex flex-col items-center text-center group cursor-default relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 10) * 0.05 }}
              animate={{
                y: [0, -5 + Math.random() * -5, 0],
              }}
              whileHover={{ scale: 1.05 }}
              style={{
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              <div className="absolute inset-0 bg-pink-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <FaHeart className="text-pink-300 text-3xl mb-4 group-hover:text-pink-500 group-hover:scale-110 transition-all duration-300 drop-shadow-sm" />
              
              <p className="font-sans text-foreground/80 group-hover:text-foreground relative z-10">
                {reason}
              </p>
              
              <div className="absolute -bottom-4 -right-4 text-6xl text-pink-200/20 font-serif font-bold italic select-none pointer-events-none group-hover:text-pink-300/30 transition-colors">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}
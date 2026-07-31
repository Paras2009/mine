"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/content";
import { FaHeart } from "react-icons/fa";

export default function PhotoGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="relative w-full py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl md:text-6xl font-serif text-pink-deep">Memories</h2>
          <p className="text-lg text-foreground/70 font-sans mt-4">A glimpse into our beautiful moments.</p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {config.gallery.map((image, index) => (
            <motion.div
              key={index}
              className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(image)}
            >
              <img 
                src={image} 
                alt={`Memory ${index + 1}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-pink-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-white font-serif text-lg md:text-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 drop-shadow-md"
                >
                  {config.galleryCaptions?.[index] || "A beautiful memory."}
                </motion.p>
              </div>
            </motion.div>
          ))}

          {/* Locked Future Memory Frame */}
          <motion.div
            className="break-inside-avoid rounded-2xl overflow-hidden relative group bg-foreground/5 border-2 border-dashed border-foreground/20 flex flex-col items-center justify-center p-8 min-h-[350px] transition-all hover:bg-foreground/10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <motion.div 
              className="text-6xl mb-6 opacity-60 filter grayscale"
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              🔒
            </motion.div>
            <p className="text-center font-serif text-foreground/60 text-xl leading-relaxed">
              Hoping to create many more beautiful memories with you...
            </p>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-auto"
          >
            {/* Backdrop Blur */}
            <div 
              className="absolute inset-0 bg-white/20 backdrop-blur-xl" 
              onClick={() => setSelectedImage(null)} 
            />
            
            {/* Floating Hearts in Modal */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                  key={`modal-heart-${i}`}
                  className="absolute text-pink-400 opacity-60"
                  style={{
                    left: `${Math.random() * 100}%`,
                    bottom: "-10%",
                    fontSize: `${Math.random() * 20 + 10}px`,
                  }}
                  animate={{
                    y: ["0vh", "-120vh"],
                    x: [0, Math.sin(i) * 50, Math.cos(i) * -50, 0],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 5 + Math.random() * 5,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  <FaHeart />
                </motion.div>
              ))}
            </div>

            {/* Enlarged Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-full flex items-center justify-center z-10"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-pink-200 text-4xl drop-shadow-md z-20"
              >
                &times;
              </button>
              <img 
                src={selectedImage} 
                alt="Enlarged Memory" 
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-[0_0_50px_rgba(248,200,220,0.6)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

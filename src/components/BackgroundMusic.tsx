"use client";

import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import { motion } from "framer-motion";
import { FaPlay, FaPause, FaMusic } from "react-icons/fa";

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    // Initialize Howler
    soundRef.current = new Howl({
      src: ["/music/song.mp3"], // Ensure a file exists here or provide instructions
      loop: true,
      volume: 0.5,
      onload: () => setIsLoaded(true),
      onloaderror: () => {
        console.warn("Music file not found at /music/song.mp3");
      }
    });

    return () => {
      soundRef.current?.unload();
    };
  }, []);

  const togglePlay = () => {
    if (!soundRef.current) return;

    if (isPlaying) {
      soundRef.current.pause();
    } else {
      soundRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-white/50 backdrop-blur-md border border-pink-200 shadow-lg flex items-center justify-center text-pink-500 hover:bg-white hover:scale-110 transition-all group"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring" }}
      aria-label="Toggle Background Music"
    >
      <div className="absolute inset-0 rounded-full border border-pink-300 animate-ping opacity-20 pointer-events-none" />
      
      {isPlaying ? (
        <FaPause className="text-xl drop-shadow-sm" />
      ) : (
        <FaMusic className="text-xl drop-shadow-sm group-hover:hidden" />
      )}
      {!isPlaying && (
        <FaPlay className="text-xl drop-shadow-sm hidden group-hover:block ml-1" />
      )}
    </motion.button>
  );
}

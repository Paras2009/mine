"use client";

import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import { motion } from "framer-motion";
import { FaPlay, FaPause, FaMusic } from "react-icons/fa";

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const heroSoundRef = useRef<Howl | null>(null);
  const bgmSoundRef = useRef<Howl | null>(null);
  const activeTrackRef = useRef<'hero' | 'bgm'>('hero');
  const hasStartedRef = useRef(false);

  useEffect(() => {
    // Initialize Hero Song (plays on first page)
    heroSoundRef.current = new Howl({
      src: ["/music/song.dat"], 
      format: ["mp3"],
      loop: true,
      volume: 0.5,
      html5: true
    });

    // Initialize General BGM (plays on rest of site)
    bgmSoundRef.current = new Howl({
      src: ["/music/bgm.dat"], 
      format: ["mp3"],
      loop: true,
      volume: 0, // Starts silent
      html5: true
    });

    const handlePlayEvent = () => {
      if (!hasStartedRef.current) {
        hasStartedRef.current = true;
        heroSoundRef.current?.play();
        bgmSoundRef.current?.play();
        setIsPlaying(true);
      }
    };

    const handleScroll = () => {
      if (!hasStartedRef.current) return;
      
      const isPastHero = window.scrollY > window.innerHeight * 0.7;

      if (isPastHero && activeTrackRef.current === 'hero') {
        activeTrackRef.current = 'bgm';
        heroSoundRef.current?.fade(0.5, 0, 1500);
        bgmSoundRef.current?.fade(0, 0.5, 1500);
      } else if (!isPastHero && activeTrackRef.current === 'bgm') {
        activeTrackRef.current = 'hero';
        bgmSoundRef.current?.fade(0.5, 0, 1500);
        heroSoundRef.current?.fade(0, 0.5, 1500);
      }
    };

    window.addEventListener("play-bg-music", handlePlayEvent);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("play-bg-music", handlePlayEvent);
      window.removeEventListener("scroll", handleScroll);
      heroSoundRef.current?.unload();
      bgmSoundRef.current?.unload();
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      heroSoundRef.current?.pause();
      bgmSoundRef.current?.pause();
    } else {
      if (!hasStartedRef.current) hasStartedRef.current = true;
      heroSoundRef.current?.play();
      bgmSoundRef.current?.play();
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

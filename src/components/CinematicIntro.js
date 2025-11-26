import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

function CinematicIntro({ onFinish }) {
  const audioRef = useRef(null);

  useEffect(() => {
    // ✅ Try to play audio immediately (desktop autoplay)
    if (audioRef.current) {
      audioRef.current.volume = 1; // FULL VOLUME
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked — will play on first click/tap");
      });
    }

    // ✅ Auto-finish intro
    const timer = setTimeout(() => onFinish(), 4200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  useEffect(() => {
    // ✅ Mobile unlock: play audio when user interacts once
    const unlockAudio = () => {
      if (audioRef.current) {
        audioRef.current.play();
      }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);
    window.addEventListener("touchstart", unlockAudio);

    return () => {
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, []);

  return (
    <AnimatePresence>
      {/* ✅ AUDIO FILE (Place your file in public/audio/) */}
      <audio ref={audioRef} src="/audio/mafia-theme.mp3" />

      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1.05 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="fixed inset-0 bg-black flex items-center justify-center z-[9999] overflow-hidden"
      >
        {/* 🌫 SMOKE CLOUD */}
        <motion.div
          initial={{ opacity: 0.04, scale: 1 }}
          animate={{ opacity: 0.18, scale: 1.7, rotate: 4 }}
          transition={{ duration: 3.4, ease: "easeOut" }}
          className="absolute w-[900px] h-[900px] rounded-full blur-[150px] bg-white/10"
        />

        {/* 📽 FILM GRAIN */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-soft-light"
          style={{
            backgroundImage: `url(${process.env.PUBLIC_URL}/grain.png)`,
            backgroundSize: "cover",
            backgroundRepeat: "repeat",
          }}
        />

        {/* ⚡ WHITE FLASH */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 0.22, delay: 1.1 }}
          className="absolute inset-0 bg-white/30"
        />

        {/* 🎥 CAMERA SHAKE */}
        <motion.div
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={{
            x: [0, -4, 3, -2, 0],
            y: [0, 3, -2, 2, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{ delay: 1.1, duration: 0.32 }}
          className="absolute"
        >
          {/* 🖤 MONO TITLE */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold uppercase tracking-[0.22em] flex text-white"
            style={{ textShadow: "0 0 28px rgba(255,255,255,0.35)" }}
          >
            {"MPRENUER".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.25 + i * 0.07,
                  duration: 0.38,
                  ease: "easeOut",
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </motion.div>

        {/* 🖤 TAGLINE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ delay: 2.2, duration: 0.9 }}
          className="absolute bottom-14 text-[10px] tracking-[0.32em] text-gray-300"
        >
          BUILD IN SILENCE
        </motion.p>

        {/* ⚡ GLITCH */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.18, 0] }}
          transition={{ delay: 2.9, duration: 0.22 }}
          className="absolute inset-0 bg-white/15 mix-blend-overlay"
          style={{ animation: "glitch 0.18s steps(2) 1" }}
        />

        <style>{`
          @keyframes glitch {
            0% { transform: translate(2px, -2px); }
            50% { transform: translate(-3px, 2px); }
            100% { transform: translate(0, 0); }
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
}

export default CinematicIntro;

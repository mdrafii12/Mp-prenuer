// ✅ src/GlobalAudio.js
import React, { createContext, useRef, useState, useEffect } from "react";

export const AudioContext = createContext();

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  const enableAudio = () => {
    if (audioRef.current) {
      audioRef.current.volume = 1;
      audioRef.current.loop = true;

      audioRef.current.play().catch(() => {});
      setEnabled(true);
    }
  };

  const toggleAudio = () => {
    if (!enabled) {
      enableAudio();
      return;
    }

    if (audioRef.current.paused) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  return (
    <AudioContext.Provider value={{ enabled, enableAudio, toggleAudio }}>
      {/* ✅ Hidden global audio */}
      <audio ref={audioRef} src="/audio/mafia-theme.mp3" preload="auto" />
      {children}
    </AudioContext.Provider>
  );
}

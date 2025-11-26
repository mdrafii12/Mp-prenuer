import React, { useEffect, useRef, useState } from "react";

function SoundButton() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Create audio element pointing to public audio file
    audioRef.current = new Audio(process.env.PUBLIC_URL + "/audio/mafia-theme.mp3");
    audioRef.current.loop = true;

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = async () => {
    if (!audioRef.current) return;

    try {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        await audioRef.current.play();
        setPlaying(true);
      }
    } catch (err) {
      // play may fail due to browser autoplay policies
      console.warn("Playback failed:", err);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={playing}
      className="fixed top-6 right-6 z-50 bg-white/5 hover:bg-white/10 text-white px-3 py-2 rounded-lg backdrop-blur-sm border border-white/10"
      title={playing ? "Mute" : "Play theme"}
    >
      {playing ? "🔊" : "🔈"}
    </button>
  );
}

export default SoundButton;

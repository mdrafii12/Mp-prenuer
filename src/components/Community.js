import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useAutoPageScroll from "../hooks/useAutoPageScroll";

gsap.registerPlugin(ScrollTrigger);

function Community() {
  const titleRef = useRef(null);
  const chatRef = useRef(null);
  const [messages, setMessages] = useState([
    { from: "other", text: "Welcome to the M-Prenuer Community 👋" },
    { from: "other", text: "Connect, learn and share your journey." },
  ]);
  const [input, setInput] = useState("");
  useAutoPageScroll("/Messages");

  useLayoutEffect(() => {
    // Parallax Title
    gsap.to(titleRef.current, {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Fade in chat container
    gsap.from(chatRef.current, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "me", text: input }]);
    setInput("");

    // Auto-scroll to bottom
    setTimeout(() => {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }, 100);
  };

  return (
    <div className="min-h-screen bg-black text-white px-8 md:px-24 py-32 space-y-24 overflow-scroll snap-y snap-mandatory">

      {/* HEADER */}
      <div className="space-y-4">
        <p className="uppercase text-[11px] tracking-[0.3em] text-gray-500">
          Community
        </p>

        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.9]"
        >
          Talk. Share.
          <br className="hidden md:block" /> Grow Together.
        </h1>

        <p className="text-gray-400 text-sm md:text-lg max-w-xl">
          A focused space to chat with learners, builders, and creators.
        </p>
      </div>

      {/* CHAT PANEL */}
      <div
        ref={chatRef}
        className="h-[60vh] md:h-[65vh] bg-black/40 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 overflow-y-auto space-y-4"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.from === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 max-w-xs text-sm rounded-xl ${
                msg.from === "me"
                  ? "bg-white text-black rounded-br-none"
                  : "bg-gray-800 text-gray-200 rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT BAR */}
      <div className="flex gap-3 bg-black/60 backdrop-blur-xl border border-gray-800 rounded-xl p-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 bg-transparent outline-none text-sm text-gray-300"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 text-sm bg-white text-black rounded-md hover:bg-gray-200 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Community;

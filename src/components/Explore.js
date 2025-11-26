import React, { useState, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";
import useAutoPageScroll from "../hooks/useAutoPageScroll";

gsap.registerPlugin(ScrollTrigger);

function Explore() {
  const [activeTab, setActiveTab] = useState("videos");
  const [activeResourceTab, setActiveResourceTab] = useState("educational");
  const [uploadType, setUploadType] = useState("video");

  const cardsRef = useRef([]);
  const titleRef = useRef(null);
  useAutoPageScroll("/Connections");

  // Reset refs
  cardsRef.current = [];

  // 🎬 Animations
  useLayoutEffect(() => {
    const validCards = cardsRef.current.filter(Boolean);

    // Title parallax
    if (titleRef.current) {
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
    }

    // Cards reveal
    if (validCards.length > 0) {
      gsap.from(validCards, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: validCards[0],
          start: "top 85%",
        },
      });
    }
  }, [activeTab, activeResourceTab]);

  return (
    <div className="
      w-full 
      md:flex-1 
      min-h-screen 
      bg-black text-white 
      px-8 md:px-24 
      py-32 
      space-y-24 
      overflow-y-auto 
      overflow-x-hidden
    ">

      {/* HEADER */}
      <div className="space-y-4 text-center">
        <p className="uppercase text-[11px] tracking-[0.3em] text-gray-500">
          Explore
        </p>

        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.9]"
        >
          Discover. Learn.
          <br className="hidden md:block" /> Build Your Edge.
        </h1>

        <p className="text-gray-400 text-sm md:text-lg max-w-xl mx-auto">
          Videos, resources and curated learning paths.
        </p>

        {/* MAGNETIC BUTTON */}
        <div className="flex justify-center pt-4">
          <Magnetic>
            <button className="hover-target px-6 py-2 bg-white text-black rounded-md">
              Explore More
            </button>
          </Magnetic>
        </div>
      </div>

      {/* MAIN TABS */}
      <div className="flex justify-center gap-10 border-b border-gray-800 pb-6 mb-8">
        {["videos", "resources", "upload"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`uppercase tracking-wide text-sm pb-1 transition-all duration-300 ${
              activeTab === tab
                ? "border-b-2 border-white text-white"
                : "text-gray-500 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* =================== VIDEOS =================== */}
      {activeTab === "videos" && (
        <div>
          <p className="text-gray-400 mb-6 text-center">
            Curated videos to help you grow.
          </p>

          <div className="grid gap-10 md:grid-cols-3 pt-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="
                  group cursor-pointer 
                  rounded-2xl overflow-hidden 
                  border border-white/10 
                  bg-white/5 backdrop-blur-md 
                  hover:bg-white/10 hover:scale-[1.04] 
                  transition-all duration-500
                "
              >
                <div className="aspect-video bg-gray-900 group-hover:scale-105 transition-transform duration-500" />
                <div className="p-6 space-y-2">
                  <h3 className="font-semibold text-lg">Sample Video {i}</h3>
                  <p className="text-xs text-gray-500">Short educational clip.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================== RESOURCES =================== */}
      {activeTab === "resources" && (
        <div>
          <p className="text-gray-400 text-center mb-6">
            Courses across education and business.
          </p>

          {/* SUB TABS */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveResourceTab("educational")}
              className={`px-5 py-2 rounded-full text-xs border transition-all ${
                activeResourceTab === "educational"
                  ? "bg-white text-black"
                  : "border-gray-700 text-gray-400 hover:text-white"
              }`}
            >
              Educational
            </button>
            <button
              onClick={() => setActiveResourceTab("business")}
              className={`px-5 py-2 rounded-full text-xs border transition-all ${
                activeResourceTab === "business"
                  ? "bg-white text-black"
                  : "border-gray-700 text-gray-400 hover:text-white"
              }`}
            >
              Business
            </button>
          </div>

          {/* EDUCATIONAL */}
          {activeResourceTab === "educational" && (
            <div className="grid gap-10 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  ref={(el) => (cardsRef.current[`edu-${i}`] = el)}
                  className="
                    rounded-2xl p-6 
                    border border-white/10 
                    bg-white/5 hover:bg-white/10 
                    hover:scale-[1.04] transition-all duration-500
                  "
                >
                  <h3 className="text-lg font-semibold mb-2">Intro Course {i}</h3>
                  <p className="text-xs text-gray-500 mb-2">
                    Beginner-friendly learning path.
                  </p>
                  <p className="text-[11px] text-gray-600">Level: Beginner</p>
                </div>
              ))}
            </div>
          )}

          {/* BUSINESS */}
          {activeResourceTab === "business" && (
            <div className="grid gap-10 md:grid-cols-3">
              {["Marketing Basics", "Sales & Communication", "Startup Fundamentals"].map(
                (topic, idx) => (
                  <div
                    key={topic}
                    ref={(el) => (cardsRef.current[`biz-${idx}`] = el)}
                    className="
                      rounded-2xl p-6 
                      border border-white/10 
                      bg-white/5 hover:bg-white/10 
                      hover:scale-[1.04] transition-all duration-500
                    "
                  >
                    <h3 className="text-lg font-semibold mb-2">{topic}</h3>
                    <p className="text-xs text-gray-500 mb-2">
                      Short structured lessons.
                    </p>
                    <p className="text-[11px] text-gray-600">
                      Level: {idx === 0 ? "Beginner" : "Intermediate"}
                    </p>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* =================== UPLOAD =================== */}
      {activeTab === "upload" && (
        <div className="max-w-xl mx-auto space-y-6 pt-10">
          <p className="text-gray-400 text-center">
            Share value — upload a video or resource.
          </p>

          {/* TYPE SELECT */}
          <div className="flex justify-center gap-6 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="uploadType"
                checked={uploadType === "video"}
                onChange={() => setUploadType("video")}
              />
              <span>Video</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="uploadType"
                checked={uploadType === "resource"}
                onChange={() => setUploadType("resource")}
              />
              <span>Resource</span>
            </label>
          </div>

          {/* FORM */}
          <form className="space-y-5">
            <div>
              <label className="block mb-1 text-gray-400">
                {uploadType === "video" ? "Video title" : "Resource title"}
              </label>
              <input
                type="text"
                className="w-full bg-black border border-gray-800 rounded-md px-3 py-2"
                placeholder="Enter a short title"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-400">Short description</label>
              <textarea
                className="w-full bg-black border border-gray-800 rounded-md px-3 py-2 h-24 resize-none"
                placeholder="What will someone learn?"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-400">
                {uploadType === "video" ? "Video file" : "File / Link"}
              </label>
              <input
                type="file"
                className="w-full text-sm text-gray-400 file:bg-gray-800 file:border-0 file:px-3 file:py-2 file:rounded-md"
              />
            </div>

            <button
              type="button"
              className="w-full mt-6 px-6 py-3 bg-white text-black rounded-md hover:bg-gray-200 transition"
            >
              Upload (UI only)
            </button>
          </form>
        </div>
      )}

    </div>
  );
}

export default Explore;

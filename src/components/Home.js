import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SoundButton from "./SoundButton";
import CreateModal from "./CreateModal";
import useAutoPageScroll from "../hooks/useAutoPageScroll";
gsap.registerPlugin(ScrollTrigger);

function Home() {
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const tagRef = useRef(null);
  useAutoPageScroll("/Explore");

  const [openCreate, setOpenCreate] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // ⭐ HERO FADE-IN
      tl.from(tagRef.current, {
        y: 15,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          titleRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          subtitleRef.current,
          {
            y: 25,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.4"
        );

      // ⭐ FIXED PARALLAX (Hero stays longer)
      gsap.to([titleRef.current, subtitleRef.current, tagRef.current], {
        yPercent: -10, // reduced from -20
        opacity: 0.85, // keeps visibility
        ease: "none",
        scrollTrigger: {
          trigger: sectionsRef.current[0],
          start: "top top",
          end: "bottom top+=200", // extends hero lifespan
          scrub: true,
        },
      });

      // ⭐ SECTION REVEALS
      sectionsRef.current.forEach((section, i) => {
        if (!section || i === 0) return;
        gsap.from(section, {
          opacity: 0,
          y: 50,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="
        relative
        w-full md:w-[calc(100vw-6rem)]
        min-h-screen
        bg-black text-white
        snap-y snap-mandatory
        overflow-y-scroll overflow-x-hidden
      "
    >
      {/* SOUND BUTTON */}
      <SoundButton />

      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-[0.8]"
        src="/videos/mafia-bg.mp4"
      />

      {/* DARK OVERLAYS */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/95 pointer-events-none" />
      <div className="absolute inset-0 [box-shadow:0_0_160px_100px_rgba(0,0,0,0.9)_inset] pointer-events-none" />

      {/* =================== HERO =================== */}
      <section
        ref={(el) => (sectionsRef.current[0] = el)}
        className="relative h-[115vh] snap-start flex flex-col justify-center px-8 md:px-20"
      >
        <div className="max-w-6xl space-y-8">
          <p
            ref={tagRef}
            className="uppercase text-[11px] tracking-[0.28em] text-gray-500"
          >
            M-PRENUER / STUDIO
          </p>

          <h1
            ref={titleRef}
            className="
              font-extrabold
              text-5xl sm:text-6xl md:text-[5.2rem] lg:text-[6.2rem]
              tracking-tight leading-[0.92]
            "
          >
            Learn. Build.
            <br className="hidden md:block" /> Connect. Dominate.
          </h1>

          <p
            ref={subtitleRef}
            className="text-sm md:text-lg text-gray-300 max-w-xl"
          >
            A focused environment where students, founders and creators evolve
            from <span className="text-white">ideas</span> to{" "}
            <span className="text-white">execution</span> — silently building
            their own empire.
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.24em] text-gray-500">
          SCROLL TO ENTER
        </div>
      </section>

      {/* =================== SECTION 2 =================== */}
      <section
        ref={(el) => (sectionsRef.current[1] = el)}
        className="relative h-screen snap-start flex items-center px-8 md:px-20"
      >
        <div className="max-w-3xl space-y-6">
          <p className="uppercase text-[11px] tracking-[0.28em] text-gray-500">
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            What is M-Prenuer?
          </h2>
          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
            A curated space for ambitious underdogs — focused on learning,
            building, and transforming raw ideas into powerful outcomes.
          </p>
        </div>
      </section>

      {/* =================== SECTION 3 =================== */}
      <section
        ref={(el) => (sectionsRef.current[2] = el)}
        className="relative h-screen snap-start flex items-center px-8 md:px-20"
      >
        <div className="max-w-3xl space-y-6">
          <p className="uppercase text-[11px] tracking-[0.28em] text-gray-500">
            Vision
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            From noise to execution.
          </h2>
          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
            Cutting away distractions and creating a path where learning leads
            to real opportunities.
          </p>
        </div>
      </section>

      {/* =================== SECTION 4 =================== */}
      <section
        ref={(el) => (sectionsRef.current[3] = el)}
        className="relative h-screen snap-start flex items-center px-8 md:px-20"
      >
        <div className="max-w-3xl space-y-6">
          <p className="uppercase text-[11px] tracking-[0.28em] text-gray-500">
            Next
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Where experiments become experience.
          </h2>
          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
            Build. Share. Connect. Execute.
          </p>
        </div>
      </section>

      {/* 🎥 Floating Create Button */}
      <button
        onClick={() => setOpenCreate(true)}
        className="
          fixed bottom-6 right-6
          bg-red-600 hover:bg-red-700
          text-white
          w-16 h-16
          rounded-full flex items-center justify-center
          text-3xl shadow-[0_8px_25px_rgba(0,0,0,0.5)]
          hover:scale-105 transition-all z-50
        "
      >
        🎥
      </button>

      {/* Modal */}
      <CreateModal isOpen={openCreate} onClose={() => setOpenCreate(false)} />
    </div>
  );
}

export default Home;

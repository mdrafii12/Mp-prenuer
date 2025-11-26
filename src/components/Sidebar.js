import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { FiHome, FiSearch, FiUsers, FiLayers, FiMessageCircle, FiUser, FiLogOut } from "react-icons/fi";
import { gsap } from "gsap";

/**
 * Wonjyou-style Sidebar (A - exact style)
 *
 * - Thin left fixed bar (6rem)
 * - Video logo at top (uses local uploaded file path)
 * - Vertical icons with GSAP hover expansion
 * - Rotated CTA at bottom
 *
 * Notes:
 * - Replace video src with hosted URL for production.
 * - Ensure Tailwind is configured for classes used.
 */

const videoLogoSrc = "/mnt/data/Won J You Studios _ Design Coaching & Mentorship - Google Chrome 2025-11-25 14-53-33.mp4";

const navItems = [
  { path: "/", icon: <FiHome size={18} />, label: "Home" },
  { path: "/explore", icon: <FiSearch size={18} />, label: "Explore" },
  { path: "/connections", icon: <FiUsers size={18} />, label: "Connections" },
  { path: "/community", icon: <FiLayers size={18} />, label: "Community" },
  { path: "/chat", icon: <FiMessageCircle size={18} />, label: "Messages" },
  { path: "/profile", icon: <FiUser size={18} />, label: "Profile" },
];

export default function Sidebar({ currentUser }) {
  const location = useLocation();
  const [open, setOpen] = useState(false); // mobile
  const itemRefs = useRef([]);
  const labelRefs = useRef([]);
  const ctaRef = useRef(null);

  // ensure refs arrays reset
  itemRefs.current = [];
  labelRefs.current = [];

  useEffect(() => {
    // GSAP interactions: subtle scale on hover and label slide
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const label = labelRefs.current[i];
      // initial state for label
      gsap.set(label, { x: -10, autoAlpha: 0, transformOrigin: "left center" });

      const enter = () => {
        gsap.to(el, { scale: 1.06, duration: 0.22, ease: "power2.out" });
        gsap.to(label, { x: 0, autoAlpha: 1, duration: 0.28, ease: "power3.out" });
      };
      const leave = () => {
        gsap.to(el, { scale: 1, duration: 0.22, ease: "power2.out" });
        gsap.to(label, { x: -10, autoAlpha: 0, duration: 0.22, ease: "power2.in" });
      };

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      // cleanup
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    });

    // animate CTA slight bounce loop
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { y: 0 },
        { y: -4, repeat: -1, yoyo: true, duration: 1.6, ease: "sine.inOut", delay: 0.6 }
      );
    }
  }, []);

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col items-center w-24 h-screen fixed left-0 top-0 border-r border-white/6 bg-black z-50 py-8">
        {/* VIDEO LOGO */}
        <div className="w-12 h-12 mb-10 rounded-full overflow-hidden relative">
          <video
            src={videoLogoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* NAV ITEMS */}
        <nav className="flex-1 flex flex-col items-center gap-6">
          {navItems.map((item, i) => {
            const active = location.pathname === item.path;
            return (
              <div
                key={item.path}
                ref={(el) => (itemRefs.current[i] = el)}
                className={`w-full flex items-center justify-center relative`}
              >
                <Link
                  to={item.path}
                  className={`flex items-center justify-center w-12 h-12 rounded-lg transition-all ${
                    active ? "text-white" : "text-gray-400"
                  }`}
                >
                  {item.icon}
                </Link>

                {/* floating label that appears on hover */}
                <div
                  ref={(el) => (labelRefs.current[i] = el)}
                  className="absolute left-[90%] -translate-x-full whitespace-nowrap px-3 py-1 rounded-md bg-white text-black text-xs font-medium shadow-lg pointer-events-none"
                  aria-hidden
                >
                  {item.label}
                </div>
              </div>
            );
          })}
        </nav>

        {/* BOTTOM CTA (rotated) */}
        <div className="mt-auto mb-6 relative">
          <div className="origin-bottom-left transform -rotate-90">
            <a
              href="/connections"
              ref={ctaRef}
              className="inline-block px-4 py-2 rounded-md bg-red-600 text-white font-semibold tracking-wide shadow-[0_8px_30px_rgba(255,0,0,0.12)] hover:bg-red-700 transition"
              style={{ letterSpacing: "0.12em" }}
            >
              LET'S CONNECT →
            </a>
          </div>
        </div>
      </aside>

      {/* MOBILE MENU BUTTON */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setOpen(true)}
          className="text-white text-2xl bg-black/40 p-2 rounded-md"
        >
          ☰
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-black/95 z-50 flex">
          <div className="w-3/4 max-w-xs bg-black p-6">
            <button className="text-white text-2xl self-end mb-6" onClick={() => setOpen(false)}>
              ✖
            </button>

            <div className="mb-6">
              <div className="w-14 h-14 rounded-full overflow-hidden mb-2">
                <video
                  src={videoLogoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-white font-bold text-lg">M-PRENUER</div>
            </div>

            <ul className="space-y-4">
              {navItems.map((n) => (
                <li key={n.path}>
                  <Link to={n.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-gray-300 hover:text-white">
                    <span className="text-xl">{n.icon}</span>
                    <span>{n.label}</span>
                  </Link>
                </li>
              ))}

              {!auth.currentUser && (
                <li>
                  <Link to="/login" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">Login</Link>
                </li>
              )}

              {auth.currentUser && (
                <li>
                  <button onClick={() => { signOut(auth); setOpen(false); }} className="text-gray-300 hover:text-white">Logout</button>
                </li>
              )}
            </ul>
          </div>

          <div className="flex-1" onClick={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}

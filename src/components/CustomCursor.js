import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function CustomCursor() {
  const cursorRef = useRef(null);
  useEffect(() => {
  const hoverItems = document.querySelectorAll(".hover-target");

  hoverItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      gsap.to(cursorRef.current, {
        scale: 2.3,
        backgroundColor: "#fff",
        duration: 0.2,
      });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(cursorRef.current, {
        scale: 1,
        backgroundColor: "#fff",
        duration: 0.2,
      });
    });
  });
}, []);


  useEffect(() => {
    document.addEventListener("mousemove", (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power3.out",
      });
    });
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
    />
  );
}

export default CustomCursor;

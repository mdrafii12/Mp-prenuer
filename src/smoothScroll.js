import Lenis from "lenis";

export const initSmoothScroll = () => {
  const lenis = new Lenis({
    duration: 1.3,        // smoother, slower cinematic scroll
    smoothWheel: true,
    smoothTouch: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return lenis;
};

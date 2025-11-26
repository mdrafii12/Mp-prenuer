import React from "react";
import { motion } from "framer-motion";

function TransitionOverlay() {
  return (
    <motion.div
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 0 }}
      exit={{ scaleY: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.83, 0, 0.17, 1],
      }}
      className="fixed top-0 left-0 w-full h-full bg-black origin-bottom z-[9999]"
    />
  );
}

export default TransitionOverlay;

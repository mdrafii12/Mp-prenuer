import React from "react";
import { motion } from "framer-motion";
import TransitionOverlay from "./TransitionOverlay";

function PageTransition({ children }) {
  return (
    <>
      <TransitionOverlay />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </>
  );
}

export default PageTransition;

"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={reduceMotion ? undefined : "pageTransition"}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

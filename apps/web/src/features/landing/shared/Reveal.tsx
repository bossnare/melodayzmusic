"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// Slightly under-damped spring: settles with a tiny vibrato, like a plucked string.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 140, damping: 15, delay }}
    >
      {children}
    </motion.div>
  );
}

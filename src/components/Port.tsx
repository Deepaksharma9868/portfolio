import React from 'react';
import { motion } from 'motion/react';

export interface PortProps {
  tint?: string;
  className?: string;
}

/**
 * Port Component
 * Converted from Framer canvas component to standard React + motion/react
 */
export default function Port({ tint = "rgba(150, 150, 150, 0.15)", className = "" }: PortProps) {
  return (
    <motion.div
      className={`rounded-lg cursor-pointer ${className}`}
      style={{
        margin: 50,
        width: 100,
        height: 100,
        borderRadius: 8,
        backgroundColor: tint,
      }}
      animate={{ scale: 1.5 }}
      whileHover={{ rotate: 90 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    />
  );
}

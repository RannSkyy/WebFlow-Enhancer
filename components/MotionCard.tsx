'use client';

import React from 'react';
import { motion } from 'motion/react';

interface MotionCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: number;
  onClick?: () => void;
}

export function MotionCard({
  children,
  className = '',
  delay = 0,
  hoverLift = -6,
  onClick,
}: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: hoverLift,
        transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
      }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
}

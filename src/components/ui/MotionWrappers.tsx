import React from 'react';
import { motion } from 'framer-motion';

interface InkDrawLineProps {
  color?: 'red' | 'blue' | 'ink';
  className?: string;
}

export function InkDrawLine({ color = 'red', className = '' }: InkDrawLineProps) {
  const stroke = color === 'red' ? '#E63946' : color === 'blue' ? '#2563EB' : '#111111';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      className={`w-full h-3.5 ${className}`}
    >
      <motion.path
        d="M3 9 Q 35 2, 72 8 T 138 7 T 177 6"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />
    </svg>
  );
}

interface PopBubbleProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function PopBubble({ children, delay = 0, className = '' }: PopBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ type: 'spring', stiffness: 350, damping: 20, delay }}
      style={{ transformOrigin: 'bottom center' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ComicPanelRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ComicPanelReveal({ children, delay = 0, className = '' }: ComicPanelRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

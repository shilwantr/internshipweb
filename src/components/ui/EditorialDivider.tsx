import React from 'react';
import { motion } from 'framer-motion';

interface EditorialDividerProps {
  variant?: 'solid' | 'dashed' | 'squiggle';
  accent?: 'ink' | 'red' | 'blue';
  label?: string;
  className?: string;
}

export function EditorialDivider({
  variant = 'solid',
  accent = 'ink',
  label,
  className = '',
}: EditorialDividerProps) {
  if (variant === 'squiggle') {
    const stroke =
      accent === 'red' ? '#E63946' : accent === 'blue' ? '#2563EB' : '#111111';
    return (
      <div className={`w-full py-2 flex items-center justify-center ${className}`} aria-hidden="true">
        <svg viewBox="0 0 600 16" className="w-full max-w-4xl h-4" fill="none" preserveAspectRatio="none">
          <motion.path
            d="M4 8 Q 22 2, 40 8 T 76 8 T 112 8 T 148 8 T 184 8 T 220 8 T 256 8 T 292 8 T 328 8 T 364 8 T 400 8 T 436 8 T 472 8 T 508 8 T 544 8 T 596 8"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          />
        </svg>
      </div>
    );
  }

  const borderStyle =
    variant === 'dashed'
      ? 'border-t-2 border-dashed border-ink-faint'
      : 'border-t-[1.5px] border-ink';

  if (label) {
    return (
      <div className={`flex items-center gap-4 my-6 ${className}`}>
        <div className={`flex-1 ${borderStyle}`} />
        <span className="font-comic text-sm tracking-wider uppercase text-ink-muted whitespace-nowrap">
          {label}
        </span>
        <div className={`flex-1 ${borderStyle}`} />
      </div>
    );
  }

  return <hr className={`w-full border-0 ${borderStyle} ${className}`} />;
}

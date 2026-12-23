import React from 'react';

export type DoodleName =
  | 'heart'
  | 'squiggle-underline'
  | 'ink-arrow'
  | 'spark-burst'
  | 'coffee-steam'
  | 'scribble-cloud'
  | 'floating-books'
  | 'check-ink';

interface ComicDoodleProps {
  name: DoodleName;
  color?: 'ink' | 'red' | 'blue';
  className?: string;
}

export function ComicDoodle({ name, color = 'ink', className = '' }: ComicDoodleProps) {
  const stroke = color === 'red' ? '#E63946' : color === 'blue' ? '#2563EB' : '#111111';

  switch (name) {
    case 'heart':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 30 C16 28 5 20 5 12.5 C5 8 8.5 5 12.5 5 C15.2 5 17 6.8 18 8.8 C19 6.8 20.8 5 23.5 5 C27.5 5 31 8 31 12.5 C31 20 20 28 18 30 Z"
            fill={stroke}
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'squiggle-underline':
      return (
        <svg viewBox="0 0 140 14" fill="none" className={className} aria-hidden="true" preserveAspectRatio="none">
          <path
            d="M3 8 Q 20 2, 38 8 T 74 7 T 110 8 T 137 6"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'ink-arrow':
      return (
        <svg viewBox="0 0 64 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 10 Q 32 4, 48 32"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M38 30 L 49 34 L 51 22"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'spark-burst':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 4 L20 12" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M7 10 L13 15" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M33 10 L27 15" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M5 24 L12 22" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M35 24 L28 22" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'coffee-steam':
      return (
        <svg viewBox="0 0 36 32" fill="none" className={className} aria-hidden="true">
          <path d="M10 28 Q 6 20, 11 14 T 9 4" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" className="animate-steam-1" />
          <path d="M19 29 Q 15 21, 20 15 T 18 5" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" className="animate-steam-2" />
          <path d="M27 28 Q 24 21, 28 16 T 26 7" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" className="animate-steam-3" />
        </svg>
      );
    case 'scribble-cloud':
      return (
        <svg viewBox="0 0 60 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 28 C8 20, 18 8, 28 16 C34 8, 46 14, 42 24 C50 26, 44 38, 34 34 C26 40, 14 36, 18 26 C22 18, 36 22, 30 30 C24 34, 16 24, 26 18"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'floating-books':
      return (
        <svg viewBox="0 0 48 36" fill="none" className={className} aria-hidden="true">
          <path d="M6 26 L23 29 L42 25 L42 9 L23 13 L6 10 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M23 13 L23 29" stroke="#111111" strokeWidth="2.2" />
          <path d="M10 15 L19 17 M10 20 L19 22" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M27 17 L37 15 M27 22 L37 20" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'check-ink':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 13 L9.5 18.5 L20 6"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

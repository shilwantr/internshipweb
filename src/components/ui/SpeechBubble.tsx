import React from 'react';

export type TailPosition = 'bottom-left' | 'bottom-center' | 'bottom-right' | 'top-left' | 'left' | 'none';

interface SpeechBubbleProps {
  children: React.ReactNode;
  highlightWord?: string;
  accent?: 'red' | 'blue' | 'none';
  tail?: TailPosition;
  className?: string;
  compact?: boolean;
}

export function SpeechBubble({
  children,
  highlightWord,
  accent = 'none',
  tail = 'bottom-center',
  className = '',
  compact = false,
}: SpeechBubbleProps) {
  const renderHighlighted = () => {
    if (!highlightWord || typeof children !== 'string' || accent === 'none') {
      return children;
    }
    const idx = children.toUpperCase().indexOf(highlightWord.toUpperCase());
    if (idx === -1) return children;
    const before = children.slice(0, idx);
    const match = children.slice(idx, idx + highlightWord.length);
    const after = children.slice(idx + highlightWord.length);
    const bgHighlight = accent === 'red' ? 'bg-comic-red-soft text-comic-red' : 'bg-comic-blue-soft text-comic-blue';

    return (
      <>
        {before}
        <span className={`px-1 -mx-0.5 font-bold ${bgHighlight}`}>{match}</span>
        {after}
      </>
    );
  };

  return (
    <div
      className={`relative inline-block bg-white border-2 border-ink shadow-[2px_2px_0px_#111111] font-bubble uppercase tracking-wide text-ink leading-snug ${
        compact ? 'px-2.5 py-1.5 text-[12px]' : 'px-3 py-2 text-[13px] sm:text-[14px]'
      } ${className}`}
    >
      <span>{renderHighlighted()}</span>

      {tail === 'bottom-center' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 18 12"
          className="absolute -bottom-[11px] left-1/2 -translate-x-1/2 w-[18px] h-[12px]"
          fill="none"
        >
          <path d="M2 0 L9 10 L16 0" fill="#FFFFFF" />
          <path d="M2 0 L9 10 L16 0" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {tail === 'bottom-left' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 18 12"
          className="absolute -bottom-[11px] left-5 w-[18px] h-[12px]"
          fill="none"
        >
          <path d="M2 0 L6 10 L15 0" fill="#FFFFFF" />
          <path d="M2 0 L6 10 L15 0" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {tail === 'bottom-right' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 18 12"
          className="absolute -bottom-[11px] right-5 w-[18px] h-[12px]"
          fill="none"
        >
          <path d="M3 0 L12 10 L16 0" fill="#FFFFFF" />
          <path d="M3 0 L12 10 L16 0" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {tail === 'top-left' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 18 12"
          className="absolute -top-[11px] left-6 w-[18px] h-[12px]"
          fill="none"
        >
          <path d="M2 12 L7 2 L15 12" fill="#FFFFFF" />
          <path d="M2 12 L7 2 L15 12" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {tail === 'left' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 18"
          className="absolute top-1/2 -translate-y-1/2 -left-[11px] w-[12px] h-[18px]"
          fill="none"
        >
          <path d="M12 2 L2 9 L12 16" fill="#FFFFFF" />
          <path d="M12 2 L2 9 L12 16" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

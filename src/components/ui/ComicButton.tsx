import React from 'react';
import { soundEngine } from '../../utils/soundEngine';

export type ComicButtonVariant = 'primary' | 'secondary' | 'ghost' | 'ink';
export type ComicButtonSize = 'sm' | 'md' | 'lg';

interface ComicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ComicButtonVariant;
  size?: ComicButtonSize;
  ghostAccent?: 'red' | 'blue';
  silent?: boolean;
}

export function ComicButton({
  variant = 'primary',
  size = 'md',
  ghostAccent = 'blue',
  silent = false,
  className = '',
  onClick,
  children,
  type = 'button',
  ...props
}: ComicButtonProps) {
  const sizeStyles: Record<ComicButtonSize, string> = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm sm:text-base',
    lg: 'px-6 py-3 text-base sm:text-lg',
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!silent) {
      soundEngine.unlock();
      soundEngine.play('stamp');
    }
    onClick?.(e);
  };

  if (variant === 'ghost') {
    const strokeColor = ghostAccent === 'red' ? '#E63946' : '#2563EB';
    return (
      <button
        type={type}
        onClick={handleClick}
        className={`group relative inline-flex items-center font-sans font-semibold text-ink whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors hover:text-ink ${className}`}
        {...props}
      >
        <span className="relative inline-flex items-center gap-1.5 whitespace-nowrap">
          {children}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 10"
            preserveAspectRatio="none"
            className="absolute -bottom-2 left-0 w-full h-2.5 opacity-80 group-hover:opacity-100 transition-opacity"
            fill="none"
          >
            <path
              d="M2 6 Q 16 1, 30 6 T 60 6 T 90 6 T 118 5"
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
    );
  }

  const variantClasses: Record<Exclude<ComicButtonVariant, 'ghost'>, string> = {
    primary:
      'bg-comic-red text-white border-2 border-ink shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#111111] hover:bg-comic-red-hover active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#111111]',
    secondary:
      'bg-white text-ink border-2 border-ink shadow-[3px_3px_0px_#2563EB] hover:bg-comic-blue-soft hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#2563EB] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#2563EB]',
    ink:
      'bg-ink text-white border-2 border-ink shadow-[3px_3px_0px_#E63946] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#E63946] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#E63946]',
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer transition-all duration-120 ease-out disabled:opacity-50 disabled:cursor-not-allowed ${sizeStyles[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

import React from 'react';

interface ComicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  shadowAccent?: 'ink' | 'red' | 'blue';
  interactive?: boolean;
  paperTint?: 'pure' | 'paper';
}

export function ComicCard({
  shadowAccent = 'ink',
  interactive = false,
  paperTint = 'pure',
  className = '',
  children,
  ...props
}: ComicCardProps) {
  const shadowClasses: Record<'ink' | 'red' | 'blue', string> = {
    ink: 'shadow-[4px_4px_0px_#111111]',
    red: 'shadow-[4px_4px_0px_#E63946]',
    blue: 'shadow-[4px_4px_0px_#2563EB]',
  };

  const interactiveClasses = interactive
    ? 'transition-transform duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5'
    : '';

  const bgClass = paperTint === 'paper' ? 'bg-paper' : 'bg-white';

  return (
    <div
      className={`${bgClass} border-2 border-ink ${shadowClasses[shadowAccent]} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

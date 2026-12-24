import React from 'react';

export interface Crumb {
  name: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  onNavigate?: (path: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => (
  <nav aria-label="Breadcrumb" className="mb-3 text-xs font-bold text-neutral-700">
    <ol className="flex flex-wrap items-center gap-1.5">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li key={item.name} className="flex items-center gap-1.5">
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast || !item.path ? (
              <span className="text-[#111111] font-black">{item.name}</span>
            ) : (
              <a
                href={item.path}
                onClick={(e) => {
                  if (onNavigate && item.path) {
                    e.preventDefault();
                    onNavigate(item.path);
                  }
                }}
                className="underline hover:text-[#FF3B30] cursor-pointer"
              >
                {item.name}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

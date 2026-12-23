import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { INSIDER_SECRET_STRIP_PRESET, MARGIN_SECRETS } from '../../data/broadsheetData';
import type { ComicStripConfig } from '../../utils/comicStudioLogic';
import { getSecretsProgress } from '../../utils/broadsheetLogic';
import { soundEngine } from '../../utils/soundEngine';
import { ComicButton } from './ComicButton';

interface MarginSecretTriggerProps {
  secretId: string;
  discovered: boolean;
  onDiscover: (secretId: string) => void;
  ariaLabel: string;
  align?: 'left' | 'right' | 'center';
  children: React.ReactNode;
}

export function MarginSecretTrigger({
  secretId,
  discovered,
  onDiscover,
  ariaLabel,
  align = 'center',
  children,
}: MarginSecretTriggerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const secret = MARGIN_SECRETS.find((s) => s.id === secretId);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!secret) return null;

  const alignClasses =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  const handleToggle = () => {
    soundEngine.unlock();
    soundEngine.play(discovered ? 'paper-tab' : 'pop');
    if (!discovered) {
      onDiscover(secret.id);
    }
    setOpen((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleToggle}
        aria-label={ariaLabel}
        aria-expanded={open}
        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-comic-blue"
      >
        {children}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`Margin secret ${secret.number}: ${secret.headline}`}
          className={`absolute bottom-full mb-2.5 z-50 w-72 sm:w-80 bg-white border-2 border-ink shadow-[4px_4px_0px_#191716] p-4 text-left ${alignClasses}`}
        >
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-ink-faint">
            <div>
              <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-comic-red tabular-nums">
                Margin Secret {secret.number} / {MARGIN_SECRETS.length}
              </span>
              <h4 className="font-comic text-xl text-ink leading-tight mt-0.5">
                {secret.headline}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close margin note"
              className="p-1 text-ink-muted hover:text-ink cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </div>
          <p className="font-editorial text-sm text-ink leading-relaxed mt-2.5">
            {secret.note}
          </p>
          <p className="font-editorial italic text-xs text-ink-muted mt-2">
            {secret.signedBy}
          </p>
        </div>
      )}
    </div>
  );
}

interface MarginSecretsModalProps {
  open: boolean;
  discoveredSecrets: string[];
  onClose: () => void;
  onClaimInsiderStrip: (preset: ComicStripConfig) => void;
}

export function MarginSecretsModal({
  open,
  discoveredSecrets,
  onClose,
  onClaimInsiderStrip,
}: MarginSecretsModalProps) {
  if (!open) return null;
  const progress = getSecretsProgress(discoveredSecrets, MARGIN_SECRETS.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="secrets-notebook-heading"
    >
      <div className="bg-paper border-2 border-ink shadow-[5px_5px_0px_#191716] max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 space-y-5">
        <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-ink">
          <div>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-comic-red tabular-nums">
              Sunday Field Notes · {progress.found} of {progress.total} Found
            </p>
            <h3 id="secrets-notebook-heading" className="font-comic text-3xl text-ink mt-0.5">
              COLLECTED MARGIN SECRETS
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close margin secrets notebook"
            className="w-9 h-9 border-2 border-ink bg-white flex items-center justify-center text-ink hover:bg-paper-alt cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2.3} />
          </button>
        </div>

        <ul className="space-y-3">
          {MARGIN_SECRETS.map((secret) => {
            const found = discoveredSecrets.includes(secret.id);
            return (
              <li
                key={secret.id}
                className={`p-3.5 border ${
                  found
                    ? 'border-ink bg-white'
                    : 'border-dashed border-ink-faint bg-paper-alt/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-sans">
                  <span className="font-bold text-ink tabular-nums">
                    #{secret.number} · {secret.locationLabel}
                  </span>
                  <span className={found ? 'text-comic-blue font-semibold' : 'text-ink-muted'}>
                    {found ? 'Collected' : 'Still hidden'}
                  </span>
                </div>
                {found ? (
                  <p className="font-editorial text-sm text-ink-muted mt-1.5 leading-relaxed">
                    <strong className="text-ink font-semibold">{secret.headline}:</strong> {secret.note}
                  </p>
                ) : (
                  <p className="font-editorial italic text-xs text-ink-muted mt-1">
                    Look for a quiet hand-drawn note or ink mark near {secret.locationLabel.toLowerCase()}.
                  </p>
                )}
              </li>
            );
          })}
        </ul>

        {progress.allFound ? (
          <div className="bg-comic-blue-soft border-2 border-ink p-4 space-y-3">
            <p className="font-comic text-xl text-ink">
              BACKPAGE INSIDER UNLOCKED (5 / 5)
            </p>
            <p className="font-sans text-xs sm:text-sm text-ink-muted">
              You uncovered every editorial secret on the page. Load your exclusive Insider Cat strip straight into Comic Lab!
            </p>
            <ComicButton
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onClaimInsiderStrip(INSIDER_SECRET_STRIP_PRESET);
              }}
            >
              <Sparkles className="w-4 h-4" strokeWidth={2.2} />
              Open Insider Strip in Comic Lab
            </ComicButton>
          </div>
        ) : (
          <p className="font-editorial italic text-xs text-ink-muted">
            Find all 5 margin notes across the homepage to unlock the Insider Cat strip in Comic Lab.
          </p>
        )}
      </div>
    </div>
  );
}

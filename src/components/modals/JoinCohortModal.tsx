import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { AcademicYear, CohortProfile } from '../../types';
import { ComicButton } from '../ui/ComicButton';
import { validateEmail } from '../../utils/ugLogic';
import { soundEngine } from '../../utils/soundEngine';

interface JoinCohortModalProps {
  open: boolean;
  existingProfile: CohortProfile | null;
  onClose: () => void;
  onSaveProfile: (profile: CohortProfile) => void;
}

const YEARS: AcademicYear[] = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const TRACKS = ['Web & Product', 'AI / ML Engineering', 'Systems & Core CS', 'Product Design'];

export function JoinCohortModal({
  open,
  existingProfile,
  onClose,
  onSaveProfile,
}: JoinCohortModalProps) {
  const [name, setName] = useState(existingProfile?.name ?? '');
  const [email, setEmail] = useState(existingProfile?.email ?? '');
  const [year, setYear] = useState<AcademicYear>(existingProfile?.year ?? '2nd Year');
  const [track, setTrack] = useState(existingProfile?.track ?? TRACKS[0]);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    if (existingProfile) {
      setName(existingProfile.name);
      setEmail(existingProfile.email);
      setYear(existingProfile.year);
      setTrack(existingProfile.track);
    }
  }, [existingProfile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailErr = validateEmail(email);
    if (emailErr) {
      nextErrors.email = emailErr;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    soundEngine.play('tick');
    onSaveProfile({
      name: name.trim(),
      email: email.trim(),
      year,
      track,
      joinedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-cohort-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-paper border-2 border-ink shadow-[6px_6px_0px_#111111] p-6 sm:p-7 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-3.5">
          <div>
            <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
              STUDENT PRESS PASS · FREE FOREVER
            </p>
            <h2 id="join-cohort-title" className="font-comic text-3xl text-ink mt-0.5">
              {existingProfile ? 'UPDATE YOUR UG MEMBER PASS' : 'JOIN THE 2026 UG COHORT'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close join cohort dialog"
            className="w-9 h-9 inline-flex items-center justify-center border-2 border-ink bg-white text-ink shadow-[2px_2px_0px_#111111] cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2.4} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="cohort-name" className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1.5">
              Your Name
            </label>
            <input
              id="cohort-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g., Aarav Patel"
              className="w-full h-11 px-3.5 bg-white border-2 border-ink text-sm font-sans text-ink"
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs font-semibold text-comic-red">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cohort-email" className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1.5">
              College or Personal Email
            </label>
            <input
              id="cohort-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="aarav@college.edu"
              className="w-full h-11 px-3.5 bg-white border-2 border-ink text-sm font-sans text-ink"
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-semibold text-comic-red">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <span className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1.5">
              Current College Year
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYear(y)}
                  className={`py-2 px-2.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer transition-colors ${
                    year === y
                      ? 'bg-ink text-white shadow-[2px_2px_0px_#E63946]'
                      : 'bg-white text-ink hover:bg-comic-blue-soft'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="cohort-track" className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1.5">
              Primary Focus Track
            </label>
            <select
              id="cohort-track"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="w-full h-11 px-3.5 bg-white border-2 border-ink text-sm font-sans text-ink"
            >
              {TRACKS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <ComicButton variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </ComicButton>
            <ComicButton type="submit" variant="primary" size="md">
              <Check className="w-4 h-4" strokeWidth={2.6} />
              {existingProfile ? 'Save Pass' : 'Claim Free Pass'}
            </ComicButton>
          </div>
        </form>
      </div>
    </div>
  );
}

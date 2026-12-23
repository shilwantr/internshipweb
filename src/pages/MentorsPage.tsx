import React, { useState } from 'react';
import { Calendar, Check, Trash2 } from 'lucide-react';
import type { MentorBooking, MentorProfile, MentorTopic } from '../types';
import { validateBookingForm } from '../utils/ugLogic';
import { ComicCard } from '../components/ui/ComicCard';
import { ComicButton } from '../components/ui/ComicButton';
import { InkHeadAvatar, MentorWithPaper } from '../components/characters/SupportingCast';
import { SpeechBubble } from '../components/ui/SpeechBubble';
import { soundEngine } from '../utils/soundEngine';

interface MentorsPageProps {
  mentors: MentorProfile[];
  bookings: MentorBooking[];
  onCreateBooking: (booking: MentorBooking) => void;
  onCancelBooking: (id: string) => void;
}

const TOPICS: MentorTopic[] = [
  'Resume Review',
  'Semester Roadmap',
  'Mock Interview',
  'Project Architecture',
];

export function MentorsPage({
  mentors,
  bookings,
  onCreateBooking,
  onCancelBooking,
}: MentorsPageProps) {
  const [selectedMentorId, setSelectedMentorId] = useState(mentors[0]?.id ?? '');
  const [topic, setTopic] = useState<MentorTopic>('Resume Review');
  const [slot, setSlot] = useState(mentors[0]?.availableSlots[0] ?? '');
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [justBookedId, setJustBookedId] = useState<string | null>(null);

  const selectedMentor = mentors.find((m) => m.id === selectedMentorId) ?? mentors[0];

  const handleSelectMentor = (mentor: MentorProfile) => {
    soundEngine.play('paper-tab');
    setSelectedMentorId(mentor.id);
    setSlot(mentor.availableSlots[0] ?? '');
    if (!mentor.specialties.includes(topic)) {
      setTopic(mentor.specialties[0]);
    }
    setJustBookedId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateBookingForm({
      mentorId: selectedMentor.id,
      topic,
      slot,
      studentName,
      studentEmail,
      question,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    soundEngine.play('tick');

    const newBooking: MentorBooking = {
      id: `bk-${Date.now()}`,
      mentorId: selectedMentor.id,
      mentorName: selectedMentor.name,
      topic,
      slot,
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim(),
      question: question.trim(),
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };

    onCreateBooking(newBooking);
    setJustBookedId(newBooking.id);
    setQuestion('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b-2 border-ink pb-8">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-comic text-sm tracking-widest uppercase text-comic-blue">
            SECTION 05 · 1:1 SENIOR GUIDANCE
          </p>
          <h1 className="font-comic text-4xl sm:text-5xl text-ink leading-tight">
            BOOK A 20-MINUTE INK REVIEW
          </h1>
          <p className="font-editorial text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Pick a senior mentor, choose your focus topic, and bring one specific question—resume draft, GitHub repo, or mock interview prep.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center">
          <SpeechBubble highlightWord="FIX" accent="blue" tail="bottom-center" compact>
            LET’S FIX THAT RESUME.
          </SpeechBubble>
          <MentorWithPaper className="w-52 h-40 mt-1" />
        </div>
      </div>

      {/* Two-column layout: Mentor Cards (left) + Booking Form & Upcoming Sessions (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Mentor Directory */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-comic text-2xl text-ink tracking-wide">
            01. CHOOSE YOUR MENTOR
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mentors.map((mentor) => {
              const isSelected = mentor.id === selectedMentor.id;
              return (
                <button
                  key={mentor.id}
                  type="button"
                  onClick={() => handleSelectMentor(mentor)}
                  aria-pressed={isSelected}
                  className={`text-left p-5 border-2 border-ink cursor-pointer transition-all duration-120 ${
                    isSelected
                      ? 'bg-comic-blue-soft shadow-[4px_4px_0px_#2563EB] -translate-x-0.5 -translate-y-0.5'
                      : 'bg-white shadow-[4px_4px_0px_#111111] hover:bg-paper-alt'
                  }`}
                >
                  <div className="flex items-start gap-3.5 mb-3">
                    <InkHeadAvatar variant={mentor.avatarVariant} className="w-14 h-14 shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-comic text-2xl text-ink leading-none">
                        {mentor.name}
                      </h3>
                      <p className="font-sans text-xs font-semibold text-ink-muted mt-1">
                        {mentor.role} · {mentor.company}
                      </p>
                    </div>
                  </div>

                  <p className="font-sans text-xs text-ink-muted leading-relaxed mb-3">
                    {mentor.bio}
                  </p>

                  <p className="text-[11px] font-sans font-semibold text-ink border-t border-dashed border-ink-faint pt-2.5">
                    {mentor.alumniNote}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Upcoming Booked Sessions */}
          <div className="pt-4">
            <h2 className="font-comic text-2xl text-ink tracking-wide mb-3">
              YOUR UPCOMING SESSIONS ({bookings.length})
            </h2>

            {bookings.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-ink p-5 text-sm font-sans text-ink-muted">
                No 1:1 sessions booked yet. Pick a mentor and submit the slot form to reserve your first 20-minute review.
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <ComicCard key={b.id} shadowAccent="blue" className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-semibold">
                        <span className="text-comic-red uppercase font-comic text-sm">{b.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-ink">with {b.mentorName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-comic-blue inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" strokeWidth={2.2} />
                          {b.slot}
                        </span>
                      </div>
                      <p className="text-sm font-sans text-ink">
                        “{b.question}”
                      </p>
                      <p className="text-xs font-sans text-ink-muted">
                        Booked for {b.studentName} ({b.studentEmail})
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      aria-label={`Cancel session with ${b.mentorName} on ${b.slot}`}
                      className="inline-flex items-center gap-1 px-3 py-2 border-2 border-ink bg-paper text-xs font-sans font-semibold text-ink hover:bg-comic-red-soft hover:text-comic-red cursor-pointer shrink-0 self-start sm:self-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Cancel
                    </button>
                  </ComicCard>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Booking Form Panel */}
        <ComicCard className="lg:col-span-5 p-6">
          <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
            02. RESERVE YOUR SLOT
          </p>
          <h2 className="font-comic text-3xl text-ink mt-0.5 mb-4">
            SESSION WITH {selectedMentor.name.toUpperCase()}
          </h2>

          {justBookedId && (
            <div
              role="status"
              className="mb-4 flex items-center gap-2 bg-comic-blue-soft border-2 border-ink px-3.5 py-2.5 text-xs sm:text-sm font-sans font-semibold text-ink"
            >
              <Check className="w-4 h-4 text-comic-blue shrink-0" strokeWidth={2.6} />
              <span>Slot confirmed! Added to your upcoming sessions list.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Topic selector */}
            <div>
              <span className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1.5">
                Topic
              </span>
              <div className="grid grid-cols-2 gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`px-2.5 py-2 text-xs font-sans font-semibold border-2 border-ink cursor-pointer transition-colors ${
                      topic === t
                        ? 'bg-ink text-white shadow-[2px_2px_0px_#E63946]'
                        : 'bg-paper text-ink hover:bg-comic-blue-soft'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Slot selector */}
            <div>
              <span className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1.5">
                Available Time Slots
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedMentor.availableSlots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer tabular-nums ${
                      slot === s
                        ? 'bg-comic-blue text-white shadow-[2px_2px_0px_#111111]'
                        : 'bg-paper text-ink hover:bg-paper-alt'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="mentor-student-name" className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1">
                Your Name
              </label>
              <input
                id="mentor-student-name"
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  if (errors.studentName) setErrors((prev) => ({ ...prev, studentName: '' }));
                }}
                placeholder="e.g., Riya Verma"
                className="w-full h-11 px-3.5 bg-paper border-2 border-ink text-sm font-sans text-ink"
              />
              {errors.studentName && (
                <p role="alert" className="mt-1 text-xs font-semibold text-comic-red">
                  {errors.studentName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="mentor-student-email" className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1">
                College / Personal Email
              </label>
              <input
                id="mentor-student-email"
                type="email"
                value={studentEmail}
                onChange={(e) => {
                  setStudentEmail(e.target.value);
                  if (errors.studentEmail) setErrors((prev) => ({ ...prev, studentEmail: '' }));
                }}
                placeholder="riya@college.edu"
                className="w-full h-11 px-3.5 bg-paper border-2 border-ink text-sm font-sans text-ink"
              />
              {errors.studentEmail && (
                <p role="alert" className="mt-1 text-xs font-semibold text-comic-red">
                  {errors.studentEmail}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="mentor-question" className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1">
                What do you want feedback on?
              </label>
              <textarea
                id="mentor-question"
                rows={3}
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  if (errors.question) setErrors((prev) => ({ ...prev, question: '' }));
                }}
                placeholder="Share your resume focus, project link, or interview question..."
                className="w-full p-3.5 bg-paper border-2 border-ink text-sm font-sans text-ink resize-none"
              />
              {errors.question && (
                <p role="alert" className="mt-1 text-xs font-semibold text-comic-red">
                  {errors.question}
                </p>
              )}
            </div>

            <ComicButton type="submit" variant="primary" size="md" className="w-full">
              Confirm 1:1 Slot
            </ComicButton>
          </form>
        </ComicCard>
      </div>
    </div>
  );
}

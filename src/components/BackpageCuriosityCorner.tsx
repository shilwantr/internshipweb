import React, { useState } from 'react';
import { Eye, HelpCircle, RefreshCw } from 'lucide-react';
import { CAMPUS_POLLS, CAMPUS_RIDDLES } from '../data/broadsheetData';
import { calculatePollResults } from '../utils/broadsheetLogic';
import { soundEngine } from '../utils/soundEngine';

interface BackpageCuriosityCornerProps {
  pollVotes: Record<string, string>;
  onVotePoll: (pollId: string, optionId: string) => void;
}

export function BackpageCuriosityCorner({
  pollVotes,
  onVotePoll,
}: BackpageCuriosityCornerProps) {
  const [pollIndex, setPollIndex] = useState(0);
  const [riddleIndex, setRiddleIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const activePoll = CAMPUS_POLLS[pollIndex % CAMPUS_POLLS.length];
  const userChoice = pollVotes[activePoll.id] ?? null;
  const pollSummary = calculatePollResults(activePoll, userChoice);

  const activeRiddle = CAMPUS_RIDDLES[riddleIndex % CAMPUS_RIDDLES.length];

  const handleNextPoll = () => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setPollIndex((prev) => (prev + 1) % CAMPUS_POLLS.length);
  };

  const handleNextRiddle = () => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setRiddleIndex((prev) => (prev + 1) % CAMPUS_RIDDLES.length);
    setShowHint(false);
    setShowAnswer(false);
  };

  return (
    <section
      aria-labelledby="backpage-corner-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-ink-faint">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-comic-blue">
            Sunday Backpage Corner · Interactive Edition
          </p>
          <h2
            id="backpage-corner-heading"
            className="font-comic text-3xl sm:text-5xl text-ink mt-1 leading-tight"
          >
            CAMPUS PULSE & MINI RIDDLE
          </h2>
        </div>
        <p className="font-editorial text-sm sm:text-base text-ink-muted max-w-md">
          Every good Sunday paper ends with a quick poll and one clever brain-teaser to sharpen your instincts.
        </p>
      </div>

      {/* Classic 2-Column Broadsheet Spread separated by subtle hairline rule */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* LEFT COLUMN (6 cols): CAMPUS PULSE POLL */}
        <div className="lg:col-span-6 bg-white border-2 border-ink shadow-[3px_3px_0px_#191716] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs font-sans text-ink-muted">
              <span className="font-bold uppercase tracking-[0.14em] text-comic-red">
                {activePoll.kicker}
              </span>
              <span className="tabular-nums">
                {pollSummary.totalVotes.toLocaleString()} votes
              </span>
            </div>

            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-ink leading-snug">
              {activePoll.question}
            </h3>

            <div className="space-y-2.5 pt-1" role="group" aria-label={activePoll.question}>
              {pollSummary.options.map((option) => {
                const hasVoted = Boolean(userChoice);
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={option.isUserChoice}
                    onClick={() => {
                      soundEngine.unlock();
                      soundEngine.play('stamp');
                      onVotePoll(activePoll.id, option.id);
                    }}
                    className={`relative w-full text-left border-2 p-3.5 overflow-hidden cursor-pointer transition-colors ${
                      option.isUserChoice
                        ? 'border-ink bg-paper'
                        : 'border-ink/40 bg-paper/50 hover:border-ink hover:bg-paper'
                    }`}
                  >
                    {/* Animated flat ink bar once the user votes */}
                    {hasVoted && (
                      <span
                        aria-hidden="true"
                        style={{ width: `${option.percentage}%` }}
                        className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                          option.isUserChoice
                            ? 'bg-comic-blue-soft'
                            : 'bg-paper-alt'
                        }`}
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-between gap-3">
                      <span className="font-sans text-sm font-semibold text-ink">
                        {option.label}
                      </span>
                      {hasVoted && (
                        <span className="font-sans text-xs font-bold text-ink tabular-nums shrink-0">
                          {option.percentage}%
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-ink-faint flex items-center justify-between gap-3">
            <span className="text-xs font-sans text-ink-muted">
              {userChoice
                ? 'Your vote is recorded—tap another option to switch.'
                : 'Tap an option to see live campus results.'}
            </span>
            <button
              type="button"
              onClick={handleNextPoll}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-comic-blue hover:text-ink cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.3} />
              Next Poll ({pollIndex + 1}/{CAMPUS_POLLS.length})
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN (6 cols): MINI CAMPUS RIDDLE */}
        <div className="lg:col-span-6 bg-paper-alt/70 border-2 border-ink shadow-[3px_3px_0px_#191716] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs font-sans text-ink-muted">
              <span className="font-bold uppercase tracking-[0.14em] text-comic-blue">
                {activeRiddle.tag}
              </span>
              <span className="tabular-nums">
                Riddle {riddleIndex + 1} of {CAMPUS_RIDDLES.length}
              </span>
            </div>

            <h3 className="font-editorial text-xl sm:text-2xl font-medium text-ink leading-relaxed">
              {activeRiddle.prompt}
            </h3>

            {/* Interactive Hint & Answer Reveal Flaps */}
            <div className="space-y-3 pt-1">
              {showHint && (
                <div className="bg-white border border-dashed border-ink p-3.5 text-sm font-editorial italic text-ink-muted">
                  <span className="font-sans not-italic text-xs font-bold uppercase tracking-wider text-comic-blue mr-2">
                    Hint:
                  </span>
                  {activeRiddle.hint}
                </div>
              )}

              {showAnswer && (
                <div
                  data-testid="riddle-answer-box"
                  className="bg-white border-2 border-ink p-4 space-y-2 shadow-[2px_2px_0px_#D63342]"
                >
                  <p className="font-sans text-sm font-semibold text-ink leading-relaxed">
                    <span className="text-comic-red uppercase tracking-wider text-xs font-bold mr-2">
                      Answer:
                    </span>
                    {activeRiddle.answer}
                  </p>
                  <p className="font-editorial text-xs sm:text-sm text-ink-muted pt-1.5 border-t border-ink-faint">
                    {activeRiddle.takeaway}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-ink-faint flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-expanded={showHint}
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.play('paper-tab');
                  setShowHint((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 border-2 border-ink bg-white text-xs font-sans font-semibold text-ink hover:bg-paper cursor-pointer whitespace-nowrap"
              >
                <HelpCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>

              <button
                type="button"
                aria-expanded={showAnswer}
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.play('pop');
                  setShowAnswer((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 border-2 border-ink bg-ink text-white text-xs font-sans font-semibold hover:bg-comic-red transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" strokeWidth={2.2} />
                {showAnswer ? 'Hide Answer' : 'Peel Answer'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleNextRiddle}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-comic-red hover:text-ink cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.3} />
              Next Riddle
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

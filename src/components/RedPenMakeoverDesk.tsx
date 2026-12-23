import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, Paperclip, SlidersHorizontal, XCircle } from 'lucide-react';
import {
  MAKEOVER_CASES,
  RED_PEN_DOCUMENTS,
  type RedPenDocument,
} from '../data/broadsheetData';
import type { AppPage } from '../types';
import { ComicButton } from './ui/ComicButton';
import { MarginSecretTrigger } from './ui/MarginSecretTrigger';
import { soundEngine } from '../utils/soundEngine';

interface RedPenMakeoverDeskProps {
  discoveredSecrets: string[];
  onDiscoverSecret: (secretId: string) => void;
  onNavigate: (page: AppPage) => void;
}

type DeskMode = 'teardown' | 'makeover';

export function RedPenMakeoverDesk({
  discoveredSecrets,
  onDiscoverSecret,
  onNavigate,
}: RedPenMakeoverDeskProps) {
  const [mode, setMode] = useState<DeskMode>('teardown');
  const [docId, setDocId] = useState<RedPenDocument['id']>('resume');
  const [activeAnnId, setActiveAnnId] = useState<string>(
    RED_PEN_DOCUMENTS[0].annotations[0].id
  );
  const [makeoverIndex, setMakeoverIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(55);

  const activeDoc =
    RED_PEN_DOCUMENTS.find((d) => d.id === docId) ?? RED_PEN_DOCUMENTS[0];
  const activeAnn =
    activeDoc.annotations.find((a) => a.id === activeAnnId) ??
    activeDoc.annotations[0];
  const activeMakeover = MAKEOVER_CASES[makeoverIndex] ?? MAKEOVER_CASES[0];

  const handleSwitchMode = (nextMode: DeskMode) => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setMode(nextMode);
  };

  const handleSwitchDoc = (nextDocId: RedPenDocument['id']) => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setDocId(nextDocId);
    const nextDoc = RED_PEN_DOCUMENTS.find((d) => d.id === nextDocId);
    if (nextDoc) {
      setActiveAnnId(nextDoc.annotations[0].id);
    }
  };

  const handleSelectAnnotation = (id: string) => {
    soundEngine.unlock();
    soundEngine.play('stamp');
    setActiveAnnId(id);
  };

  return (
    <section
      aria-labelledby="red-pen-desk-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22"
    >
      {/* Editorial Section Masthead */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-ink-faint">
        <div className="max-w-2xl space-y-2">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-comic-red">
            From the Red-Pen Desk · Verifiable Student Proof
          </p>
          <h2
            id="red-pen-desk-heading"
            className="font-comic text-4xl sm:text-5xl text-ink leading-[1.06] text-balance"
          >
            SEE WHAT ACTUALLY EARNS THE CALLBACK
          </h2>
          <p className="font-editorial text-base sm:text-lg text-ink-muted leading-relaxed">
            Skip vague career slogans. Inspect real mentor red-pen notes on student resumes and repos, or peel back real before-and-after makeovers.
          </p>
        </div>

        {/* Crisp Segmented Desk Mode Switcher */}
        <div
          role="tablist"
          aria-label="Red-Pen Desk views"
          className="inline-flex border-2 border-ink bg-white shadow-[3px_3px_0px_#191716] self-start shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'teardown'}
            onClick={() => handleSwitchMode('teardown')}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-sans font-semibold whitespace-nowrap cursor-pointer border-r-2 border-ink transition-colors ${
              mode === 'teardown'
                ? 'bg-ink text-white'
                : 'bg-white text-ink hover:bg-paper-alt'
            }`}
          >
            <FileText className="w-4 h-4" strokeWidth={2.2} />
            Red-Pen Teardowns
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'makeover'}
            onClick={() => handleSwitchMode('makeover')}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-sans font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              mode === 'makeover'
                ? 'bg-ink text-white'
                : 'bg-white text-ink hover:bg-paper-alt'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={2.2} />
            Before vs After
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE ANNOTATED TEARDOWNS */}
      {mode === 'teardown' && (
        <div className="pt-8 space-y-6">
          {/* Artifact selector + subtle paperclip secret #4 */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2" role="group" aria-label="Choose artifact to inspect">
              {RED_PEN_DOCUMENTS.map((doc) => {
                const active = doc.id === activeDoc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSwitchDoc(doc.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-comic-red text-white shadow-[2px_2px_0px_#191716]'
                        : 'bg-paper text-ink hover:bg-paper-alt'
                    }`}
                  >
                    {doc.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs font-sans text-ink-muted">
              <span>{activeDoc.studentMeta}</span>
              <MarginSecretTrigger
                secretId="redpen-paperclip"
                discovered={discoveredSecrets.includes('redpen-paperclip')}
                onDiscover={onDiscoverSecret}
                align="right"
                ariaLabel="Inspect clipped red-pen margin slip"
              >
                <span className="inline-flex items-center gap-1 px-2 py-1 border border-dashed border-ink/50 bg-paper-alt/80 hover:border-comic-red hover:text-comic-red transition-colors text-[11px] font-editorial italic">
                  <Paperclip className="w-3 h-3" strokeWidth={2.2} />
                  Margin Slip
                </span>
              </MarginSecretTrigger>
            </div>
          </div>

          {/* 70 / 30 Asymmetric Broadsheet Reading + Red-Pen Critique Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT (7 cols): Printed Proof Sheet */}
            <div className="lg:col-span-7 bg-white border-2 border-ink shadow-[4px_4px_0px_#191716] p-5 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b-2 border-ink">
                <div>
                  <p className="font-comic text-xl sm:text-2xl text-ink tracking-wide leading-tight">
                    {activeDoc.headerTitle}
                  </p>
                  <p className="font-sans text-xs text-ink-muted mt-1">
                    {activeDoc.headerSub}
                  </p>
                </div>
                <span className="font-editorial italic text-xs text-comic-red">
                  Click pins 01–04
                </span>
              </div>

              <div className="divide-y divide-ink-faint/80 mt-2">
                {activeDoc.lines.map((line) => {
                  const isSelected = line.annotationId === activeAnn.id;
                  const isRed = line.highlightTone === 'red';
                  return (
                    <div
                      key={line.id}
                      className={`py-4 transition-colors ${
                        isSelected
                          ? isRed
                            ? 'bg-comic-red-soft/75 -mx-3 px-3 sm:-mx-4 sm:px-4'
                            : 'bg-comic-blue-soft/75 -mx-3 px-3 sm:-mx-4 sm:px-4'
                          : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 flex-1">
                          <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                            {line.section}
                          </span>
                          <p
                            className={`font-editorial text-sm sm:text-base leading-relaxed ${
                              isSelected && isRed
                                ? 'text-ink underline decoration-comic-red decoration-wavy underline-offset-4'
                                : 'text-ink'
                            }`}
                          >
                            {line.text}
                          </p>
                        </div>

                        {line.annotationId && line.pin && (
                          <button
                            type="button"
                            onClick={() => handleSelectAnnotation(line.annotationId!)}
                            aria-pressed={isSelected}
                            aria-label={`Inspect red-pen note ${line.pin} on ${line.section}`}
                            className={`w-9 h-9 shrink-0 font-comic text-sm tracking-wider border-2 border-ink flex items-center justify-center cursor-pointer transition-all tabular-nums ${
                              isSelected
                                ? isRed
                                  ? 'bg-comic-red text-white shadow-[2px_2px_0px_#191716] -translate-y-0.5'
                                  : 'bg-comic-blue text-white shadow-[2px_2px_0px_#191716] -translate-y-0.5'
                                : 'bg-paper text-ink hover:bg-comic-red-soft'
                            }`}
                          >
                            {line.pin}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 pt-3 border-t border-dashed border-ink-faint font-editorial italic text-xs text-ink-muted">
                Fig. 01 — Annotated excerpt from anonymized UG Backpage mentor teardowns.
              </p>
            </div>

            {/* RIGHT (5 cols): Editorial Margin Critique Panel */}
            <div className="lg:col-span-5 space-y-5">
              {/* Quick Pin Number Rail */}
              <div className="flex items-center gap-2" role="group" aria-label="Select annotation pin">
                {activeDoc.annotations.map((ann) => {
                  const selected = ann.id === activeAnn.id;
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      onClick={() => handleSelectAnnotation(ann.id)}
                      aria-pressed={selected}
                      className={`px-3 py-1.5 text-xs font-sans font-bold border-2 border-ink cursor-pointer tabular-nums transition-colors ${
                        selected
                          ? 'bg-ink text-white'
                          : 'bg-paper text-ink hover:bg-paper-alt'
                      }`}
                    >
                      Note {ann.pin}
                    </button>
                  );
                })}
              </div>

              <div
                data-testid="red-pen-critique-panel"
                className="bg-paper-alt/75 border-2 border-ink p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-sans">
                  <span className="font-bold uppercase tracking-wider text-ink-muted tabular-nums">
                    Margin Note {activeAnn.pin}
                  </span>
                  <span
                    className={`font-bold uppercase tracking-wider ${
                      activeAnn.verdict === 'Strong Signal'
                        ? 'text-comic-blue'
                        : 'text-comic-red'
                    }`}
                  >
                    {activeAnn.verdict}
                  </span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-ink leading-snug">
                  {activeAnn.critiqueTitle}
                </h3>

                <p className="font-sans text-sm text-ink-muted leading-relaxed">
                  {activeAnn.mentorNote}
                </p>

                <div className="bg-white border border-ink-faint p-4 space-y-1.5">
                  <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-comic-blue">
                    Mentor Rewrite / Next Step
                  </span>
                  <p className="font-editorial text-sm text-ink leading-relaxed">
                    {activeAnn.rewrittenExample}
                  </p>
                </div>

                <div className="pt-2 border-t border-ink-faint flex items-center justify-between gap-2">
                  <span className="font-editorial italic text-xs text-ink-muted">
                    {activeAnn.reviewer}
                  </span>
                  <ComicButton
                    variant="ghost"
                    ghostAccent="blue"
                    size="sm"
                    onClick={() => onNavigate('mentors')}
                  >
                    Book a 1:1 Review
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.3} />
                  </ComicButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: INTERACTIVE BEFORE VS AFTER MAKEOVER COMPARATOR */}
      {mode === 'makeover' && (
        <div className="pt-8 space-y-6">
          {/* Case Study Selector + Outcome Summary */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose portfolio makeover story">
              {MAKEOVER_CASES.map((item, idx) => {
                const active = idx === makeoverIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      soundEngine.unlock();
                      soundEngine.play('paper-tab');
                      setMakeoverIndex(idx);
                      setSplitPercent(55);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-comic-blue text-white shadow-[2px_2px_0px_#191716]'
                        : 'bg-paper text-ink hover:bg-paper-alt'
                    }`}
                  >
                    {item.category}
                  </button>
                );
              })}
            </div>

            <div className="text-xs sm:text-sm font-sans text-ink-muted">
              <span className="font-semibold text-ink">{activeMakeover.student}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-semibold text-comic-red">{activeMakeover.callbackDelta}</span>
            </div>
          </div>

          {/* Interactive Peel-Back / Split Comparator Stage */}
          <div className="bg-white border-2 border-ink shadow-[4px_4px_0px_#191716] p-5 sm:p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ink-faint">
              <h3 className="font-comic text-2xl sm:text-3xl text-ink leading-tight">
                {activeMakeover.title}
              </h3>

              {/* Quick Split Presets */}
              <div className="inline-flex items-center gap-1.5" role="group" aria-label="Quick comparison presets">
                {[
                  { label: 'Focus Before', value: 15 },
                  { label: 'Split 50/50', value: 50 },
                  { label: 'Focus After', value: 85 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      soundEngine.play('paper-tab');
                      setSplitPercent(preset.value);
                    }}
                    className={`px-2.5 py-1.5 text-xs font-sans font-semibold border border-ink cursor-pointer transition-colors whitespace-nowrap ${
                      Math.abs(splitPercent - preset.value) <= 10
                        ? 'bg-ink text-white'
                        : 'bg-paper text-ink hover:bg-paper-alt'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Side-by-Side Emphasis Cards driven smoothly by the Slider */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* BEFORE SHEET */}
              <div
                data-testid="makeover-before-card"
                style={{ opacity: Math.max(0.45, 1.15 - splitPercent / 100) }}
                className="border-2 border-dashed border-ink/50 bg-paper-alt/70 p-5 flex flex-col justify-between gap-4 transition-opacity duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-comic-red">
                      {activeMakeover.beforeLabel}
                    </span>
                    <XCircle className="w-4 h-4 text-comic-red shrink-0" strokeWidth={2.2} />
                  </div>
                  <h4 className="font-editorial text-xl font-semibold text-ink">
                    {activeMakeover.beforeHeadline}
                  </h4>
                  <ul className="space-y-2 text-sm font-sans text-ink-muted">
                    {activeMakeover.beforeBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-comic-red font-bold mt-0.5" aria-hidden="true">×</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-3 border-t border-ink-faint font-editorial italic text-xs sm:text-sm text-ink-muted">
                  {activeMakeover.beforeRedFlag}
                </p>
              </div>

              {/* AFTER SHEET */}
              <div
                data-testid="makeover-after-card"
                style={{ opacity: Math.max(0.45, 0.35 + splitPercent / 100) }}
                className="border-2 border-ink bg-paper p-5 flex flex-col justify-between gap-4 shadow-[3px_3px_0px_#2155CD] transition-opacity duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-comic-blue">
                      {activeMakeover.afterLabel}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-comic-blue shrink-0" strokeWidth={2.2} />
                  </div>
                  <h4 className="font-editorial text-xl font-semibold text-ink">
                    {activeMakeover.afterHeadline}
                  </h4>
                  <ul className="space-y-2 text-sm font-sans text-ink">
                    {activeMakeover.afterBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-comic-blue font-bold mt-0.5" aria-hidden="true">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-3 border-t border-ink-faint font-sans text-xs sm:text-sm font-semibold text-ink">
                  {activeMakeover.afterWin}
                </p>
              </div>
            </div>

            {/* Tactile Broadsheet Range Scrubber */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
              <label
                htmlFor="makeover-compare-slider"
                className="text-xs font-sans font-semibold text-ink-muted whitespace-nowrap"
              >
                Spotlight shift ({splitPercent}% After)
              </label>
              <input
                id="makeover-compare-slider"
                type="range"
                min={0}
                max={100}
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                className="flex-1 accent-comic-blue cursor-pointer"
              />
              <ComicButton
                variant="ghost"
                ghostAccent="blue"
                size="sm"
                onClick={() => onNavigate('projects')}
              >
                Explore Blueprints
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.3} />
              </ComicButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

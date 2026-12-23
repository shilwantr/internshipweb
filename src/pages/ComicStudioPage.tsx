import React, { useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Copy,
  Dices,
  Download,
  Edit3,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  buildShareText,
  createSavedStrip,
  DEFAULT_STRIP_CONFIG,
  generateSurpriseConfig,
  validateThoughtInput,
  WITTY_PROMPTS,
  type ComicStripConfig,
  type SavedComicStrip,
  type StudioAccent,
  type StudioAspect,
  type StudioBubbleStyle,
  type StudioCharacterId,
  type StudioExpressionId,
  type StudioPaperStyle,
  type StudioPoseId,
} from '../utils/comicStudioLogic';
import { ComicStripCanvas } from '../components/studio/ComicStripCanvas';
import { ComicButton } from '../components/ui/ComicButton';
import { ComicCard } from '../components/ui/ComicCard';
import { renderSvgToPngBlob, triggerBlobDownload } from '../utils/stripExporter';
import { soundEngine } from '../utils/soundEngine';

interface ComicStudioPageProps {
  savedStrips: SavedComicStrip[];
  onSaveStrip: (strip: SavedComicStrip) => void;
  onDeleteStrip: (id: string) => void;
  incomingPreset?: ComicStripConfig | null;
  onConsumeIncomingPreset?: () => void;
}

const CHARACTERS: { id: StudioCharacterId; label: string; note: string }[] = [
  { id: 'spectacles', label: 'Spectacles', note: 'Dry wit' },
  { id: 'fresher', label: 'Fresher', note: 'Chaotic hair' },
  { id: 'bun', label: 'Bun Builder', note: 'Pragmatist' },
  { id: 'cap', label: 'Cap Hustler', note: 'Bold energy' },
  { id: 'pro', label: 'Coffee Pro', note: 'Senior calm' },
  { id: 'headphones', label: 'Headphones', note: 'Lo-fi coder' },
  { id: 'beanie', label: 'Beanie', note: 'Indie hacker' },
  { id: 'curly', label: 'Curly Ace', note: 'Sharp thinker' },
  { id: 'dog', label: 'Ink Dog', note: 'Blunt mascot' },
  { id: 'cat', label: 'Ink Cat', note: 'Pure judgment' },
];

const POSES: { id: StudioPoseId; label: string }[] = [
  { id: 'coffee', label: 'Sipping Coffee' },
  { id: 'laptop', label: 'Laptop Grind' },
  { id: 'nap', label: 'Dramatic Nap' },
  { id: 'genius', label: 'Smug Genius' },
  { id: 'scribble', label: 'Chaos Scribble' },
  { id: 'signboard', label: 'Signboard Rebel' },
  { id: 'newspaper', label: 'Reading Paper' },
  { id: 'phone', label: 'Phone Doomscroll' },
  { id: 'books', label: 'Book Tower' },
  { id: 'tent', label: 'Cozy Tent' },
];

const EXPRESSIONS: { id: StudioExpressionId; label: string }[] = [
  { id: 'deadpan', label: 'Deadpan' },
  { id: 'smirk', label: 'Smirk' },
  { id: 'panicked', label: 'Panicked' },
  { id: 'zen', label: 'Zen' },
  { id: 'scheming', label: 'Scheming' },
  { id: 'sideeye', label: 'Side-Eye' },
  { id: 'starstruck', label: 'Starstruck' },
  { id: 'cool', label: 'Unbothered' },
];

const BUBBLES: { id: StudioBubbleStyle; label: string }[] = [
  { id: 'thought', label: 'Thought Cloud' },
  { id: 'speech', label: 'Speech Box' },
  { id: 'whisper', label: 'Dry Aside' },
];

const PAPERS: { id: StudioPaperStyle; label: string }[] = [
  { id: 'newsprint', label: 'Newsprint' },
  { id: 'pure', label: 'Pure White' },
  { id: 'halftone-blue', label: 'Blue Halftone' },
  { id: 'halftone-red', label: 'Red Halftone' },
  { id: 'grid-ledger', label: 'Grid Ledger' },
  { id: 'sunday-proof', label: 'Sunday Proof' },
];

const ACCENTS: { id: StudioAccent; label: string; swatch: string }[] = [
  { id: 'red', label: 'Editorial Red', swatch: 'bg-comic-red' },
  { id: 'blue', label: 'Comic Blue', swatch: 'bg-comic-blue' },
  { id: 'ink', label: 'Pure Ink', swatch: 'bg-ink' },
];

export function ComicStudioPage({
  savedStrips,
  onSaveStrip,
  onDeleteStrip,
  incomingPreset,
  onConsumeIncomingPreset,
}: ComicStudioPageProps) {
  const [config, setConfig] = useState<ComicStripConfig>(
    () => incomingPreset ?? DEFAULT_STRIP_CONFIG
  );
  const [promptCursor, setPromptCursor] = useState(1);
  const [recentThoughts, setRecentThoughts] = useState<string[]>([
    (incomingPreset ?? DEFAULT_STRIP_CONFIG).thought,
  ]);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(
    incomingPreset ? 'Loaded your custom Charactermoji preset—tweak or export below!' : null
  );
  const [shareTrayOpen, setShareTrayOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!incomingPreset) return;
    setConfig(incomingPreset);
    setRecentThoughts((prev) => [...prev.slice(-14), incomingPreset.thought]);
    setStatusMessage('Loaded your custom Charactermoji preset—tweak or export below!');
    onConsumeIncomingPreset?.();
  }, [incomingPreset, onConsumeIncomingPreset]);

  const announce = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const updateField = <K extends keyof ComicStripConfig>(
    key: K,
    value: ComicStripConfig[K],
    playSound = true
  ) => {
    if (playSound) {
      soundEngine.unlock();
      soundEngine.play('paper-tab');
    }
    setConfig((prev) => ({ ...prev, [key]: value }));
    if (key === 'thought' && error) setError(null);
  };

  const handleSparkPrompt = () => {
    soundEngine.unlock();
    soundEngine.play('pop');
    const next = WITTY_PROMPTS[promptCursor % WITTY_PROMPTS.length];
    setPromptCursor((c) => c + 1);
    setRecentThoughts((prev) => [...prev.slice(-14), next.thought]);
    setError(null);
    setConfig((prev) => ({
      ...prev,
      thought: next.thought,
      highlightWord: next.highlightWord,
      character: next.character,
      pose: next.pose,
      expression: next.expression,
      bubbleStyle: next.bubbleStyle,
      signText: next.signText ?? prev.signText,
    }));
  };

  const handleSurpriseAll = () => {
    soundEngine.unlock();
    soundEngine.playStageTransition(Math.floor(Math.random() * 4), 'up');
    const rolled = generateSurpriseConfig(config, recentThoughts);
    setRecentThoughts((prev) => [...prev.slice(-14), rolled.thought]);
    setError(null);
    setConfig(rolled);
    const charLabel = CHARACTERS.find((c) => c.id === rolled.character)?.label ?? rolled.character;
    const poseLabel = POSES.find((p) => p.id === rolled.pose)?.label ?? rolled.pose;
    const exprLabel = EXPRESSIONS.find((e) => e.id === rolled.expression)?.label ?? rolled.expression;
    announce(`Rolled: ${charLabel} · ${poseLabel} · ${exprLabel}`);
  };

  const handleSaveToGallery = () => {
    const validationErr = validateThoughtInput(config.thought);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    setError(null);
    soundEngine.unlock();
    soundEngine.play('tick');
    const record = createSavedStrip(config);
    onSaveStrip(record);
    announce('Saved to your Ink Gallery below!');
  };

  const handleDownloadPng = async () => {
    const validationErr = validateThoughtInput(config.thought);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    if (!svgRef.current) return;
    setExporting(true);
    try {
      const blob = await renderSvgToPngBlob(svgRef.current, 1200);
      const slug = config.character + '-' + config.pose;
      triggerBlobDownload(blob, `ug-backpage-${slug}.png`);
      soundEngine.play('stamp');
      announce('High-res PNG saved to your downloads/gallery!');
    } catch {
      setError('Could not generate the PNG image. Try again in a moment.');
    } finally {
      setExporting(false);
    }
  };

  const handleShareToApp = async () => {
    const validationErr = validateThoughtInput(config.thought);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    if (!svgRef.current) return;
    setExporting(true);
    const shareText = buildShareText(config);

    try {
      const blob = await renderSvgToPngBlob(svgRef.current, 1200);
      const file = new File([blob], `ug-backpage-${config.character}.png`, {
        type: 'image/png',
      });

      const nav = navigator as Navigator & {
        canShare?: (data?: ShareData) => boolean;
      };

      if (nav.share && nav.canShare && nav.canShare({ files: [file] })) {
        await nav.share({
          title: 'The UG Backpage Comic Strip',
          text: shareText,
          files: [file],
        });
        announce('Shared straight to your app!');
        return;
      }

      // Clean fallback: open inline quick-share tray (copy image, copy text, WhatsApp, X)
      setShareTrayOpen((prev) => !prev);
      announce('Pick Copy Image or share straight to WhatsApp / X below.');
    } catch (err) {
      if ((err as { name?: string })?.name !== 'AbortError') {
        setShareTrayOpen(true);
      }
    } finally {
      setExporting(false);
    }
  };

  const handleCopyImage = async () => {
    if (!svgRef.current) return;
    try {
      const blob = await renderSvgToPngBlob(svgRef.current, 1200);
      if (navigator.clipboard && 'ClipboardItem' in window) {
        const ClipboardItemCtor = window.ClipboardItem;
        await navigator.clipboard.write([new ClipboardItemCtor({ 'image/png': blob })]);
        soundEngine.play('tick');
        announce('Comic PNG copied! Paste directly into WhatsApp, Slack, or Discord.');
      } else {
        triggerBlobDownload(blob, `ug-backpage-${config.character}.png`);
        announce('Clipboard image copy not supported here—downloaded PNG instead.');
      }
    } catch {
      announce('Could not copy image directly—use Download PNG to share anywhere.');
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(buildShareText(config));
      soundEngine.play('tick');
      announce('Caption copied to clipboard!');
    } catch {
      announce('Copy blocked by browser—select your thought text directly.');
    }
  };

  const shareTextEncoded = encodeURIComponent(buildShareText(config));
  const whatsappUrl = `https://wa.me/?text=${shareTextEncoded}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${shareTextEncoded}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-ink pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
            SECTION 06 · CHARACTERMOJI & THOUGHT LAB
          </p>
          <h1 className="font-comic text-4xl sm:text-5xl text-ink leading-tight">
            TURN YOUR THOUGHT INTO A SUNDAY STRIP
          </h1>
          <p className="font-editorial text-base sm:text-lg text-ink-muted leading-relaxed">
            Pick a hand-drawn character, pose, and cunning expression, drop your sharpest one-liner into a thought bubble, then share it straight to your apps or save it to your gallery.
          </p>
        </div>

        <ComicButton variant="secondary" size="sm" onClick={handleSurpriseAll}>
          <Dices className="w-4 h-4" strokeWidth={2.3} />
          Surprise Me
        </ComicButton>
      </div>

      {/* Main Two-Column Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Live Preview + Export & Share Actions (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
          <ComicCard className="p-4 bg-white">
            {/* Aspect Switcher */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-ink-faint">
              <span className="font-comic text-sm tracking-wider uppercase text-ink-muted">
                LIVE PRINT PREVIEW
              </span>
              <div className="inline-flex border-2 border-ink bg-paper" role="group" aria-label="Canvas aspect ratio">
                {(
                  [
                    { id: 'square', label: '1:1 Sticker' },
                    { id: 'panel', label: '4:3 Strip' },
                  ] as { id: StudioAspect; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateField('aspect', item.id)}
                    className={`px-2.5 py-1 text-xs font-sans font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                      config.aspect === item.id
                        ? 'bg-ink text-white'
                        : 'text-ink hover:bg-comic-blue-soft'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Self-Contained SVG Canvas */}
            <div data-testid="comic-strip-preview" className="w-full overflow-hidden">
              <ComicStripCanvas config={config} svgRef={svgRef} className="w-full h-auto block" />
            </div>

            {/* Primary Export / Share / Gallery Action Row */}
            <div className="mt-4 pt-4 border-t-2 border-ink space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <ComicButton
                  variant="primary"
                  size="sm"
                  onClick={handleShareToApp}
                  disabled={exporting}
                  className="w-full"
                >
                  <Share2 className="w-4 h-4" strokeWidth={2.3} />
                  Share to App
                </ComicButton>

                <ComicButton
                  variant="secondary"
                  size="sm"
                  onClick={handleDownloadPng}
                  disabled={exporting}
                  className="w-full"
                >
                  <Download className="w-4 h-4" strokeWidth={2.3} />
                  Download PNG
                </ComicButton>
              </div>

              <ComicButton
                variant="ink"
                size="sm"
                onClick={handleSaveToGallery}
                className="w-full"
              >
                <BookmarkPlus className="w-4 h-4" strokeWidth={2.3} />
                Save to My Gallery
              </ComicButton>

              {/* Inline Quick Share Strip (for desktop browsers / instant app paste) */}
              {shareTrayOpen && (
                <div className="bg-paper border-2 border-ink p-3 space-y-2.5">
                  <p className="font-comic text-xs tracking-wider uppercase text-ink-muted">
                    DIRECT APP SHARE & COPY
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopyImage}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border-2 border-ink bg-white text-xs font-sans font-semibold text-ink hover:bg-comic-blue-soft cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" strokeWidth={2.3} />
                      Copy PNG
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyCaption}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border-2 border-ink bg-white text-xs font-sans font-semibold text-ink hover:bg-paper-alt cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" strokeWidth={2.3} />
                      Copy Quote
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-3 py-2 border-2 border-ink bg-white text-xs font-sans font-semibold text-ink hover:bg-comic-blue-soft"
                    >
                      Share on WhatsApp
                    </a>
                    <a
                      href={xShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-3 py-2 border-2 border-ink bg-white text-xs font-sans font-semibold text-ink hover:bg-comic-red-soft"
                    >
                      Share on X
                    </a>
                  </div>
                </div>
              )}

              {statusMessage && (
                <p
                  role="status"
                  className="flex items-center gap-2 bg-comic-blue-soft border-2 border-ink px-3 py-2 text-xs font-sans font-semibold text-ink"
                >
                  <Check className="w-4 h-4 text-comic-blue shrink-0" strokeWidth={2.6} />
                  <span>{statusMessage}</span>
                </p>
              )}
            </div>
          </ComicCard>
        </div>

        {/* RIGHT: Customization Desk (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 01. Thought & Witty Copy */}
          <ComicCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-comic text-2xl text-ink tracking-wide">
                01. DROP YOUR THOUGHT
              </h2>
              <button
                type="button"
                onClick={handleSparkPrompt}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-ink bg-paper text-xs font-sans font-semibold text-ink hover:bg-comic-red-soft hover:text-comic-red cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" strokeWidth={2.3} />
                Spark Witty Thought
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="studio-thought-input"
                  className="text-xs font-sans font-bold uppercase tracking-wider text-ink"
                >
                  Thought / Speech Text
                </label>
                <span className="text-xs font-sans text-ink-muted tabular-nums">
                  {config.thought.length} / 140
                </span>
              </div>
              <textarea
                id="studio-thought-input"
                rows={3}
                maxLength={140}
                value={config.thought}
                onChange={(e) => updateField('thought', e.target.value, false)}
                placeholder="Write something sharp, funny, or brutally honest..."
                className="w-full p-3.5 bg-paper border-2 border-ink font-sans text-sm sm:text-base text-ink resize-none focus:bg-white"
              />
              {error && (
                <p role="alert" className="mt-1.5 text-xs font-sans font-semibold text-comic-red">
                  {error}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="studio-highlight-word"
                  className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1"
                >
                  Highlight Word (Optional)
                </label>
                <input
                  id="studio-highlight-word"
                  type="text"
                  value={config.highlightWord}
                  onChange={(e) => updateField('highlightWord', e.target.value, false)}
                  placeholder="Auto-picks punchiest word"
                  className="w-full h-10 px-3 bg-paper border-2 border-ink text-sm font-sans text-ink focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="studio-signature"
                  className="block text-xs font-sans font-bold uppercase tracking-wider text-ink mb-1"
                >
                  Corner Signature / Handle
                </label>
                <input
                  id="studio-signature"
                  type="text"
                  maxLength={24}
                  value={config.signature}
                  onChange={(e) => updateField('signature', e.target.value, false)}
                  placeholder="@yourhandle"
                  className="w-full h-10 px-3 bg-paper border-2 border-ink text-sm font-sans text-ink focus:bg-white"
                />
              </div>
            </div>

            {/* Extra Signboard Text control when Signboard Rebel pose is active */}
            {config.pose === 'signboard' && (
              <div>
                <label
                  htmlFor="studio-sign-text"
                  className="block text-xs font-sans font-bold uppercase tracking-wider text-comic-red mb-1"
                >
                  Black Signboard Slogan (max 11 chars)
                </label>
                <input
                  id="studio-sign-text"
                  type="text"
                  maxLength={11}
                  value={config.signText}
                  onChange={(e) => updateField('signText', e.target.value, false)}
                  placeholder="NO PANIC"
                  className="w-full h-10 px-3 bg-paper border-2 border-ink text-sm font-sans font-semibold uppercase text-ink focus:bg-white"
                />
              </div>
            )}
          </ComicCard>

          {/* 02. Character Cast */}
          <ComicCard className="p-5 sm:p-6 space-y-3.5">
            <h2 className="font-comic text-2xl text-ink tracking-wide">
              02. PICK YOUR CHARACTER
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="group" aria-label="Choose character">
              {CHARACTERS.map((char) => {
                const active = config.character === char.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateField('character', char.id)}
                    className={`p-3 text-left border-2 border-ink cursor-pointer transition-all duration-120 ${
                      active
                        ? 'bg-ink text-white shadow-[3px_3px_0px_#E63946] -translate-x-0.5 -translate-y-0.5'
                        : 'bg-paper text-ink hover:bg-comic-blue-soft'
                    }`}
                  >
                    <span className="block font-comic text-lg leading-none">{char.label}</span>
                    <span
                      className={`block font-sans text-xs mt-1 ${
                        active ? 'text-paper/80' : 'text-ink-muted'
                      }`}
                    >
                      {char.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </ComicCard>

          {/* 03. Activity / Pose & Charactermoji Mood */}
          <ComicCard className="p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="font-comic text-2xl text-ink tracking-wide mb-3">
                03. ACTIVITY & POSE
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="group" aria-label="Choose character activity">
                {POSES.map((pose) => {
                  const active = config.pose === pose.id;
                  return (
                    <button
                      key={pose.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField('pose', pose.id)}
                      className={`px-3 py-2.5 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-comic-blue text-white shadow-[2px_2px_0px_#111111]'
                          : 'bg-paper text-ink hover:bg-comic-blue-soft'
                      }`}
                    >
                      {pose.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-dashed border-ink-faint">
              <h3 className="font-comic text-xl text-ink tracking-wide mb-2.5">
                04. CHARACTERMOJI EXPRESSION
              </h3>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Choose facial expression">
                {EXPRESSIONS.map((expr) => {
                  const active = config.expression === expr.id;
                  return (
                    <button
                      key={expr.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField('expression', expr.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-comic-red text-white shadow-[2px_2px_0px_#111111]'
                          : 'bg-paper text-ink hover:bg-comic-red-soft'
                      }`}
                    >
                      {expr.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ComicCard>

          {/* 05. Bubble Style, Accent & Paper Finish */}
          <ComicCard className="p-5 sm:p-6 space-y-5">
            <h2 className="font-comic text-2xl text-ink tracking-wide">
              05. BUBBLE & NEWSPAPER PRINT STYLE
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs font-sans font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Bubble Shape
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Choose bubble style">
                  {BUBBLES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={config.bubbleStyle === b.id}
                      onClick={() => updateField('bubbleStyle', b.id)}
                      className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer ${
                        config.bubbleStyle === b.id
                          ? 'bg-ink text-white'
                          : 'bg-paper text-ink hover:bg-paper-alt'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-sans font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Spot Ink Accent
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Choose spot ink accent">
                  {ACCENTS.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      aria-pressed={config.accent === a.id}
                      onClick={() => updateField('accent', a.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer ${
                        config.accent === a.id
                          ? 'bg-ink text-white'
                          : 'bg-paper text-ink hover:bg-paper-alt'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 border border-white inline-block ${a.swatch}`} />
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="block text-xs font-sans font-bold uppercase tracking-wider text-ink-muted mb-2">
                Paper Finish
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Choose paper finish">
                {PAPERS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={config.paperStyle === p.id}
                    onClick={() => updateField('paperStyle', p.id)}
                    className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer ${
                      config.paperStyle === p.id
                        ? 'bg-ink text-white'
                        : 'bg-paper text-ink hover:bg-paper-alt'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </ComicCard>
        </div>
      </div>

      {/* SAVED INK STRIPS GALLERY */}
      <section aria-labelledby="saved-gallery-heading" className="pt-6 border-t-2 border-ink space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-comic text-sm tracking-widest uppercase text-comic-blue">
              YOUR PERSONAL PRINT ARCHIVE
            </p>
            <h2 id="saved-gallery-heading" className="font-comic text-3xl text-ink mt-0.5">
              YOUR SAVED INK GALLERY ({savedStrips.length})
            </h2>
          </div>
          <p className="font-editorial text-sm text-ink-muted">
            Saved strips persist right in your browser so you can remix or download them anytime.
          </p>
        </div>

        {savedStrips.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-ink p-8 text-center">
            <p className="font-comic text-2xl text-ink">YOUR GALLERY WALL IS EMPTY</p>
            <p className="font-sans text-sm text-ink-muted mt-1">
              Customize a thought bubble above and click <strong>Save to My Gallery</strong> to pin your first strip here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedStrips.map((strip) => (
              <ComicCard key={strip.id} className="p-4 flex flex-col justify-between gap-3">
                <ComicStripCanvas config={strip} className="w-full h-auto block" />
                <div className="pt-2 border-t border-ink-faint flex items-center justify-between gap-2">
                  <span className="text-xs font-sans text-ink-muted">
                    Saved {strip.createdAt}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play('paper-tab');
                        setConfig({
                          thought: strip.thought,
                          highlightWord: strip.highlightWord,
                          signText: strip.signText,
                          signature: strip.signature,
                          character: strip.character,
                          pose: strip.pose,
                          expression: strip.expression,
                          bubbleStyle: strip.bubbleStyle,
                          paperStyle: strip.paperStyle,
                          accent: strip.accent,
                          aspect: strip.aspect,
                        });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        announce('Loaded strip back into the studio!');
                      }}
                      aria-label={`Edit saved strip ${strip.thought}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border-2 border-ink bg-paper text-xs font-sans font-semibold text-ink hover:bg-comic-blue-soft cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Remix
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteStrip(strip.id)}
                      aria-label={`Delete saved strip ${strip.thought}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border-2 border-ink bg-paper text-xs font-sans font-semibold text-ink hover:bg-comic-red-soft hover:text-comic-red cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Delete
                    </button>
                  </div>
                </div>
              </ComicCard>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

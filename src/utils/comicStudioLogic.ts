export type StudioCharacterId =
  | 'fresher'
  | 'spectacles'
  | 'bun'
  | 'cap'
  | 'pro'
  | 'headphones'
  | 'beanie'
  | 'curly'
  | 'dog'
  | 'cat';

export type StudioPoseId =
  | 'coffee'
  | 'laptop'
  | 'nap'
  | 'genius'
  | 'scribble'
  | 'signboard'
  | 'newspaper'
  | 'phone'
  | 'books'
  | 'tent';

export type StudioExpressionId =
  | 'deadpan'
  | 'smirk'
  | 'panicked'
  | 'zen'
  | 'scheming'
  | 'sideeye'
  | 'starstruck'
  | 'cool';

export type StudioBubbleStyle = 'speech' | 'thought' | 'whisper';

export type StudioPaperStyle =
  | 'newsprint'
  | 'pure'
  | 'halftone-blue'
  | 'halftone-red'
  | 'grid-ledger'
  | 'sunday-proof';

export type StudioAccent = 'red' | 'blue' | 'ink';

export type StudioAspect = 'square' | 'panel';

export interface ComicStripConfig {
  thought: string;
  highlightWord: string;
  signText: string;
  signature: string;
  character: StudioCharacterId;
  pose: StudioPoseId;
  expression: StudioExpressionId;
  bubbleStyle: StudioBubbleStyle;
  paperStyle: StudioPaperStyle;
  accent: StudioAccent;
  aspect: StudioAspect;
}

export interface SavedComicStrip extends ComicStripConfig {
  id: string;
  createdAt: string;
}

export interface WittyPrompt {
  thought: string;
  highlightWord: string;
  character: StudioCharacterId;
  pose: StudioPoseId;
  expression: StudioExpressionId;
  bubbleStyle: StudioBubbleStyle;
  signText?: string;
}

export const ALL_CHARACTERS: StudioCharacterId[] = [
  'spectacles',
  'fresher',
  'bun',
  'cap',
  'pro',
  'headphones',
  'beanie',
  'curly',
  'dog',
  'cat',
];

export const ALL_POSES: StudioPoseId[] = [
  'coffee',
  'laptop',
  'nap',
  'genius',
  'scribble',
  'signboard',
  'newspaper',
  'phone',
  'books',
  'tent',
];

export const ALL_EXPRESSIONS: StudioExpressionId[] = [
  'deadpan',
  'smirk',
  'panicked',
  'zen',
  'scheming',
  'sideeye',
  'starstruck',
  'cool',
];

export const ALL_BUBBLES: StudioBubbleStyle[] = ['thought', 'speech', 'whisper'];

export const ALL_PAPERS: StudioPaperStyle[] = [
  'newsprint',
  'pure',
  'halftone-blue',
  'halftone-red',
  'grid-ledger',
  'sunday-proof',
];

export const ALL_ACCENTS: StudioAccent[] = ['red', 'blue', 'ink'];

export const SIGNBOARD_SLOGANS: string[] = [
  'NO PANIC',
  'SHIP IT',
  '75% RULE',
  'SEND COFFEE',
  'WORKS LOCAL',
  'DO NOT ASK',
  'ZERO BUGS*',
  'NO MEETINGS',
  'HIRE ME',
  '404 BRAIN',
  'BRB NAPPING',
  'PAID ONLY',
  'MAIN BRANCH',
  'TOUCH GRASS',
  'ONLY VIBES',
  'READ DOCS',
  'FINALS WEEK',
  'NO SPOILERS',
];

export const WITTY_SIGNATURES: string[] = [
  '@ugbackpage',
  '@3am.compiler',
  '@75percent.club',
  '@caffeine.driven',
  '@git.push.pray',
  '@desk.philosopher',
  '@senior.in.spirit',
  '@tabs.overflow',
  '@no.meetings',
  '@hostel.chronicles',
  '@sunday.ink',
  '@quiet.genius',
];

export const WITTY_PROMPTS: WittyPrompt[] = [
  {
    thought: 'IF I OPEN 14 TABS, IT OFFICIALLY COUNTS AS RESEARCH.',
    highlightWord: 'RESEARCH.',
    character: 'spectacles',
    pose: 'laptop',
    expression: 'deadpan',
    bubbleStyle: 'speech',
  },
  {
    thought: 'MY CODE WORKS. NOBODY MOVE. NOBODY BREATHE.',
    highlightWord: 'WORKS.',
    character: 'fresher',
    pose: 'laptop',
    expression: 'panicked',
    bubbleStyle: 'speech',
  },
  {
    thought: 'CALLING IT AN UNDOCUMENTED FEATURE SOUNDS VERY SENIOR.',
    highlightWord: 'FEATURE',
    character: 'pro',
    pose: 'coffee',
    expression: 'smirk',
    bubbleStyle: 'thought',
  },
  {
    thought: 'ATTENDANCE AT 75.1%. I LIKE LIVING DANGEROUSLY.',
    highlightWord: '75.1%.',
    character: 'cap',
    pose: 'signboard',
    expression: 'scheming',
    bubbleStyle: 'speech',
    signText: '75% RULE',
  },
  {
    thought: 'NO THOUGHTS. ONLY STIPEND AND FREE OFFICE SNACKS.',
    highlightWord: 'STIPEND',
    character: 'dog',
    pose: 'coffee',
    expression: 'zen',
    bubbleStyle: 'thought',
  },
  {
    thought: 'YES, I READ THE DOCUMENTATION. (I SKIMMED LINE 3.)',
    highlightWord: 'SKIMMED',
    character: 'bun',
    pose: 'scribble',
    expression: 'smirk',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'STRATEGIC 20-MINUTE NAP BEFORE A 4-HOUR DEADLINE.',
    highlightWord: 'STRATEGIC',
    character: 'fresher',
    pose: 'nap',
    expression: 'zen',
    bubbleStyle: 'thought',
  },
  {
    thought: 'THIS TANGLED SCRIBBLE IS ACTUALLY MY SYSTEM ARCHITECTURE.',
    highlightWord: 'ARCHITECTURE.',
    character: 'spectacles',
    pose: 'scribble',
    expression: 'deadpan',
    bubbleStyle: 'speech',
  },
  {
    thought: 'PLOT TWIST: THE BUG WAS MY OWN TYPO FROM TUESDAY.',
    highlightWord: 'TYPO',
    character: 'bun',
    pose: 'genius',
    expression: 'deadpan',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'COFFEE FIRST. EXISTENTIAL CAREER CRISIS AT 4 PM.',
    highlightWord: 'COFFEE',
    character: 'pro',
    pose: 'coffee',
    expression: 'cool',
    bubbleStyle: 'speech',
  },
  {
    thought: 'JUDGING YOUR UNFORMATTED RESUME IN COMPLETE SILENCE.',
    highlightWord: 'SILENCE.',
    character: 'cat',
    pose: 'newspaper',
    expression: 'sideeye',
    bubbleStyle: 'thought',
  },
  {
    thought: 'I DID NOT PROCRASTINATE. I LET THE IDEA MARINATE.',
    highlightWord: 'MARINATE.',
    character: 'beanie',
    pose: 'tent',
    expression: 'cool',
    bubbleStyle: 'speech',
  },
  {
    thought: 'ME: 5 MINUTES OF REELS. ALSO ME: IT IS NOW 2:47 AM.',
    highlightWord: '2:47',
    character: 'headphones',
    pose: 'phone',
    expression: 'panicked',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'CARRYING FOUR TEXTBOOKS JUST FOR THE ACADEMIC AESTHETIC.',
    highlightWord: 'AESTHETIC.',
    character: 'curly',
    pose: 'books',
    expression: 'smirk',
    bubbleStyle: 'speech',
  },
  {
    thought: 'PER MY LAST EMAIL, PLEASE DO NOT EMAIL ME.',
    highlightWord: 'EMAIL,',
    character: 'cat',
    pose: 'coffee',
    expression: 'deadpan',
    bubbleStyle: 'speech',
  },
  {
    thought: 'DELETED ONE LINE OF CSS AND SUMMONED A NEW DIMENSION.',
    highlightWord: 'DIMENSION.',
    character: 'headphones',
    pose: 'laptop',
    expression: 'panicked',
    bubbleStyle: 'speech',
  },
  {
    thought: 'GROUP PROJECT STATUS: ME, MYSELF, AND TWO GHOSTS.',
    highlightWord: 'GHOSTS.',
    character: 'bun',
    pose: 'books',
    expression: 'sideeye',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'JUST NODDING CONFIDENTLY WHILE LEARNING IT LIVE.',
    highlightWord: 'CONFIDENTLY',
    character: 'pro',
    pose: 'genius',
    expression: 'cool',
    bubbleStyle: 'thought',
  },
  {
    thought: 'IT WORKED ON MY LAPTOP. SHIP MY LAPTOP TO PRODUCTION.',
    highlightWord: 'PRODUCTION.',
    character: 'cap',
    pose: 'signboard',
    expression: 'scheming',
    bubbleStyle: 'speech',
    signText: 'WORKS LOCAL',
  },
  {
    thought: 'ONE MORE PLAYLIST AND I WILL DEFINITELY START STUDYING.',
    highlightWord: 'DEFINITELY',
    character: 'headphones',
    pose: 'phone',
    expression: 'zen',
    bubbleStyle: 'thought',
  },
  {
    thought: 'MY BRAIN HAS 99 TABS OPEN AND 4 ARE PLAYING MUSIC.',
    highlightWord: '99',
    character: 'curly',
    pose: 'scribble',
    expression: 'panicked',
    bubbleStyle: 'speech',
  },
  {
    thought: 'READING THE NEWS JUST TO FEEL LIKE A FUNCTIONING ADULT.',
    highlightWord: 'ADULT.',
    character: 'beanie',
    pose: 'newspaper',
    expression: 'sideeye',
    bubbleStyle: 'thought',
  },
  {
    thought: 'WHO NEEDS SLEEP WHEN YOU HAVE UNTESTED OPTIMISM?',
    highlightWord: 'OPTIMISM?',
    character: 'dog',
    pose: 'signboard',
    expression: 'starstruck',
    bubbleStyle: 'speech',
    signText: 'NO SLEEP',
  },
  {
    thought: 'I FIXED ONE BUG AND POLITELY INTRODUCED THREE OTHERS.',
    highlightWord: 'POLITELY',
    character: 'spectacles',
    pose: 'laptop',
    expression: 'smirk',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'CAMPING INSIDE THIS STUDY TENT UNTIL THE OFFER ARRIVES.',
    highlightWord: 'OFFER',
    character: 'beanie',
    pose: 'tent',
    expression: 'zen',
    bubbleStyle: 'speech',
  },
  {
    thought: 'PRETENDING TO CHECK NOTES WHILE CHECKING THE MESS MENU.',
    highlightWord: 'MENU.',
    character: 'fresher',
    pose: 'phone',
    expression: 'scheming',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'INTERVIEWER: ANY QUESTIONS? ME: HOW GOOD IS THE COFFEE?',
    highlightWord: 'COFFEE?',
    character: 'pro',
    pose: 'coffee',
    expression: 'smirk',
    bubbleStyle: 'speech',
  },
  {
    thought: 'MY ONLY SKILL IS TURNING LAST-MINUTE PANIC INTO CLEAN UI.',
    highlightWord: 'PANIC',
    character: 'curly',
    pose: 'genius',
    expression: 'starstruck',
    bubbleStyle: 'speech',
  },
  {
    thought: 'DID YOU SAY PAID INTERNSHIP OR FREE EXPOSURE? CAREFUL.',
    highlightWord: 'PAID',
    character: 'cat',
    pose: 'signboard',
    expression: 'sideeye',
    bubbleStyle: 'speech',
    signText: 'PAID ONLY',
  },
  {
    thought: 'YES, I AM LISTENING. (PLANNING MY WEEKEND SIDE PROJECT.)',
    highlightWord: 'LISTENING.',
    character: 'spectacles',
    pose: 'newspaper',
    expression: 'scheming',
    bubbleStyle: 'thought',
  },
  {
    thought: 'IF NOBODY SAW THE CONSOLE ERROR, DID IT EVEN HAPPEN?',
    highlightWord: 'HAPPEN?',
    character: 'cap',
    pose: 'laptop',
    expression: 'cool',
    bubbleStyle: 'whisper',
  },
  {
    thought: 'CURRENTLY OUT OF OFFICE. PHYSICALLY INSIDE A BOOK FORT.',
    highlightWord: 'FORT.',
    character: 'bun',
    pose: 'tent',
    expression: 'zen',
    bubbleStyle: 'thought',
  },
  {
    thought: 'PUSHED DIRECTLY TO MAIN. LIVING ON PURE COURAGE.',
    highlightWord: 'COURAGE.',
    character: 'dog',
    pose: 'laptop',
    expression: 'cool',
    bubbleStyle: 'speech',
  },
  {
    thought: 'VIVA STRATEGY: SPEAK SLOWLY AND DRAW A BIG BOX DIAGRAM.',
    highlightWord: 'DIAGRAM.',
    character: 'fresher',
    pose: 'scribble',
    expression: 'scheming',
    bubbleStyle: 'thought',
  },
  {
    thought: 'I HAVE NO IDEA HOW, BUT ALL 18 TESTS JUST TURNED GREEN.',
    highlightWord: 'GREEN.',
    character: 'headphones',
    pose: 'genius',
    expression: 'starstruck',
    bubbleStyle: 'speech',
  },
  {
    thought: 'PLEASE DO NOT DISTURB. BUFFERING MY NEXT BIG IDEA.',
    highlightWord: 'BUFFERING',
    character: 'cat',
    pose: 'nap',
    expression: 'zen',
    bubbleStyle: 'thought',
  },
];

export const DEFAULT_STRIP_CONFIG: ComicStripConfig = {
  thought: WITTY_PROMPTS[0].thought,
  highlightWord: WITTY_PROMPTS[0].highlightWord,
  signText: 'NO PANIC',
  signature: '@ugbackpage',
  character: 'spectacles',
  pose: 'coffee',
  expression: 'smirk',
  bubbleStyle: 'thought',
  paperStyle: 'newsprint',
  accent: 'red',
  aspect: 'square',
};

const STOP_WORDS = new Set([
  'THE', 'AND', 'FOR', 'WITH', 'THAT', 'THIS', 'FROM', 'HAVE', 'YOUR', 'INTO',
  'ONLY', 'JUST', 'WHEN', 'WHAT', 'WILL', 'THEY', 'THEM', 'BEEN', 'VERY', 'ABOUT',
  'AFTER', 'BEFORE', 'OVER', 'UNDER', 'STILL', 'HERE', 'THERE', 'WHERE',
]);

export function validateThoughtInput(thought: string): string | null {
  const trimmed = thought.trim();
  if (!trimmed) {
    return 'Write a quick thought first—blank bubbles are too existential even for finals week.';
  }
  if (trimmed.length > 140) {
    return 'Keep your thought punchy (140 characters or fewer).';
  }
  return null;
}

export function pickSmartHighlightWord(thought: string): string {
  const words = thought
    .trim()
    .split(/\s+/)
    .filter((w) => w.replace(/[^a-zA-Z0-9%]/g, '').length >= 4);

  for (let i = words.length - 1; i >= 0; i--) {
    const clean = words[i].replace(/[^a-zA-Z0-9%]/g, '').toUpperCase();
    if (!STOP_WORDS.has(clean)) {
      return words[i];
    }
  }
  return words[0] ?? '';
}

export interface HighlightSegments {
  before: string;
  match: string;
  after: string;
}

export function findHighlightSegments(
  text: string,
  highlightWord: string
): HighlightSegments | null {
  const target = highlightWord.trim();
  if (!target) return null;
  const idx = text.toUpperCase().indexOf(target.toUpperCase());
  if (idx === -1) return null;
  return {
    before: text.slice(0, idx),
    match: text.slice(idx, idx + target.length),
    after: text.slice(idx + target.length),
  };
}

/**
 * Deterministically wraps uppercase bubble text so exported SVGs/PNGs stay crisp and never clip.
 */
export function wrapComicLines(text: string, maxCharsPerLine = 26, maxLines = 4): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return ['...'];

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (word.length > maxCharsPerLine) {
        current = word.slice(0, maxCharsPerLine - 1) + '…';
      } else {
        current = word;
      }
      if (lines.length >= maxLines - 1) break;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines.slice(0, maxLines);
}

function pickDistinct<T>(items: T[], exclude: T, rng: () => number): T {
  const pool = items.filter((item) => item !== exclude);
  const source = pool.length > 0 ? pool : items;
  const idx = Math.floor(rng() * source.length);
  return source[Math.max(0, Math.min(source.length - 1, idx))];
}

/**
 * Generates a fresh, non-repeating, cunning comic combo for "Surprise Me"
 * across all 10 characters, 10 poses, 8 expressions, 36 witty prompts, 6 papers, and 18 slogans.
 */
export function generateSurpriseConfig(
  previous: ComicStripConfig,
  recentThoughts: string[] = [],
  rng: () => number = Math.random
): ComicStripConfig {
  const recentSet = new Set(recentThoughts.slice(-12));
  const freshPrompts = WITTY_PROMPTS.filter(
    (p) => p.thought !== previous.thought && !recentSet.has(p.thought)
  );
  const promptPool = freshPrompts.length > 0 ? freshPrompts : WITTY_PROMPTS;
  const chosenPrompt = promptPool[Math.floor(rng() * promptPool.length)];

  // 50% curated iconic character/pose match, 50% wild hilarious mashup (always distinct from previous!)
  const useWildMashup = rng() >= 0.45;
  const character = useWildMashup
    ? pickDistinct(ALL_CHARACTERS, previous.character, rng)
    : chosenPrompt.character !== previous.character
    ? chosenPrompt.character
    : pickDistinct(ALL_CHARACTERS, previous.character, rng);

  const pose = useWildMashup
    ? pickDistinct(ALL_POSES, previous.pose, rng)
    : chosenPrompt.pose !== previous.pose
    ? chosenPrompt.pose
    : pickDistinct(ALL_POSES, previous.pose, rng);

  const expression = useWildMashup
    ? pickDistinct(ALL_EXPRESSIONS, previous.expression, rng)
    : chosenPrompt.expression !== previous.expression
    ? chosenPrompt.expression
    : pickDistinct(ALL_EXPRESSIONS, previous.expression, rng);

  const bubbleStyle = pickDistinct(ALL_BUBBLES, previous.bubbleStyle, rng);
  const paperStyle = pickDistinct(ALL_PAPERS, previous.paperStyle, rng);
  const accent = pickDistinct(ALL_ACCENTS, previous.accent, rng);
  const signText =
    chosenPrompt.signText ?? pickDistinct(SIGNBOARD_SLOGANS, previous.signText, rng);
  const signature = pickDistinct(WITTY_SIGNATURES, previous.signature, rng);

  return {
    ...previous,
    thought: chosenPrompt.thought,
    highlightWord: chosenPrompt.highlightWord,
    character,
    pose,
    expression,
    bubbleStyle,
    paperStyle,
    accent,
    signText,
    signature,
  };
}

export function createSavedStrip(config: ComicStripConfig): SavedComicStrip {
  return {
    ...config,
    thought: config.thought.trim(),
    highlightWord: config.highlightWord.trim(),
    signText: config.signText.trim() || 'SHIP IT',
    signature: config.signature.trim(),
    id: `strip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
  };
}

export function buildShareText(config: ComicStripConfig): string {
  const quote = config.thought.trim();
  const sig = config.signature.trim();
  return `"${quote}"${sig ? ` — ${sig}` : ''} · Drawn on The UG Backpage Comic Lab`;
}

import React from 'react';

interface CastSvgProps {
  className?: string;
}

/**
 * 1. Glasses Mentor with "THE TIMES OF TECH" newspaper & curious junior peeking over shoulder
 */
export function MentorWithPaper({ className = 'w-48 h-40' }: CastSvgProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} role="img" aria-label="Mentor reading The Times of Tech newspaper while a student peeks over their shoulder">
      {/* Side table with tiny tea cup */}
      <path d="M22 142 Q 42 134, 62 142 L60 156 M26 143 L24 156" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 135 L48 135 L46 142 L38 142 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="1.9" />
      <path d="M40 128 Q 38 124, 42 121" stroke="#E63946" strokeWidth="1.8" strokeLinecap="round" />

      {/* Armchair back */}
      <path d="M98 44 Q 134 38, 168 48 L174 148 M92 64 L88 150" stroke="#111111" strokeWidth="2.3" strokeLinecap="round" />

      {/* Curious junior peeking from left */}
      <g id="peeking-junior">
        <ellipse cx="82" cy="64" rx="12" ry="12" fill="#FAF9F6" stroke="#111111" strokeWidth="2.2" />
        <path d="M70 63 C70 50, 94 50, 94 62 C88 57, 76 57, 70 63 Z" fill="#111111" />
        <circle cx="84" cy="64" r="1.8" fill="#111111" />
        <circle cx="90" cy="64" r="1.8" fill="#111111" />
        <path d="M91 74 Q 100 76, 106 82" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Mentor in armchair */}
      <g id="glasses-mentor">
        <ellipse cx="132" cy="59" rx="15" ry="16" fill="#FAF9F6" stroke="#111111" strokeWidth="2.4" />
        <path d="M117 57 C118 42, 146 42, 147 57 C140 50, 124 50, 117 57 Z" fill="#111111" />
        {/* Round spectacles */}
        <circle cx="126" cy="59" r="4.8" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <circle cx="138" cy="59" r="4.8" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <path d="M131 59 L133 59" stroke="#111111" strokeWidth="1.9" />
        <circle cx="126" cy="59" r="1.4" fill="#111111" />
        <circle cx="138" cy="59" r="1.4" fill="#111111" />
        <path d="M128 68 Q 132 71, 136 68" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

        {/* Legs under newspaper */}
        <path d="M118 134 L118 156 L110 158 M142 134 L144 156 L152 158" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />

        {/* Wide folded newspaper */}
        <path d="M96 86 L132 95 L168 82 L173 130 L134 140 L94 131 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M132 95 L134 140" stroke="#111111" strokeWidth="2.1" />
        {/* Left column lines */}
        <path d="M102 98 L125 103 M102 106 L125 111 M102 114 L123 118 M102 122 L124 126" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />
        {/* Right page masthead */}
        <text x="152" y="102" textAnchor="middle" fill="#111111" fontFamily="Patrick Hand SC, cursive" fontSize="11" fontWeight="bold">
          THE
        </text>
        <text x="152" y="114" textAnchor="middle" fill="#2563EB" fontFamily="Patrick Hand SC, cursive" fontSize="12" fontWeight="bold">
          TIMES
        </text>
        <text x="152" y="125" textAnchor="middle" fill="#111111" fontFamily="Patrick Hand SC, cursive" fontSize="10">
          OF TECH
        </text>
      </g>
    </svg>
  );
}

/**
 * 2. Chaos Thinker in front of framed wall scribble
 */
export function ChaosThinker({ className = 'w-48 h-40' }: CastSvgProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} role="img" aria-label="Student pondering a framed tangled scribble representing chaotic code">
      {/* Framed wall painting of tangled black ink scribble */}
      <rect x="108" y="34" width="82" height="72" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
      <path
        d="M124 72 C116 54, 142 42, 152 58 C162 42, 180 54, 172 70 C184 78, 172 98, 156 90 C142 100, 120 92, 130 76 C138 62, 166 64, 158 80 C148 92, 126 78, 144 62 C156 52, 174 74, 150 84"
        stroke="#111111"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* One clean blue arrow untangling out the bottom right */}
      <path d="M168 88 Q 186 94, 198 86" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M193 83 L200 85 L196 92" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Student pointing/thinking */}
      <g id="thinker">
        <ellipse cx="62" cy="70" rx="14" ry="15" fill="#FAF9F6" stroke="#111111" strokeWidth="2.4" />
        <path d="M48 69 C48 52, 76 52, 76 69 C70 61, 54 61, 48 69 Z" fill="#111111" />
        <circle cx="59" cy="70" r="2" fill="#111111" />
        <circle cx="68" cy="70" r="2" fill="#111111" />
        <path d="M60 79 L67 79" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

        {/* Tunic/shirt */}
        <path d="M50 86 L74 86 L82 134 L42 134 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Gesturing arm */}
        <path d="M75 94 Q 90 92, 95 78" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M49 95 Q 38 106, 44 118" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
        {/* Legs */}
        <path d="M55 134 L54 157 L47 159 M70 134 L71 157 L78 159" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 3. Excited Mascot Dog & Student with Leash/Notification
 */
export function MascotDog({ className = 'w-48 h-40' }: CastSvgProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} role="img" aria-label="Excited solid black ink dog looking up at a student">
      {/* Solid black ink silhouette dog with perked ears & wagging tail */}
      <g id="ink-dog">
        <path
          d="M42 114 C46 98, 76 98, 92 104 L108 90 L114 82 L117 91 L126 93 C127 98, 121 103, 114 104 L103 119 L102 152 L93 152 L91 130 L64 130 L61 152 L52 152 L53 128 C44 126, 39 120, 42 114 Z"
          fill="#111111"
        />
        {/* Wagging tail + red motion lines */}
        <path d="M44 112 Q 30 96, 36 82" stroke="#111111" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M25 88 L30 91 M26 78 L32 82" stroke="#E63946" strokeWidth="2.1" strokeLinecap="round" />
        {/* Red collar */}
        <path d="M98 101 L108 109" stroke="#E63946" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Student holding coiled leash */}
      <g id="dog-owner">
        <ellipse cx="168" cy="64" rx="14" ry="15" fill="#FAF9F6" stroke="#111111" strokeWidth="2.4" />
        <path d="M154 63 C154 46, 182 46, 182 63 C176 56, 160 56, 154 63 Z" fill="#111111" />
        <circle cx="163" cy="64" r="2" fill="#111111" />
        <circle cx="172" cy="64" r="2" fill="#111111" />
        <path d="M163 72 Q 168 76, 173 72" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

        <path d="M155 81 L180 81 L186 128 L148 128 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M160 128 L158 152 L151 154 M174 128 L176 152 L183 154" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
        {/* Arm holding leash */}
        <path d="M155 89 Q 138 92, 134 102" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M134 102 C122 126, 146 138, 148 118 C148 106, 134 106, 134 102 Z" stroke="#111111" strokeWidth="2.1" fill="none" />
      </g>
    </svg>
  );
}

/**
 * 4. Library Napper buried under teetering textbook stacks
 */
export function LibraryNapper({ className = 'w-48 h-40' }: CastSvgProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} role="img" aria-label="Tired undergraduate student napping face-down on a library table buried in textbooks">
      {/* Tiny zZz thought cloud */}
      <g id="sleep-cloud">
        <path
          d="M96 34 C90 34, 88 24, 96 22 C98 14, 114 14, 118 22 C126 23, 124 34, 116 34 Z"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2.1"
        />
        <text x="107" y="29" textAnchor="middle" fill="#111111" fontFamily="Patrick Hand, cursive" fontSize="11" fontWeight="bold">
          zZz
        </text>
        <circle cx="107" cy="41" r="2.2" fill="#111111" />
        <circle cx="109" cy="48" r="1.6" fill="#111111" />
      </g>

      {/* Sleeping student head resting on arms behind desk */}
      <ellipse cx="110" cy="70" rx="14" ry="12" fill="#FAF9F6" stroke="#111111" strokeWidth="2.3" />
      <path d="M96 68 C98 54, 122 54, 124 68 C116 62, 104 62, 96 68 Z" fill="#111111" />
      {/* Closed sleeping eyes */}
      <path d="M103 71 Q 106 74, 109 71 M113 71 Q 116 74, 119 71" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />

      {/* Library Desk */}
      <path d="M24 84 L196 84 L204 128 L16 128 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 128 L30 158 M188 128 L190 158" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />

      {/* Left Stack of Textbooks */}
      <g id="left-books">
        <rect x="34" y="96" width="44" height="10" fill="#FAF9F6" stroke="#111111" strokeWidth="2.1" />
        <rect x="38" y="86" width="42" height="10" fill="#111111" stroke="#111111" strokeWidth="2" />
        <rect x="35" y="75" width="45" height="11" fill="#FFFFFF" stroke="#111111" strokeWidth="2.1" />
        <rect x="40" y="65" width="40" height="10" fill="#FAF9F6" stroke="#111111" strokeWidth="2.1" />
        {/* Red bookmark ribbon sticking out */}
        <path d="M78 80 L92 84 L88 90 L78 86 Z" fill="#E63946" stroke="#111111" strokeWidth="1.6" />
      </g>

      {/* Open book in center */}
      <path d="M92 94 L110 98 L128 94 L132 114 L110 118 L88 114 Z" fill="#FAF9F6" stroke="#111111" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M110 98 L110 118" stroke="#111111" strokeWidth="1.8" />

      {/* Right Stack of Textbooks */}
      <g id="right-books">
        <rect x="142" y="94" width="44" height="11" fill="#FFFFFF" stroke="#111111" strokeWidth="2.1" />
        <rect x="145" y="83" width="40" height="11" fill="#2563EB" stroke="#111111" strokeWidth="2.1" />
        <rect x="140" y="73" width="44" height="10" fill="#FAF9F6" stroke="#111111" strokeWidth="2.1" />
      </g>
    </svg>
  );
}

/**
 * 5. Defiant Student standing next to black signboard "IMPOSTOR SYNDROME"
 */
export function DefiantStudent({ className = 'w-48 h-40' }: CastSvgProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} role="img" aria-label="Defiant student standing with hands on hips next to an Impostor Syndrome sign">
      {/* Black comic signboard */}
      <path d="M40 156 L40 94 M84 156 L84 94" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="22" y="38" width="80" height="58" rx="4" fill="#111111" stroke="#111111" strokeWidth="2.2" />
      <text x="62" y="61" textAnchor="middle" fill="#FAF9F6" fontFamily="Patrick Hand SC, cursive" fontSize="13" letterSpacing="0.8">
        IMPOSTOR
      </text>
      <text x="62" y="80" textAnchor="middle" fill="#E63946" fontFamily="Patrick Hand SC, cursive" fontSize="13" letterSpacing="0.8">
        SYNDROME
      </text>

      {/* Defiant student */}
      <g id="defiant-student">
        <ellipse cx="152" cy="64" rx="14" ry="15" fill="#FAF9F6" stroke="#111111" strokeWidth="2.4" />
        <path d="M138 64 C138 46, 166 46, 166 64 C160 56, 144 56, 138 64 Z" fill="#111111" />
        <circle cx="147" cy="64" r="2" fill="#111111" />
        <circle cx="157" cy="64" r="2" fill="#111111" />
        {/* Determined brow & confident smile */}
        <path d="M144 59 L150 61 M160 59 L154 61" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M147 73 Q 152 76, 158 72" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

        {/* Body with hands on hips */}
        <path d="M140 81 L164 81 L172 128 L132 128 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M139 88 L124 102 L136 112" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M165 88 L180 102 L168 112" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Confident stride */}
        <path d="M145 128 L142 154 L134 156 M160 128 L164 154 L173 156" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 6. Cozy Vibe-Creator inside a minimal ink study tent with warm lamp & stack of projects
 */
export function VibeTent({ className = 'w-48 h-40' }: CastSvgProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} role="img" aria-label="Student peacefully building inside a cozy study tent with a lamp">
      {/* Minimal ink study tent */}
      <path d="M22 154 L26 84 L110 26 L194 84 L198 154 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Tent door flaps */}
      <path d="M110 26 L74 154 M110 26 L148 154" stroke="#111111" strokeWidth="2" strokeDasharray="4 4" />
      {/* Small moon window */}
      <rect x="96" y="74" width="28" height="24" fill="#111111" />
      <path d="M114 80 A 7 7 0 1 0 114 92 A 5 5 0 1 1 114 80 Z" fill="#FAF9F6" />

      {/* Stack of project crates on left */}
      <rect x="38" y="114" width="38" height="38" fill="#FAF9F6" stroke="#111111" strokeWidth="2.2" />
      <path d="M44 126 L70 126 M44 138 L70 138" stroke="#111111" strokeWidth="1.9" />
      <rect x="46" y="118" width="8" height="7" fill="#2563EB" />
      <rect x="57" y="130" width="9" height="7" fill="#E63946" />

      {/* Warm little desk lamp */}
      <path d="M98 154 L114 154 M106 154 L106 132" stroke="#111111" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M96 132 L116 132 L112 120 L100 120 Z" fill="#E63946" stroke="#111111" strokeWidth="2.1" strokeLinejoin="round" />

      {/* Cozy student sitting with laptop */}
      <g id="cozy-student">
        <ellipse cx="158" cy="112" rx="12" ry="12" fill="#FAF9F6" stroke="#111111" strokeWidth="2.3" />
        <path d="M146 111 C146 98, 170 98, 170 111 C164 105, 152 105, 146 111 Z" fill="#111111" />
        <circle cx="154" cy="112" r="1.8" fill="#111111" />
        <circle cx="162" cy="112" r="1.8" fill="#111111" />
        <path d="M154 118 Q 158 121, 162 118" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M144 152 Q 150 126, 168 126 L176 152 Z" fill="#111111" />
        {/* Tiny laptop on lap */}
        <path d="M126 140 L144 146 L140 153 L122 150 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
      </g>
    </svg>
  );
}

/**
 * Compact inked head avatars for Mentors & Campus Student Quotes
 */
export function InkHeadAvatar({
  variant,
  className = 'w-14 h-14',
}: {
  variant: 'glasses' | 'headphones' | 'bun' | 'cap' | 'tuft';
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="58" height="58" fill="#FAF9F6" stroke="#111111" strokeWidth="2.4" />
      {/* Shoulders */}
      <path d="M14 60 Q 32 45, 50 60" fill="#111111" />
      {/* Head */}
      <ellipse cx="32" cy="31" rx="14" ry="15" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />

      {variant === 'glasses' && (
        <>
          <path d="M18 29 C18 14, 46 14, 46 29 C40 22, 24 22, 18 29 Z" fill="#111111" />
          <circle cx="26" cy="31" r="4.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.9" />
          <circle cx="38" cy="31" r="4.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.9" />
          <path d="M30.5 31 L33.5 31" stroke="#111111" strokeWidth="1.8" />
          <circle cx="26" cy="31" r="1.4" fill="#111111" />
          <circle cx="38" cy="31" r="1.4" fill="#111111" />
          <path d="M28 39 Q 32 42, 36 39" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}

      {variant === 'headphones' && (
        <>
          <path d="M16 30 C16 12, 48 12, 48 30" stroke="#2563EB" strokeWidth="3.2" fill="none" />
          <rect x="13" y="26" width="5" height="10" rx="2" fill="#2563EB" stroke="#111111" strokeWidth="1.6" />
          <rect x="46" y="26" width="5" height="10" rx="2" fill="#2563EB" stroke="#111111" strokeWidth="1.6" />
          <path d="M19 28 C20 17, 44 17, 45 28 C38 22, 26 22, 19 28 Z" fill="#111111" />
          <circle cx="27" cy="31" r="1.9" fill="#111111" />
          <circle cx="37" cy="31" r="1.9" fill="#111111" />
          <path d="M28 39 Q 32 42, 36 39" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}

      {variant === 'bun' && (
        <>
          <circle cx="32" cy="12" r="6" fill="#111111" />
          <path d="M18 30 C18 16, 46 16, 46 30 C40 23, 24 23, 18 30 Z" fill="#111111" />
          <circle cx="27" cy="31" r="1.9" fill="#111111" />
          <circle cx="37" cy="31" r="1.9" fill="#111111" />
          <path d="M28 39 Q 32 43, 36 38" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M26 15 L38 15" stroke="#E63946" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {variant === 'cap' && (
        <>
          <path d="M17 26 C18 14, 46 14, 47 26 Z" fill="#111111" />
          <path d="M16 26 L53 26" stroke="#E63946" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="27" cy="32" r="1.9" fill="#111111" />
          <circle cx="37" cy="32" r="1.9" fill="#111111" />
          <path d="M28 40 Q 32 43, 36 39" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}

      {variant === 'tuft' && (
        <>
          <path d="M18 29 C18 15, 46 15, 46 29 C38 22, 26 22, 18 29 Z" fill="#111111" />
          <path d="M28 16 Q 31 8, 36 16" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <circle cx="27" cy="31" r="1.9" fill="#111111" />
          <circle cx="37" cy="31" r="1.9" fill="#111111" />
          <path d="M27 39 Q 32 43, 37 39" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

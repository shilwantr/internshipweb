import React from 'react';

export interface CharacterSvgProps {
  className?: string;
  isActive?: boolean;
  accentColor?: string;
}

/**
 * Stage 1: The Confused Kid (Pre-College / Fresh Admit)
 * Shorter stature, messy tuft of solid-black hair, oversized tee, shorts, sneakers,
 * holding crumpled timetable and looking up at black signpost "WHAT NEXT?".
 */
export function ProtagonistKid({ className = 'w-56 h-56' }: CharacterSvgProps) {
  return (
    <svg viewBox="0 0 240 220" fill="none" className={className} role="img" aria-label="Confused fresh admit looking at a What Next signpost">
      {/* Ground ink stroke */}
      <path d="M18 202 Q 120 198, 224 202" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />

      {/* Black comic signpost on left */}
      <g id="signpost">
        <path d="M58 201 L59 108" stroke="#111111" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M22 60 Q 60 57, 98 60 L96 110 Q 60 112, 24 109 Z" fill="#111111" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="60" y="81" textAnchor="middle" fill="#FAF9F6" fontFamily="Patrick Hand SC, cursive" fontSize="14" letterSpacing="1">
          WHAT
        </text>
        <text x="60" y="99" textAnchor="middle" fill="#FAF9F6" fontFamily="Patrick Hand SC, cursive" fontSize="14" letterSpacing="1">
          NEXT?
        </text>
      </g>

      {/* Floating red question mark */}
      <g id="question-mark">
        <path
          d="M150 44 C150 36, 162 35, 163 42 C164 48, 156 50, 156 56"
          stroke="#E63946"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="156" cy="64" r="2.3" fill="#E63946" />
      </g>

      {/* Kid Protagonist */}
      <g id="protagonist-kid">
        {/* Sneakers */}
        <path d="M142 195 Q 134 196, 134 201 L 149 201 Q 150 196, 146 195 Z" fill="#111111" />
        <path d="M162 195 Q 160 201, 175 201 Q 176 196, 168 195 Z" fill="#111111" />
        {/* Legs */}
        <path d="M146 172 L145 196" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M164 172 L166 196" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
        {/* Shorts */}
        <path d="M139 156 L171 156 L173 173 L158 173 L155 166 L152 173 L137 173 Z" fill="#111111" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
        {/* Oversized paper-white t-shirt */}
        <path d="M137 118 Q 155 113, 173 118 L178 158 Q 155 161, 132 158 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Left arm holding crumpled timetable */}
        <path d="M136 123 Q 118 134, 121 148" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <g id="timetable">
          <path d="M104 139 L123 136 L126 156 L106 159 Z" fill="#FAF9F6" stroke="#111111" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M109 144 L119 143 M110 149 L121 148 M110 154 L117 153" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        {/* Right arm scratching/wondering */}
        <path d="M174 123 Q 190 135, 182 149" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

        {/* Head */}
        <g id="head">
          <ellipse cx="155" cy="96" rx="18" ry="19" fill="#FAF9F6" stroke="#111111" strokeWidth="2.5" />
          {/* Messy solid black hair tuft */}
          <path
            d="M137 94 C135 76, 150 69, 162 74 C168 70, 175 78, 173 93 C169 84, 160 83, 152 85 C144 85, 140 88, 137 94 Z"
            fill="#111111"
          />
          <path d="M150 74 Q 147 64, 156 71 Q 162 63, 164 74" fill="#111111" />
          {/* Ear */}
          <path d="M173 95 Q 178 96, 173 102" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          {/* Puzzled dot eyes looking left toward signpost */}
          <circle cx="147" cy="96" r="2.2" fill="#111111" />
          <circle cx="159" cy="96" r="2.2" fill="#111111" />
          {/* Small O-mouth */}
          <circle cx="153" cy="105" r="2.6" fill="none" stroke="#111111" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Stage 2: The College Kid (Comic Blue Backpack On, Stack of Books)
 */
export function ProtagonistCollege({ className = 'w-56 h-56' }: CharacterSvgProps) {
  return (
    <svg viewBox="0 0 240 220" fill="none" className={className} role="img" aria-label="College student wearing a comic blue backpack carrying books">
      {/* Subtle background college archway silhouette */}
      <g id="campus-gate" opacity="0.28">
        <path d="M24 200 L24 96 L46 96 L46 200" stroke="#111111" strokeWidth="2" />
        <path d="M194 200 L194 96 L216 96 L216 200" stroke="#111111" strokeWidth="2" />
        <path d="M20 96 Q 120 62, 220 96" stroke="#111111" strokeWidth="2" />
        <path d="M35 84 L205 84" stroke="#111111" strokeWidth="1.6" strokeDasharray="4 4" />
      </g>

      {/* Ground ink stroke */}
      <path d="M16 202 Q 120 199, 224 202" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />

      {/* Comic Blue Backpack behind shoulders */}
      <g id="backpack">
        <path
          d="M84 108 C72 110, 69 148, 76 156 L99 156 L99 108 Z"
          fill="#2563EB"
          stroke="#111111"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M75 134 L95 134" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M78 142 L92 142" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        {/* Top loop */}
        <path d="M84 108 C83 99, 93 99, 93 108" stroke="#111111" strokeWidth="2.3" fill="none" />
      </g>

      {/* College Student Body */}
      <g id="protagonist-college">
        {/* Walking black trousers & sneakers */}
        <path d="M107 156 L99 195 L88 199 L106 200 L116 164 L128 197 L144 200 L141 193 L127 156 Z" fill="#111111" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />

        {/* Hoodie / shirt */}
        <path d="M97 104 Q 116 99, 134 105 L134 158 Q 116 160, 96 157 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Blue backpack straps over front */}
        <path d="M102 104 Q 100 128, 103 146" stroke="#2563EB" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M102 104 Q 100 128, 103 146" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />

        {/* Arms holding teetering book stack */}
        <path d="M126 116 Q 146 125, 148 138" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M106 124 Q 130 138, 152 138" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

        {/* Teetering Stack of Textbooks + Red Sticky Note */}
        <g id="books">
          <path d="M142 131 L188 128 L189 140 L143 143 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M146 119 L192 121 L191 131 L145 130 Z" fill="#FAF9F6" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M140 106 L186 104 L188 117 L142 119 Z" fill="#111111" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M148 94 L190 96 L189 106 L147 104 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          {/* Red sticky note peeking out */}
          <path d="M188 112 L201 110 L199 122 L187 121 Z" fill="#E63946" stroke="#111111" strokeWidth="1.9" strokeLinejoin="round" />
        </g>

        {/* Head */}
        <g id="head">
          <ellipse cx="116" cy="82" rx="18" ry="19" fill="#FAF9F6" stroke="#111111" strokeWidth="2.5" />
          {/* Slightly neater hair */}
          <path
            d="M98 81 C97 62, 114 56, 128 63 C136 67, 136 77, 133 82 C127 72, 112 71, 98 81 Z"
            fill="#111111"
          />
          <circle cx="113" cy="82" r="2.2" fill="#111111" />
          <circle cx="124" cy="82" r="2.2" fill="#111111" />
          {/* Slightly stressed wavy mouth */}
          <path d="M114 91 Q 118 89, 122 92" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
          {/* Tiny sweat drop */}
          <path d="M103 74 Q 98 79, 103 81 Q 106 79, 103 74 Z" fill="#2563EB" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Stage 3: Joining Us — Mentorship & Building Portal
 * Student with headphones + lightbulb collaborating at build desk under "JOIN US" portal archway.
 */
export function ProtagonistWithUs({ className = 'w-60 h-56' }: CharacterSvgProps) {
  return (
    <svg viewBox="0 0 260 220" fill="none" className={className} role="img" aria-label="Student building a real project with a mentor under the Join Us archway">
      {/* Hand-drawn JOIN US comic archway portal */}
      <g id="portal">
        <path
          d="M24 200 L24 68 C24 24, 236 24, 236 68 L236 200"
          stroke="#111111"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M36 200 L36 72 C36 38, 224 38, 224 72 L224 200"
          stroke="#2563EB"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        {/* Archway stamp */}
        <rect x="86" y="20" width="88" height="28" fill="#FAF9F6" stroke="#111111" strokeWidth="2.4" />
        <text x="130" y="39" textAnchor="middle" fill="#E63946" fontFamily="Patrick Hand SC, cursive" fontSize="18" fontWeight="bold" letterSpacing="1.5">
          JOIN US
        </text>
      </g>

      {/* Ground line */}
      <path d="M14 202 Q 130 199, 246 202" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />

      {/* Glowing Lightbulb doodle above student */}
      <g id="lightbulb">
        <path d="M98 66 C98 57, 112 57, 112 66 C112 71, 108 73, 108 77 L102 77 C102 73, 98 71, 98 66 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
        <path d="M102 80 L108 80" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M105 51 L105 45 M92 56 L87 52 M118 56 L123 52" stroke="#E63946" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Desk with open notebook "PROJECT V1" & checklist */}
      <g id="build-desk">
        <path d="M52 152 L208 152 L204 162 L56 162 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M64 162 L62 201 M196 162 L198 201" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
        {/* Open notebook */}
        <path d="M88 151 L100 137 L134 139 L126 151 Z" fill="#FAF9F6" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Red checkmarks on sticky board */}
        <rect x="139" y="128" width="44" height="23" fill="#FFFFFF" stroke="#111111" strokeWidth="2.1" />
        <path d="M144 135 L147 138 L152 132" stroke="#E63946" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M156 135 L176 135" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M144 144 L147 147 L152 141" stroke="#E63946" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M156 144 L174 144" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Student leaning forward with energy */}
      <g id="protagonist-builder">
        {/* Torso */}
        <path d="M72 152 L76 118 Q 92 113, 108 119 L112 152 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Headphones around neck */}
        <path d="M81 118 Q 93 128, 104 118" stroke="#111111" strokeWidth="2.4" fill="none" />
        <rect x="78" y="117" width="7" height="10" rx="3" fill="#2563EB" stroke="#111111" strokeWidth="1.8" />
        <rect x="100" y="117" width="7" height="10" rx="3" fill="#2563EB" stroke="#111111" strokeWidth="1.8" />
        {/* Arms typing/sketching */}
        <path d="M107 125 Q 118 136, 114 146" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M75 126 Q 68 140, 86 147" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        {/* Head */}
        <g id="head">
          <ellipse cx="92" cy="99" rx="16" ry="17" fill="#FAF9F6" stroke="#111111" strokeWidth="2.5" />
          <path d="M76 98 C75 81, 90 77, 104 82 C110 85, 110 94, 107 98 C100 89, 86 89, 76 98 Z" fill="#111111" />
          <circle cx="90" cy="99" r="2.1" fill="#111111" />
          <circle cx="100" cy="99" r="2.1" fill="#111111" />
          {/* Big happy grin */}
          <path d="M90 107 Q 96 112, 102 106" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Friendly Glasses Mentor beside them */}
      <g id="mentor-helper">
        <path d="M164 152 L166 116 Q 182 111, 198 117 L200 152 Z" fill="#111111" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
        {/* White collar V */}
        <path d="M176 115 L182 127 L188 115" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
        {/* Pointing arm toward checklist */}
        <path d="M166 123 Q 152 128, 146 132" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="182" cy="96" rx="16" ry="17" fill="#FAF9F6" stroke="#111111" strokeWidth="2.5" />
        <path d="M166 93 C166 78, 198 78, 198 93 C190 86, 174 86, 166 93 Z" fill="#111111" />
        {/* Round spectacles */}
        <circle cx="176" cy="96" r="5" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <circle cx="188" cy="96" r="5" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <path d="M181 96 L183 96" stroke="#111111" strokeWidth="2" />
        <circle cx="176" cy="96" r="1.5" fill="#111111" />
        <circle cx="188" cy="96" r="1.5" fill="#111111" />
        <path d="M178 106 Q 182 109, 186 105" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Blue comic motion sparks */}
      <path d="M126 124 L132 119 M122 118 L124 111" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Stage 4: The Proper Pro (Leaving Us -> Career Ready)
 * Full upright adult posture, neat hair, crisp shirt + black blazer,
 * Left arm: sleek open laptop with #2563EB sticker.
 * Right hand: steaming takeaway coffee cup with #E63946 red sleeve & rising steam curls.
 */
export function ProtagonistPro({ className = 'w-60 h-60' }: CharacterSvgProps) {
  return (
    <svg viewBox="0 0 240 230" fill="none" className={className} role="img" aria-label="Confident career-ready graduate holding a laptop and steaming coffee cup">
      {/* Subtle celebratory starburst lines behind shoulders */}
      <g id="starburst">
        <path d="M46 66 L58 72" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M56 44 L66 54" stroke="#E63946" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M192 64 L180 71" stroke="#E63946" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M182 42 L173 53" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Ground ink stroke */}
      <path d="M22 212 Q 120 209, 218 212" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

      {/* Protagonist Pro */}
      <g id="protagonist-pro">
        {/* Crisp trousers & shoes */}
        <path d="M101 154 L99 205 L85 209 L109 210 L116 168 L124 210 L148 209 L136 204 L133 154 Z" fill="#111111" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Blazer + Crisp Collared Shirt */}
        <path d="M93 96 Q 117 91, 141 96 L142 156 L92 156 Z" fill="#111111" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Crisp white shirt center & collar */}
        <path d="M108 95 L117 132 L126 95 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
        {/* Red pocket square / tie accent */}
        <path d="M126 112 L134 112 L132 106 Z" fill="#E63946" />

        {/* Left arm holding sleek open laptop */}
        <path d="M93 105 Q 76 118, 82 135" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
        <g id="laptop">
          {/* Laptop screen */}
          <path d="M36 106 L80 100 L86 133 L42 139 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Comic Blue sticker on lid */}
          <rect x="53" y="113" width="14" height="11" rx="2" transform="rotate(-8 53 113)" fill="#2563EB" stroke="#111111" strokeWidth="1.6" />
          {/* Laptop base */}
          <path d="M42 139 L86 133 L97 141 L52 147 Z" fill="#111111" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* Right arm holding steaming takeaway coffee cup */}
        <path d="M141 105 Q 160 116, 166 126" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
        <g id="coffee-cup">
          {/* Cup body */}
          <path d="M161 112 L183 112 L179 144 L165 144 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          {/* Editorial Red coffee sleeve */}
          <path d="M163 122 L181 122 L180 134 L164 134 Z" fill="#E63946" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          {/* Lid */}
          <path d="M158 112 L186 112 L184 106 L160 106 Z" fill="#111111" stroke="#111111" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Rising hand-drawn steam curls */}
          <g id="steam">
            <path d="M167 101 Q 163 94, 168 88 T 166 78" stroke="#111111" strokeWidth="2" strokeLinecap="round" className="animate-steam-1" />
            <path d="M174 101 Q 171 93, 176 87 T 174 76" stroke="#111111" strokeWidth="2" strokeLinecap="round" className="animate-steam-2" />
            <path d="M181 101 Q 178 95, 182 90 T 180 81" stroke="#E63946" strokeWidth="1.8" strokeLinecap="round" className="animate-steam-3" />
          </g>
        </g>

        {/* Confident Upright Head */}
        <g id="head">
          <ellipse cx="117" cy="72" rx="18" ry="19" fill="#FAF9F6" stroke="#111111" strokeWidth="2.6" />
          {/* Neat styled hair */}
          <path
            d="M99 71 C98 51, 118 47, 131 54 C138 59, 136 69, 135 72 C128 62, 110 61, 99 71 Z"
            fill="#111111"
          />
          <path d="M135 71 Q 140 73, 135 78" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="112" cy="72" r="2.2" fill="#111111" />
          <circle cx="124" cy="72" r="2.2" fill="#111111" />
          {/* Confident warm smile */}
          <path d="M111 81 Q 118 87, 125 80" stroke="#111111" strokeWidth="2.3" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

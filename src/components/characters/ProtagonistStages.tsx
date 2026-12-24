import React from 'react';

export interface CharacterSvgProps {
  className?: string;
  isActive?: boolean;
  accentColor?: string;
}

const INK = '#191716';
const INK_SOFT = '#55504A';
const INK_FAINT = '#B8AFA1';
const PAPER = '#FBF8F3';
const PAPER_WASH = '#EFE8DC';
const PAPER_DEEP = '#E3D9C9';
const RED = '#D63342';
const BLUE = '#2155CD';
const BLUE_WASH = '#D8E3FA';

/**
 * Shared delicate editorial hatching ground shadow
 */
function SketchGround({
  cx = 130,
  rx = 46,
  y = 228,
}: {
  cx?: number;
  rx?: number;
  y?: number;
}) {
  return (
    <g aria-hidden="true">
      {/* Ground ink wash */}
      <ellipse cx={cx} cy={y} rx={rx} ry={4.2} fill={PAPER_DEEP} opacity="0.65" />
      {/* Diagonal fine nib cross-hatching */}
      <path
        d={`M${cx - rx + 10} ${y + 1} L${cx - rx + 16} ${y - 2}
            M${cx - rx + 22} ${y + 1.5} L${cx - rx + 28} ${y - 2}
            M${cx - rx + 34} ${y + 2} L${cx - rx + 40} ${y - 2.2}
            M${cx - 4} ${y + 2} L${cx + 2} ${y - 2.2}
            M${cx + 8} ${y + 1.8} L${cx + 14} ${y - 2}
            M${cx + 20} ${y + 1.5} L${cx + 26} ${y - 1.8}
            M${cx + 32} ${y + 1} L${cx + 38} ${y - 1.6}`}
        stroke={INK}
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.32"
      />
      {/* Delicate continuous horizon ink rule */}
      <path
        d={`M18 ${y + 1} Q 130 ${y - 2}, 262 ${y + 1}`}
        stroke={INK}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
    </g>
  );
}

/**
 * Stage 1: The Fresh Admit (Thoughtful, searching, pre-college sketch)
 * Realistic human proportions, fine variable-weight pen lines, soft paper washes,
 * minimal editorial red accent on the signpost tab and question doodle.
 */
export function ProtagonistKid({ className = 'w-64 h-60' }: CharacterSvgProps) {
  return (
    <svg
      viewBox="0 0 280 250"
      fill="none"
      className={className}
      role="img"
      aria-label="Thoughtful young student holding a folded timetable beside a What Next signpost"
    >
      {/* Subtle architectural paper margin ticks */}
      <path d="M22 24 H34 M28 18 V30" stroke={INK_FAINT} strokeWidth="0.9" opacity="0.6" />
      <path d="M248 44 H260 M254 38 V50" stroke={INK_FAINT} strokeWidth="0.9" opacity="0.6" />

      {/* Ground shadow & nib rule */}
      <SketchGround cx={170} rx={44} y={228} />
      <ellipse cx={68} cy={228} rx={16} ry={2.4} fill={PAPER_DEEP} opacity="0.55" />

      {/* Weathered Editorial Signpost */}
      <g id="signpost">
        <path
          d="M66 227 L67 62"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M69 226 L70 112"
          stroke={INK}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* Wooden grain scratches */}
        <path
          d="M67 160 L68 176 M67.5 190 L68.5 204 M67 128 L68 142"
          stroke={INK_SOFT}
          strokeWidth="0.6"
          opacity="0.5"
        />
        {/* Angled top board: WHAT */}
        <path
          d="M32 69 L104 65 L114 77 L104 89 L32 90 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M36 86 L102 85" stroke={INK_FAINT} strokeWidth="0.8" />
        <text
          x="69"
          y="81"
          textAnchor="middle"
          fill={INK}
          fontFamily="Patrick Hand SC, cursive"
          fontSize="12.5"
          letterSpacing="1.4"
        >
          WHAT NEXT?
        </text>
        {/* Lower directional ribbon */}
        <path
          d="M44 96 L94 99 L88 112 L44 109 Z"
          fill={RED}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="67"
          y="107.5"
          textAnchor="middle"
          fill={PAPER}
          fontFamily="Newsreader, Georgia, serif"
          fontStyle="italic"
          fontSize="8.5"
        >
          sem 01 →
        </text>
      </g>

      {/* Delicate floating question mark in margin */}
      <g id="question-mark" opacity="0.9">
        <path
          d="M150 42 C150 32, 164 31, 165 40 C166 47, 157 49, 157 57"
          stroke={RED}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="157" cy="64" r="1.8" fill={RED} />
        {/* Tiny ink accent dashes */}
        <path d="M142 36 L146 39 M171 34 L168 38" stroke={INK_FAINT} strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* Protagonist: Young Student with Realistic Sketch Anatomy */}
      <g id="protagonist-kid">
        {/* Back leg & canvas sneaker */}
        <path
          d="M161 174 L158 214"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M168 174 L165 214"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Back shoe */}
        <path
          d="M144 222 C145 215, 154 214, 165 214 L167 224 L144 224 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M144 222 L167 222" stroke={INK} strokeWidth="1.2" />
        <path d="M152 216 L156 218 M155 215 L159 217" stroke={INK} strokeWidth="0.9" />

        {/* Front leg & canvas sneaker */}
        <path
          d="M178 174 L182 214"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M186 174 L189 214"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Front shoe */}
        <path
          d="M180 214 C191 214, 199 216, 200 223 L200 225 L178 225 L179 214 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M178 222.5 L200 222.5" stroke={INK} strokeWidth="1.2" />
        <path d="M187 216 L191 218 M190 215 L194 217" stroke={INK} strokeWidth="0.9" />

        {/* Relaxed socks */}
        <path d="M157 209 L166 209 L165.5 215 L157.5 215 Z" fill={PAPER_WASH} stroke={INK} strokeWidth="1.2" />
        <path d="M180.5 209 L189 209 L189.5 215 L181 215 Z" fill={PAPER_WASH} stroke={INK} strokeWidth="1.2" />

        {/* Tailored casual shorts with ink wash + pocket crease */}
        <path
          d="M150 153 L192 153 L195 178 L173 178 L170 164 L167 178 L148 178 Z"
          fill={PAPER_DEEP}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Subtle ink cross-hatching shadow on shorts */}
        <path
          d="M152 162 L159 156 M151 168 L163 158 M152 174 L165 162 M176 174 L189 162 M182 175 L193 166"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.28"
        />
        <path d="M170 153 L170 164" stroke={INK} strokeWidth="1" opacity="0.55" />

        {/* Oversized crewneck tee with natural shoulder drape & folds */}
        <path
          d="M148 112 C156 105, 184 105, 193 113 L199 154 C180 158, 160 158, 144 154 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Collar ribbing */}
        <path
          d="M161 107 Q 171 114, 181 107"
          stroke={INK}
          strokeWidth="1.4"
          fill="none"
        />
        {/* Subtle fabric drape lines */}
        <path
          d="M154 128 C153 136, 152 145, 151 151 M188 131 C189 140, 191 146, 192 151 M161 147 Q 172 150, 182 146"
          stroke={INK_SOFT}
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Left sleeve */}
        <path
          d="M148 112 L134 129 L145 135 L152 122"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Right sleeve */}
        <path
          d="M193 113 L206 130 L195 136 L190 123"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Right arm resting thoughtfully on hip / back of head gesture */}
        <path
          d="M201 134 C206 146, 200 157, 193 160"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M196 136 C199 145, 195 151, 190 154"
          stroke={INK}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
          fill="none"
        />

        {/* Left arm holding folded timetable */}
        <path
          d="M139 132 C133 142, 134 150, 141 152"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Crumpled timetable paper */}
        <g id="timetable">
          <path
            d="M114 140 L138 135 L143 161 L118 165 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M120 145 L133 142 M121 150 L136 147 M122 155 L134 153 M123 159 L131 158" stroke={INK_SOFT} strokeWidth="0.9" strokeLinecap="round" />
          <path d="M130 137 L133 162" stroke={INK_FAINT} strokeWidth="0.7" strokeDasharray="2 2" />
        </g>
        {/* Small delicate hand gripping paper */}
        <path
          d="M138 148 C142 147, 144 150, 142 153 C140 155, 137 154, 137 152"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.3"
        />

        {/* Neck with subtle shading */}
        <path
          d="M166 98 L166 108 M177 98 L178 108"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M167 101 Q 172 103, 176 101" stroke={INK_SOFT} strokeWidth="0.8" opacity="0.5" />

        {/* Realistic Sketch Head (three-quarter view looking left) */}
        <g id="head">
          {/* Face contour with jawline & chin */}
          <path
            d="M159 73 C158 63, 182 61, 187 75 C189 83, 186 95, 179 101 C172 105, 162 101, 159 93 C157 87, 157 80, 159 73 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Ear */}
          <path
            d="M186 82 C191 81, 192 89, 187 92"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M187.5 85 C189 85, 189 88, 187.5 89" stroke={INK_SOFT} strokeWidth="0.8" />

          {/* Textured messy ink-sketch hair */}
          <path
            d="M156 80 C152 67, 160 55, 173 56 C181 55, 188 60, 189 72 C190 77, 188 81, 185 82 C184 74, 179 68, 173 67 C167 66, 161 70, 156 80 Z"
            fill={INK}
          />
          {/* Loose hair wisps for natural sketch feel */}
          <path
            d="M161 58 Q 158 51, 166 56 M171 56 Q 173 49, 177 56 M157 74 C153 73, 152 77, 154 79"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Delicate sheen stroke in hair */}
          <path d="M165 61 Q 174 59, 181 64" stroke={PAPER} strokeWidth="0.9" opacity="0.5" strokeLinecap="round" />

          {/* Expressive thoughtful eyes looking toward signpost */}
          <path d="M161 79 Q 164 77.5, 168 79" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M174 79 Q 177.5 77.5, 181 79.5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="164" cy="83" rx="1.6" ry="1.9" fill={INK} />
          <ellipse cx="176.5" cy="83" rx="1.6" ry="1.9" fill={INK} />
          {/* Tiny nose line */}
          <path d="M168 85 L166.5 90 Q 168 91.5, 170 90.5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          {/* Slightly parted wondering mouth */}
          <path d="M166 95.5 Q 170 94.5, 173 96" stroke={INK} strokeWidth="1.25" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Stage 2: The College Student (Campus stride, structured blue backpack, books)
 */
export function ProtagonistCollege({ className = 'w-64 h-60' }: CharacterSvgProps) {
  return (
    <svg
      viewBox="0 0 280 250"
      fill="none"
      className={className}
      role="img"
      aria-label="College student walking purposefully with a blue canvas backpack and stack of textbooks"
    >
      {/* Delicate background campus archway sketch */}
      <g id="campus-gate" opacity="0.26">
        <path d="M30 228 L30 96 L48 96 L48 228" stroke={INK} strokeWidth="1.3" />
        <path d="M232 228 L232 96 L250 96 L250 228" stroke={INK} strokeWidth="1.3" />
        <path d="M26 96 Q 140 52, 254 96" stroke={INK} strokeWidth="1.4" />
        <path d="M48 106 Q 140 68, 232 106" stroke={INK} strokeWidth="0.8" strokeDasharray="3 3" />
        {/* Tiny architectural hatch lines */}
        <path d="M34 114 H44 M34 134 H44 M236 114 H246 M236 134 H246" stroke={INK} strokeWidth="0.7" />
      </g>

      <SketchGround cx={140} rx={58} y={228} />

      {/* Protagonist walking forward in mid-stride */}
      <g id="protagonist-college">
        {/* Structured Editorial Blue Canvas Backpack */}
        <g id="backpack">
          <path
            d="M90 109 C74 111, 70 148, 76 160 C79 164, 102 163, 106 160 L106 109 Z"
            fill={BLUE}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Flap seam & pocket */}
          <path d="M74 135 L103 135" stroke={INK} strokeWidth="1.3" />
          <path d="M78 144 L97 144" stroke={PAPER} strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
          {/* Hatching for volume */}
          <path d="M76 122 L83 115 M76 129 L88 117" stroke={INK} strokeWidth="0.7" opacity="0.35" />
          {/* Top loop */}
          <path d="M90 109 C89 99, 99 99, 99 109" stroke={INK} strokeWidth="1.6" fill="none" />
        </g>

        {/* Back leg striding */}
        <path
          d="M118 162 L98 214 L112 214 L129 166"
          fill={INK}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Back shoe */}
        <path
          d="M92 223 C94 216, 102 214, 113 214 L114 224 L92 224 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M92 222 L114 222" stroke={INK} strokeWidth="1.1" />

        {/* Front leg striding */}
        <path
          d="M132 162 L148 214 L161 213 L147 161"
          fill={INK}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Crisp trouser crease highlight */}
        <path d="M139 168 L153 211" stroke={PAPER} strokeWidth="0.8" opacity="0.35" />
        {/* Front shoe */}
        <path
          d="M148 214 C159 213, 169 216, 171 223 L171 225 L146 225 L148 214 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M146 222.5 L171 222.5" stroke={INK} strokeWidth="1.1" />

        {/* Casual Overshirt / Hoodie */}
        <path
          d="M104 103 C114 96, 136 96, 147 104 L152 161 C135 165, 116 164, 101 160 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Blue backpack strap over chest */}
        <path
          d="M111 101 C107 121, 109 138, 113 151"
          stroke={BLUE}
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M111 101 C107 121, 109 138, 113 151"
          stroke={INK}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Collar & hoodie drawstrings */}
        <path d="M122 100 Q 130 107, 138 100" stroke={INK} strokeWidth="1.4" fill="none" />
        <path d="M126 105 L125 121 M134 105 L136 119" stroke={INK_SOFT} strokeWidth="0.9" strokeLinecap="round" />
        {/* Fabric folds */}
        <path d="M122 146 Q 134 150, 144 146 M108 134 Q 116 138, 124 134" stroke={INK_SOFT} strokeWidth="0.85" opacity="0.55" />

        {/* Arms holding stack of books */}
        <path
          d="M142 114 C153 121, 159 129, 160 140"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M114 118 C122 132, 136 138, 157 139"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />

        {/* Realistic Teetering Stack of Textbooks */}
        <g id="books">
          {/* Bottom thick book */}
          <path
            d="M155 129 L212 125 L213 139 L156 143 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M161 134 L208 131 M161 138 L206 135" stroke={INK_FAINT} strokeWidth="0.8" />
          {/* Middle cream book */}
          <path
            d="M160 116 L216 118 L215 129 L159 128 Z"
            fill={PAPER_WASH}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Dark charcoal hardcover */}
          <path
            d="M152 103 L208 100 L210 114 L154 117 Z"
            fill={INK}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M159 109 L196 107" stroke={PAPER} strokeWidth="0.9" opacity="0.55" />
          {/* Top notebook */}
          <path
            d="M162 91 L211 93 L210 103 L161 101 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Editorial Red sticky bookmark */}
          <path
            d="M210 108 L225 106 L223 119 L209 118 Z"
            fill={RED}
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>

        {/* Neck */}
        <path d="M123 89 L122 99 M135 89 L136 99" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />

        {/* Realistic Head (three-quarter view looking right) */}
        <g id="head">
          <path
            d="M114 70 C114 58, 138 56, 144 70 C147 78, 144 90, 136 94 C128 97, 118 93, 115 84 C113 79, 113 74, 114 70 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Ear */}
          <path d="M114 77 C109 76, 109 84, 114 86" fill={PAPER} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          {/* Natural side-parted hair */}
          <path
            d="M112 75 C110 58, 122 49, 136 52 C144 54, 148 62, 145 70 C138 62, 124 62, 112 75 Z"
            fill={INK}
          />
          <path d="M123 55 Q 134 54, 141 61" stroke={PAPER} strokeWidth="0.9" opacity="0.45" strokeLinecap="round" />
          {/* Eyes & eyebrows */}
          <path d="M124 72.5 Q 127.5 71, 131 72.5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M135 72.5 Q 138.5 71, 142 73" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="128" cy="76.5" rx="1.5" ry="1.8" fill={INK} />
          <ellipse cx="139" cy="76.5" rx="1.5" ry="1.8" fill={INK} />
          {/* Nose */}
          <path d="M135 78 L137.5 82.5 Q 136 84, 133.5 83.5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          {/* Determined half-smile */}
          <path d="M128 88 Q 133 90, 138 87.5" stroke={INK} strokeWidth="1.25" strokeLinecap="round" />
          {/* Tiny blue focus drop */}
          <path d="M117 69 Q 113 73, 117 75 Q 119.5 73, 117 69 Z" fill={BLUE} opacity="0.8" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Stage 3: Joining Us — Studio Mentorship & First Ship
 * Two realistic editorial figures collaborating across an angled drafting desk
 * beneath a refined hand-drawn architectural arch.
 */
export function ProtagonistWithUs({ className = 'w-72 h-60' }: CharacterSvgProps) {
  return (
    <svg
      viewBox="0 0 300 250"
      fill="none"
      className={className}
      role="img"
      aria-label="Student collaborating with a senior mentor at a drafting desk under the Join Us archway"
    >
      {/* Minimal Architectural Studio Arch */}
      <g id="portal">
        <path
          d="M28 228 L28 84 C28 34, 272 34, 272 84 L272 228"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M38 228 L38 86 C38 45, 262 45, 262 86 L262 228"
          stroke={BLUE}
          strokeWidth="1.1"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        {/* Crisp editorial plaque */}
        <rect x="108" y="25" width="84" height="26" fill={PAPER} stroke={INK} strokeWidth="1.7" />
        <text
          x="150"
          y="42.5"
          textAnchor="middle"
          fill={RED}
          fontFamily="Patrick Hand SC, cursive"
          fontSize="14.5"
          letterSpacing="1.8"
        >
          JOIN US
        </text>
      </g>

      <SketchGround cx={150} rx={92} y={228} />

      {/* Minimal pendant bulb sketch */}
      <g id="lightbulb">
        <line x1="112" y1="45" x2="112" y2="62" stroke={INK} strokeWidth="1" opacity="0.55" />
        <path
          d="M105 70 C105 62, 119 62, 119 70 C119 75, 115 77, 115 80 L109 80 C109 77, 105 75, 105 70 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.5"
        />
        <path d="M109 83 L115 83" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M97 65 L92 62 M127 65 L132 62 M112 56 L112 51" stroke={RED} strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Drafting / Build Table */}
      <g id="build-desk">
        <path
          d="M54 170 L246 170 L242 180 L58 180 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Table legs with diagonal cross-brace */}
        <path d="M68 180 L65 227 M232 180 L235 227" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M67 204 L233 204" stroke={INK_FAINT} strokeWidth="1.1" />
        {/* Open sketchbook */}
        <path
          d="M96 169 L112 152 L152 154 L142 169 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M116 158 L142 159 M114 163 L137 164" stroke={INK_SOFT} strokeWidth="0.8" />
        {/* Crisp pinned checklist board */}
        <rect x="158" y="142" width="54" height="27" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <path d="M164 151 L167 154 L173 148" stroke={RED} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M178 151 L202 151" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
        <path d="M164 161 L167 164 L173 158" stroke={RED} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M178 161 L199 161" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* Left Figure: Student Building */}
      <g id="protagonist-builder">
        <path
          d="M74 170 L79 130 C88 122, 110 122, 120 131 L125 170 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Rolled sleeves & fabric folds */}
        <path d="M90 144 Q 100 148, 112 144" stroke={INK_SOFT} strokeWidth="0.8" opacity="0.5" />
        {/* Headphones around neck */}
        <path d="M88 128 Q 99 138, 111 128" stroke={INK} strokeWidth="1.8" fill="none" />
        <rect x="85" y="127" width="6.5" height="10" rx="2.8" fill={BLUE} stroke={INK} strokeWidth="1.3" />
        <rect x="107" y="127" width="6.5" height="10" rx="2.8" fill={BLUE} stroke={INK} strokeWidth="1.3" />
        {/* Arms leaning toward notebook */}
        <path d="M118 138 C128 148, 130 156, 127 163" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M78 140 C74 152, 84 160, 96 164" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Head */}
        <path
          d="M84 108 C84 96, 108 94, 114 108 C117 116, 114 126, 105 129 C96 132, 86 127, 84 118 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
        />
        <path
          d="M82 112 C80 96, 94 89, 107 93 C114 95, 117 102, 115 109 C108 101, 93 101, 82 112 Z"
          fill={INK}
        />
        <ellipse cx="97" cy="113" rx="1.4" ry="1.7" fill={INK} />
        <ellipse cx="107" cy="113" rx="1.4" ry="1.7" fill={INK} />
        <path d="M97 121.5 Q 103 125.5, 108 120.5" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Right Figure: Senior Mentor with Spectacles */}
      <g id="mentor-helper">
        {/* Tailored dark knit sweater */}
        <path
          d="M192 170 L195 127 C205 119, 227 119, 237 128 L240 170 Z"
          fill={INK}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Crisp shirt collar V */}
        <path d="M207 124 L216 138 L225 124 Z" fill={PAPER} stroke={INK} strokeWidth="1.2" />
        {/* Delicate blazer lapel sheen */}
        <path d="M200 138 L199 162 M232 138 L233 162" stroke={PAPER} strokeWidth="0.7" opacity="0.28" />
        {/* Pointing arm guiding checklist */}
        <path d="M194 134 C181 140, 174 144, 168 148" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />

        {/* Head */}
        <path
          d="M200 105 C200 92, 224 91, 230 105 C233 113, 229 124, 220 127 C211 129, 202 124, 200 115 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
        />
        <path
          d="M198 106 C198 89, 231 89, 231 106 C223 98, 206 98, 198 106 Z"
          fill={INK}
        />
        {/* Thin editorial round spectacles */}
        <circle cx="209" cy="110" r="4.8" fill={PAPER} stroke={INK} strokeWidth="1.4" />
        <circle cx="222" cy="110" r="4.8" fill={PAPER} stroke={INK} strokeWidth="1.4" />
        <line x1="213.8" y1="110" x2="217.2" y2="110" stroke={INK} strokeWidth="1.3" />
        <circle cx="208.5" cy="110" r="1.2" fill={INK} />
        <circle cx="221.5" cy="110" r="1.2" fill={INK} />
        <path d="M210 120 Q 215 123, 220 119.5" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Quiet studio motion ticks */}
      <path d="M138 134 L144 128 M133 128 L135 121" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

/**
 * Stage 4: The Proper Pro (Confident career-ready graduate)
 * Tall, natural upright posture, tailored blazer with lapels, slim laptop with
 * blue sticker, takeaway coffee cup with red sleeve and gentle rising steam.
 */
export function ProtagonistPro({ className = 'w-68 h-60' }: CharacterSvgProps) {
  return (
    <svg
      viewBox="0 0 280 250"
      fill="none"
      className={className}
      role="img"
      aria-label="Confident career-ready graduate in a tailored blazer holding a laptop and steaming coffee cup"
    >
      {/* Minimal distant editorial horizon accent rays */}
      <g id="starburst" opacity="0.65">
        <path d="M58 70 L72 77" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M68 47 L79 58" stroke={RED} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M222 68 L208 75" stroke={RED} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M211 46 L201 57" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      <SketchGround cx={140} rx={56} y={228} />

      {/* Protagonist Pro */}
      <g id="protagonist-pro">
        {/* Tailored Trousers with crisp crease */}
        <path
          d="M118 158 L113 216 L128 216 L138 172 L149 216 L165 216 L160 158 Z"
          fill={INK}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Subtle trouser highlights */}
        <path d="M123 166 L120 212 M153 166 L157 212" stroke={PAPER} strokeWidth="0.75" opacity="0.32" />

        {/* Leather Shoes / Crisp Minimal Sneakers */}
        <path
          d="M99 224 C102 216, 113 215, 128 215 L129 225 L99 225 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M99 222.5 L129 222.5" stroke={INK} strokeWidth="1.1" />
        <path
          d="M149 215 C163 215, 174 217, 177 224 L177 225 L149 225 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M149 222.5 L177 222.5" stroke={INK} strokeWidth="1.1" />

        {/* Tailored Editorial Blazer */}
        <path
          d="M107 97 C120 89, 158 89, 170 97 L173 160 L105 160 Z"
          fill={INK}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Crisp white shirt center */}
        <path
          d="M126 93 L139 138 L152 93 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Notched blazer lapels */}
        <path d="M125 94 L117 110 L127 116 L138 139" stroke={PAPER} strokeWidth="0.9" opacity="0.55" fill="none" />
        <path d="M153 94 L161 110 L151 116 L140 139" stroke={PAPER} strokeWidth="0.9" opacity="0.55" fill="none" />
        {/* Editorial Red pocket square */}
        <path d="M151 117 L161 117 L158 110 Z" fill={RED} />

        {/* Left arm holding slim modern laptop */}
        <path
          d="M107 107 C92 120, 92 134, 99 144"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <g id="laptop">
          {/* Lid */}
          <path
            d="M44 108 L94 101 L101 138 L51 145 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Subtle screen bezel / hatch */}
          <path d="M49 112 L90 106" stroke={INK_FAINT} strokeWidth="0.8" />
          {/* Editorial blue studio sticker */}
          <rect
            x="64"
            y="117"
            width="16"
            height="12"
            rx="1.8"
            transform="rotate(-8 64 117)"
            fill={BLUE_WASH}
            stroke={BLUE}
            strokeWidth="1.5"
          />
          {/* Keyboard base */}
          <path
            d="M51 145 L101 138 L113 146 L63 153 Z"
            fill={INK}
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>

        {/* Right arm holding steaming coffee cup */}
        <path
          d="M170 108 C184 119, 190 128, 196 136"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <g id="coffee-cup">
          {/* Paper cup */}
          <path
            d="M192 117 L218 117 L213 153 L197 153 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Red corrugated sleeve */}
          <path
            d="M194 128 L216 128 L215 142 L195 142 Z"
            fill={RED}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Subtle sleeve ribs */}
          <path d="M197 132 H213 M197 137 H213" stroke={PAPER} strokeWidth="0.6" opacity="0.4" />
          {/* Lid */}
          <path
            d="M189 117 L221 117 L218 110 L192 110 Z"
            fill={INK}
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Rising organic steam curls */}
          <g id="steam">
            <path d="M199 104 Q 194 96, 200 89 T 198 78" stroke={INK} strokeWidth="1.5" strokeLinecap="round" className="animate-steam-1" />
            <path d="M206 104 Q 202 95, 208 88 T 206 76" stroke={INK_SOFT} strokeWidth="1.35" strokeLinecap="round" className="animate-steam-2" />
            <path d="M213 104 Q 209 97, 214 91 T 212 81" stroke={RED} strokeWidth="1.3" strokeLinecap="round" className="animate-steam-3" />
          </g>
        </g>

        {/* Neck */}
        <path d="M132 82 L131 94 M147 82 L148 94" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />

        {/* Confident Upright Head */}
        <g id="head">
          <path
            d="M122 65 C122 50, 150 48, 156 64 C159 74, 155 86, 145 90 C135 93, 124 88, 122 78 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Ear */}
          <path d="M156 69 C161 68, 161 77, 156 79" fill={PAPER} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          {/* Neat styled hair */}
          <path
            d="M120 67 C118 47, 134 40, 148 44 C157 47, 160 56, 157 66 C149 56, 132 55, 120 67 Z"
            fill={INK}
          />
          <path d="M131 47 Q 143 45, 152 52" stroke={PAPER} strokeWidth="0.95" opacity="0.45" strokeLinecap="round" />
          {/* Brows & confident eyes */}
          <path d="M130 64 Q 134 62.5, 138 64" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M142 64 Q 146 62.5, 150 64" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="134" cy="68.5" rx="1.5" ry="1.8" fill={INK} />
          <ellipse cx="146" cy="68.5" rx="1.5" ry="1.8" fill={INK} />
          {/* Nose */}
          <path d="M141 70 L142.5 75 Q 141 76.5, 139 76" stroke={INK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          {/* Warm confident smile */}
          <path d="M134 80.5 Q 141 85.5, 148 79.5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

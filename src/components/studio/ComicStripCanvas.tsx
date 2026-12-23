import React from 'react';
import {
  findHighlightSegments,
  pickSmartHighlightWord,
  wrapComicLines,
  type ComicStripConfig,
  type StudioAccent,
  type StudioCharacterId,
  type StudioExpressionId,
  type StudioPoseId,
} from '../../utils/comicStudioLogic';

interface ComicStripCanvasProps {
  config: ComicStripConfig;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  className?: string;
}

function getAccentHex(accent: StudioAccent): { main: string; soft: string } {
  if (accent === 'blue') return { main: '#2563EB', soft: '#DBEAFE' };
  if (accent === 'ink') return { main: '#111111', soft: '#E8E5DE' };
  return { main: '#E63946', soft: '#FEE2E2' };
}

function renderFaceExpression(
  expression: StudioExpressionId,
  cx: number,
  cy: number,
  isGlasses: boolean,
  accentHex: string
) {
  return (
    <g id="face-expression">
      {/* Round spectacles when character is Spectacles (unless wearing cool shades) */}
      {isGlasses && expression !== 'cool' && (
        <g>
          <circle cx={cx - 7} cy={cy} r="5.5" fill="#FFFFFF" stroke="#111111" strokeWidth="2.1" />
          <circle cx={cx + 7} cy={cy} r="5.5" fill="#FFFFFF" stroke="#111111" strokeWidth="2.1" />
          <path d={`M${cx - 1.5} ${cy} L${cx + 1.5} ${cy}`} stroke="#111111" strokeWidth="2" />
        </g>
      )}

      {expression === 'deadpan' && (
        <>
          <path d={`M${cx - 10} ${cy - 3} L${cx - 4} ${cy - 3}`} stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path d={`M${cx + 4} ${cy - 3} L${cx + 10} ${cy - 3}`} stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <circle cx={cx - 7} cy={cy + 0.5} r="2" fill="#111111" />
          <circle cx={cx + 7} cy={cy + 0.5} r="2" fill="#111111" />
          <path d={`M${cx - 5} ${cy + 10} L${cx + 6} ${cy + 10}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {expression === 'smirk' && (
        <>
          <circle cx={cx - 7} cy={cy} r="2.2" fill="#111111" />
          <circle cx={cx + 7} cy={cy} r="2.2" fill="#111111" />
          <path d={`M${cx + 3} ${cy - 7} Q ${cx + 7} ${cy - 10}, ${cx + 11} ${cy - 7}`} stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
          <path d={`M${cx - 4} ${cy + 10} Q ${cx + 4} ${cy + 12}, ${cx + 9} ${cy + 6}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {expression === 'panicked' && (
        <>
          <circle cx={cx - 7} cy={cy} r="2.6" fill="#111111" />
          <circle cx={cx + 7} cy={cy} r="2.6" fill="#111111" />
          <path d={`M${cx - 11} ${cy - 6} L${cx - 4} ${cy - 8}`} stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
          <path d={`M${cx + 4} ${cy - 8} L${cx + 11} ${cy - 6}`} stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
          <ellipse cx={cx} cy={cy + 10} rx="3.4" ry="4" fill="none" stroke="#111111" strokeWidth="2.1" />
          <path d={`M${cx + 16} ${cy - 8} Q ${cx + 21} ${cy - 2}, ${cx + 16} ${cy + 1} Q ${cx + 12} ${cy - 2}, ${cx + 16} ${cy - 8} Z`} fill="#2563EB" />
        </>
      )}

      {expression === 'zen' && (
        <>
          <path d={`M${cx - 10} ${cy + 1} Q ${cx - 7} ${cy - 3}, ${cx - 4} ${cy + 1}`} stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
          <path d={`M${cx + 4} ${cy + 1} Q ${cx + 7} ${cy - 3}, ${cx + 10} ${cy + 1}`} stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
          <path d={`M${cx - 5} ${cy + 9} Q ${cx} ${cy + 14}, ${cx + 5} ${cy + 9}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {expression === 'scheming' && (
        <>
          <path d={`M${cx - 11} ${cy - 5} L${cx - 3} ${cy - 2}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M${cx + 11} ${cy - 5} L${cx + 3} ${cy - 2}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={cx - 6.5} cy={cy + 1} r="2" fill="#111111" />
          <circle cx={cx + 6.5} cy={cy + 1} r="2" fill="#111111" />
          <path d={`M${cx - 7} ${cy + 9} Q ${cx} ${cy + 15}, ${cx + 8} ${cy + 8}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {expression === 'sideeye' && (
        <>
          <ellipse cx={cx - 7} cy={cy} rx="4.2" ry="3.2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.7" />
          <ellipse cx={cx + 7} cy={cy} rx="4.2" ry="3.2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.7" />
          <circle cx={cx - 4.5} cy={cy} r="1.8" fill="#111111" />
          <circle cx={cx + 9.5} cy={cy} r="1.8" fill="#111111" />
          <path d={`M${cx - 5} ${cy + 10} Q ${cx} ${cy + 9}, ${cx + 6} ${cy + 11}`} stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
        </>
      )}

      {expression === 'starstruck' && (
        <>
          <path d={`M${cx - 7} ${cy - 4} L${cx - 7} ${cy + 4} M${cx - 11} ${cy} L${cx - 3} ${cy}`} stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M${cx + 7} ${cy - 4} L${cx + 7} ${cy + 4} M${cx + 3} ${cy} L${cx + 11} ${cy}`} stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M${cx - 7} ${cy + 8} Q ${cx} ${cy + 16}, ${cx + 7} ${cy + 8} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
        </>
      )}

      {expression === 'cool' && (
        <>
          {/* Crisp editorial ink sunglasses */}
          <rect x={cx - 14} y={cy - 4.5} width="12" height="8.5" rx="2" fill="#111111" />
          <rect x={cx + 2} y={cy - 4.5} width="12" height="8.5" rx="2" fill="#111111" />
          <path d={`M${cx - 2} ${cy - 1} L${cx + 2} ${cy - 1}`} stroke="#111111" strokeWidth="2.4" />
          <path d={`M${cx - 12} ${cy - 2} L${cx - 8} ${cy - 2} M${cx + 4} ${cy - 2} L${cx + 8} ${cy - 2}`} stroke="#FAF9F6" strokeWidth="1.5" strokeLinecap="round" />
          <path d={`M${cx - 4} ${cy + 10} Q ${cx + 3} ${cy + 12}, ${cx + 8} ${cy + 7}`} stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

function renderCharacterHead(
  character: Exclude<StudioCharacterId, 'dog' | 'cat'>,
  expression: StudioExpressionId,
  cx: number,
  cy: number,
  accentHex: string
) {
  return (
    <g id="character-head">
      {/* Curly back halo behind head for Curly Ace */}
      {character === 'curly' && (
        <g id="curly-halo">
          <circle cx={cx - 18} cy={cy - 16} r="10" fill="#111111" />
          <circle cx={cx} cy={cy - 23} r="11" fill="#111111" />
          <circle cx={cx + 18} cy={cy - 16} r="10" fill="#111111" />
          <circle cx={cx - 23} cy={cy - 2} r="8" fill="#111111" />
          <circle cx={cx + 23} cy={cy - 2} r="8" fill="#111111" />
        </g>
      )}

      {/* Over-ear headphones band behind head */}
      {character === 'headphones' && (
        <path
          d={`M${cx - 24} ${cy + 2} C${cx - 24} ${cy - 31}, ${cx + 24} ${cy - 31}, ${cx + 24} ${cy + 2}`}
          stroke={accentHex}
          strokeWidth="4.4"
          fill="none"
        />
      )}

      {/* Head oval */}
      <ellipse cx={cx} cy={cy} rx="21" ry="22" fill="#FAF9F6" stroke="#111111" strokeWidth="2.8" />
      <path d={`M${cx + 21} ${cy - 1} Q ${cx + 26} ${cy + 1}, ${cx + 21} ${cy + 7}`} stroke="#111111" strokeWidth="2.3" strokeLinecap="round" />

      {character === 'fresher' && (
        <>
          <path
            d={`M${cx - 21} ${cy - 2} C${cx - 23} ${cy - 24}, ${cx - 4} ${cy - 30}, ${cx + 9} ${cy - 25} C${cx + 17} ${cy - 29}, ${cx + 24} ${cy - 19}, ${cx + 21} ${cy - 3} C${cx + 14} ${cy - 13}, ${cx - 8} ${cy - 14}, ${cx - 21} ${cy - 2} Z`}
            fill="#111111"
          />
          <path d={`M${cx - 4} ${cy - 24} Q ${cx - 8} ${cy - 36}, ${cx + 3} ${cy - 27} Q ${cx + 10} ${cy - 36}, ${cx + 12} ${cy - 23}`} fill="#111111" />
        </>
      )}

      {character === 'spectacles' && (
        <path
          d={`M${cx - 21} ${cy - 4} C${cx - 20} ${cy - 26}, ${cx + 20} ${cy - 26}, ${cx + 21} ${cy - 4} C${cx + 12} ${cy - 14}, ${cx - 12} ${cy - 14}, ${cx - 21} ${cy - 4} Z`}
          fill="#111111"
        />
      )}

      {character === 'bun' && (
        <>
          <circle cx={cx} cy={cy - 28} r="9" fill="#111111" />
          <path d={`M${cx - 8} ${cy - 22} L${cx + 8} ${cy - 22}`} stroke={accentHex} strokeWidth="3.5" strokeLinecap="round" />
          <path
            d={`M${cx - 21} ${cy - 2} C${cx - 21} ${cy - 23}, ${cx + 21} ${cy - 23}, ${cx + 21} ${cy - 2} C${cx + 12} ${cy - 12}, ${cx - 12} ${cy - 12}, ${cx - 21} ${cy - 2} Z`}
            fill="#111111"
          />
        </>
      )}

      {character === 'cap' && (
        <>
          <path d={`M${cx - 21} ${cy - 7} C${cx - 20} ${cy - 27}, ${cx + 20} ${cy - 27}, ${cx + 21} ${cy - 7} Z`} fill="#111111" />
          <path d={`M${cx - 23} ${cy - 7} L${cx + 31} ${cy - 7}`} stroke={accentHex} strokeWidth="4.2" strokeLinecap="round" />
          <path d={`M${cx - 23} ${cy - 7} L${cx + 31} ${cy - 7}`} stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {character === 'pro' && (
        <path
          d={`M${cx - 21} ${cy - 3} C${cx - 22} ${cy - 26}, ${cx + 3} ${cy - 29}, ${cx + 16} ${cy - 21} C${cx + 24} ${cy - 16}, ${cx + 22} ${cy - 6}, ${cx + 21} ${cy - 2} C${cx + 12} ${cy - 14}, ${cx - 8} ${cy - 14}, ${cx - 21} ${cy - 3} Z`}
          fill="#111111"
        />
      )}

      {character === 'headphones' && (
        <>
          <path d={`M${cx - 20} ${cy - 4} C${cx - 18} ${cy - 24}, ${cx + 18} ${cy - 24}, ${cx + 20} ${cy - 4} C${cx + 10} ${cy - 13}, ${cx - 10} ${cy - 13}, ${cx - 20} ${cy - 4} Z`} fill="#111111" />
          <rect x={cx - 28} y={cy - 6} width="8" height="16" rx="3.5" fill={accentHex} stroke="#111111" strokeWidth="2.2" />
          <rect x={cx + 20} y={cy - 6} width="8" height="16" rx="3.5" fill={accentHex} stroke="#111111" strokeWidth="2.2" />
        </>
      )}

      {character === 'beanie' && (
        <>
          <path d={`M${cx - 22} ${cy - 8} C${cx - 21} ${cy - 32}, ${cx + 21} ${cy - 32}, ${cx + 22} ${cy - 8} Z`} fill="#111111" />
          <rect x={cx - 23} y={cy - 13} width="46" height="8" rx="3" fill={accentHex} stroke="#111111" strokeWidth="2.2" />
          <path d={`M${cx - 12} ${cy - 13} L${cx - 12} ${cy - 5} M${cx} ${cy - 13} L${cx} ${cy - 5} M${cx + 12} ${cy - 13} L${cx + 12} ${cy - 5}`} stroke="#111111" strokeWidth="1.5" />
          <circle cx={cx} cy={cy - 30} r="4.5" fill="#111111" />
        </>
      )}

      {character === 'curly' && (
        <path
          d={`M${cx - 20} ${cy - 4} C${cx - 16} ${cy - 20}, ${cx + 16} ${cy - 20}, ${cx + 20} ${cy - 4} C${cx + 12} ${cy - 12}, ${cx - 12} ${cy - 12}, ${cx - 20} ${cy - 4} Z`}
          fill="#111111"
        />
      )}

      {renderFaceExpression(expression, cx, cy, character === 'spectacles', accentHex)}
    </g>
  );
}

function renderSharedBackdropProp(
  pose: StudioPoseId,
  accentHex: string,
  signText: string,
  cx: number,
  groundY: number
) {
  if (pose === 'signboard') {
    return (
      <g id="rebel-signboard">
        <path d={`M${cx - 64} ${groundY} L${cx - 64} ${groundY - 82}`} stroke="#111111" strokeWidth="3.6" strokeLinecap="round" />
        <path d={`M${cx - 114} ${groundY - 138} Q ${cx - 64} ${groundY - 141}, ${cx - 14} ${groundY - 138} L${cx - 16} ${groundY - 80} Q ${cx - 64} ${groundY - 78}, ${cx - 112} ${groundY - 81} Z`} fill="#111111" />
        <text x={cx - 64} y={groundY - 103} textAnchor="middle" fill="#FAF9F6" fontFamily="'Patrick Hand SC', cursive" fontSize="20" letterSpacing="1">
          {signText.slice(0, 11).toUpperCase() || 'NO PANIC'}
        </text>
        <path d={`M${cx - 94} ${groundY - 92} L${cx - 34} ${groundY - 92}`} stroke={accentHex} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    );
  }

  if (pose === 'scribble') {
    return (
      <g id="wall-scribble-frame">
        <rect x={cx + 12} y={groundY - 134} width="96" height="82" fill="#FFFFFF" stroke="#111111" strokeWidth="3.2" />
        <path
          d={`M${cx + 30} ${groundY - 92} C${cx + 22} ${groundY - 114}, ${cx + 52} ${groundY - 124}, ${cx + 64} ${groundY - 106} C${cx + 76} ${groundY - 124}, ${cx + 98} ${groundY - 108}, ${cx + 88} ${groundY - 90} C${cx + 100} ${groundY - 78}, ${cx + 82} ${groundY - 62}, ${cx + 66} ${groundY - 74} C${cx + 50} ${groundY - 60}, ${cx + 28} ${groundY - 74}, ${cx + 42} ${groundY - 92} C${cx + 52} ${groundY - 104}, ${cx + 78} ${groundY - 98}, ${cx + 66} ${groundY - 82}`}
          stroke="#111111"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d={`M${cx + 84} ${groundY - 72} Q ${cx + 102} ${groundY - 66}, ${cx + 114} ${groundY - 74}`} stroke={accentHex} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    );
  }

  if (pose === 'tent') {
    return (
      <g id="cozy-tent-backdrop">
        <path
          d={`M${cx - 112} ${groundY} L${cx - 104} ${groundY - 96} L${cx} ${groundY - 166} L${cx + 104} ${groundY - 96} L${cx + 112} ${groundY} Z`}
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d={`M${cx} ${groundY - 166} L${cx - 46} ${groundY} M${cx} ${groundY - 166} L${cx + 46} ${groundY}`} stroke="#111111" strokeWidth="2" strokeDasharray="5 5" />
        {/* Moon window */}
        <rect x={cx - 88} y={groundY - 90} width="26" height="22" fill="#111111" />
        <path d={`M${cx - 72} ${groundY - 85} A 6 6 0 1 0 ${cx - 72} ${groundY - 74} A 4.5 4.5 0 1 1 ${cx - 72} ${groundY - 85} Z`} fill="#FAF9F6" />
        {/* Tiny warm lamp */}
        <path d={`M${cx + 68} ${groundY} L${cx + 84} ${groundY} M${cx + 76} ${groundY} L${cx + 76} ${groundY - 26}`} stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
        <path d={`M${cx + 66} ${groundY - 26} L${cx + 86} ${groundY - 26} L${cx + 82} ${groundY - 39} L${cx + 70} ${groundY - 39} Z`} fill={accentHex} stroke="#111111" strokeWidth="2.1" strokeLinejoin="round" />
      </g>
    );
  }

  return null;
}

function renderMascotScene(
  character: 'dog' | 'cat',
  pose: StudioPoseId,
  expression: StudioExpressionId,
  accentHex: string,
  signText: string,
  cx: number,
  groundY: number
) {
  const mascotX = pose === 'signboard' ? cx + 38 : pose === 'scribble' ? cx - 42 : cx;
  const mascotY = groundY;

  return (
    <g id={`${character}-mascot-scene`}>
      {renderSharedBackdropProp(pose, accentHex, signText, cx, groundY)}

      {pose === 'genius' && (
        <g id="mascot-lightbulb">
          <path d={`M${mascotX + 24} ${mascotY - 122} C${mascotX + 24} ${mascotY - 133}, ${mascotX + 40} ${mascotY - 133}, ${mascotX + 40} ${mascotY - 122} C${mascotX + 40} ${mascotY - 117}, ${mascotX + 35} ${mascotY - 114}, ${mascotX + 35} ${mascotY - 110} L${mascotX + 29} ${mascotY - 110} C${mascotX + 29} ${mascotY - 114}, ${mascotX + 24} ${mascotY - 117}, ${mascotX + 24} ${mascotY - 122} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" />
          <path d={`M${mascotX + 32} ${mascotY - 138} L${mascotX + 32} ${mascotY - 146} M${mascotX + 18} ${mascotY - 132} L${mascotX + 12} ${mascotY - 137} M${mascotX + 46} ${mascotY - 132} L${mascotX + 52} ${mascotY - 137}`} stroke={accentHex} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}

      {(pose === 'nap' || pose === 'books') && (
        <g id="mascot-books">
          <rect x={mascotX - 84} y={mascotY - 33} width="46" height="11" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
          <rect x={mascotX - 80} y={mascotY - 22} width="46" height="11" fill="#FAF9F6" stroke="#111111" strokeWidth="2.2" />
          <rect x={mascotX - 82} y={mascotY - 11} width="46" height="11" fill={accentHex} stroke="#111111" strokeWidth="2.2" />
          {pose === 'nap' && (
            <text x={mascotX + 42} y={mascotY - 94} fill="#111111" fontFamily="'Patrick Hand', cursive" fontSize="18" fontWeight="bold">
              zZz
            </text>
          )}
        </g>
      )}

      {/* Mascot Body: Ink Dog OR Aloof Ink Cat */}
      {character === 'dog' ? (
        <g id="ink-dog-body">
          <path
            d={`M${mascotX - 46} ${mascotY - 46} C${mascotX - 40} ${mascotY - 66}, ${mascotX - 4} ${mascotY - 66}, ${mascotX + 14} ${mascotY - 58} L${mascotX + 32} ${mascotY - 76} L${mascotX + 38} ${mascotY - 88} L${mascotX + 43} ${mascotY - 75} L${mascotX + 56} ${mascotY - 72} C${mascotX + 58} ${mascotY - 64}, ${mascotX + 49} ${mascotY - 58}, ${mascotX + 40} ${mascotY - 57} L${mascotX + 27} ${mascotY - 38} L${mascotX + 26} ${mascotY} L${mascotX + 15} ${mascotY} L${mascotX + 13} ${mascotY - 26} L${mascotX - 18} ${mascotY - 26} L${mascotX - 22} ${mascotY} L${mascotX - 33} ${mascotY} L${mascotX - 32} ${mascotY - 28} C${mascotX - 44} ${mascotY - 31}, ${mascotX - 50} ${mascotY - 38}, ${mascotX - 46} ${mascotY - 46} Z`}
            fill="#111111"
          />
          <path d={`M${mascotX - 44} ${mascotY - 49} Q ${mascotX - 62} ${mascotY - 68}, ${mascotX - 54} ${mascotY - 86}`} stroke="#111111" strokeWidth="4" strokeLinecap="round" />
          <path d={`M${mascotX - 68} ${mascotY - 76} L${mascotX - 61} ${mascotY - 72} M${mascotX - 66} ${mascotY - 88} L${mascotX - 58} ${mascotY - 82}`} stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M${mascotX + 18} ${mascotY - 61} L${mascotX + 31} ${mascotY - 50}`} stroke={accentHex} strokeWidth="4.8" strokeLinecap="round" />
          {expression === 'cool' ? (
            <rect x={mascotX + 33} y={mascotY - 73} width="12" height="6" rx="1.5" fill={accentHex} stroke="#FAF9F6" strokeWidth="1.2" />
          ) : expression === 'zen' || pose === 'nap' ? (
            <path d={`M${mascotX + 34} ${mascotY - 69} Q ${mascotX + 38} ${mascotY - 66}, ${mascotX + 42} ${mascotY - 69}`} stroke="#FAF9F6" strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <circle cx={mascotX + 38} cy={mascotY - 69} r="2.6" fill="#FAF9F6" />
          )}
        </g>
      ) : (
        <g id="ink-cat-body">
          {/* Curled aloof tail */}
          <path
            d={`M${mascotX - 24} ${mascotY - 8} C${mascotX - 58} ${mascotY - 12}, ${mascotX - 58} ${mascotY - 62}, ${mascotX - 36} ${mascotY - 72}`}
            stroke="#111111"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sitting cat body */}
          <path
            d={`M${mascotX - 26} ${mascotY} C${mascotX - 30} ${mascotY - 40}, ${mascotX - 18} ${mascotY - 66}, ${mascotX} ${mascotY - 68} C${mascotX + 18} ${mascotY - 66}, ${mascotX + 28} ${mascotY - 38}, ${mascotX + 24} ${mascotY} Z`}
            fill="#111111"
          />
          {/* Cat head + pointy ears */}
          <path d={`M${mascotX - 22} ${mascotY - 78} L${mascotX - 18} ${mascotY - 106} L${mascotX - 5} ${mascotY - 91} L${mascotX + 5} ${mascotY - 91} L${mascotX + 18} ${mascotY - 106} L${mascotX + 22} ${mascotY - 78} Z`} fill="#111111" />
          <ellipse cx={mascotX} cy={mascotY - 77} rx="22" ry="18" fill="#111111" />
          {/* Accent bow / collar */}
          <path d={`M${mascotX - 14} ${mascotY - 60} L${mascotX + 14} ${mascotY - 60}`} stroke={accentHex} strokeWidth="4.5" strokeLinecap="round" />
          {/* Whiskers */}
          <path d={`M${mascotX - 20} ${mascotY - 75} L${mascotX - 36} ${mascotY - 78} M${mascotX - 20} ${mascotY - 71} L${mascotX - 35} ${mascotY - 70} M${mascotX + 20} ${mascotY - 75} L${mascotX + 36} ${mascotY - 78} M${mascotX + 20} ${mascotY - 71} L${mascotX + 35} ${mascotY - 70}`} stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
          {/* Expressive white cat eyes */}
          {expression === 'zen' || pose === 'nap' ? (
            <>
              <path d={`M${mascotX - 11} ${mascotY - 79} Q ${mascotX - 7} ${mascotY - 75}, ${mascotX - 3} ${mascotY - 79}`} stroke="#FAF9F6" strokeWidth="2.2" strokeLinecap="round" />
              <path d={`M${mascotX + 3} ${mascotY - 79} Q ${mascotX + 7} ${mascotY - 75}, ${mascotX + 11} ${mascotY - 79}`} stroke="#FAF9F6" strokeWidth="2.2" strokeLinecap="round" />
            </>
          ) : expression === 'sideeye' ? (
            <>
              <ellipse cx={mascotX - 8} cy={mascotY - 79} rx="4.5" ry="3.2" fill="#FAF9F6" />
              <ellipse cx={mascotX + 8} cy={mascotY - 79} rx="4.5" ry="3.2" fill="#FAF9F6" />
              <circle cx={mascotX - 5.5} cy={mascotY - 79} r="1.8" fill="#111111" />
              <circle cx={mascotX + 10.5} cy={mascotY - 79} r="1.8" fill="#111111" />
            </>
          ) : expression === 'cool' ? (
            <>
              <rect x={mascotX - 14} y={mascotY - 83} width="11" height="7" rx="1.5" fill={accentHex} stroke="#FAF9F6" strokeWidth="1.3" />
              <rect x={mascotX + 3} y={mascotY - 83} width="11" height="7" rx="1.5" fill={accentHex} stroke="#FAF9F6" strokeWidth="1.3" />
              <path d={`M${mascotX - 3} ${mascotY - 80} L${mascotX + 3} ${mascotY - 80}`} stroke="#FAF9F6" strokeWidth="1.6" />
            </>
          ) : (
            <>
              <circle cx={mascotX - 8} cy={mascotY - 79} r="3" fill="#FAF9F6" />
              <circle cx={mascotX + 8} cy={mascotY - 79} r="3" fill="#FAF9F6" />
            </>
          )}
          {/* Tiny cat nose */}
          <path d={`M${mascotX - 2.5} ${mascotY - 72} L${mascotX + 2.5} ${mascotY - 72} L${mascotX} ${mascotY - 69} Z`} fill={accentHex} />
        </g>
      )}

      {/* Foreground props beside Mascot */}
      {pose === 'coffee' && (
        <g id="mascot-coffee">
          <path d={`M${mascotX + 52} ${mascotY - 34} L${mascotX + 74} ${mascotY - 34} L${mascotX + 70} ${mascotY} L${mascotX + 56} ${mascotY} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
          <path d={`M${mascotX + 54} ${mascotY - 23} L${mascotX + 72} ${mascotY - 23} L${mascotX + 71} ${mascotY - 11} L${mascotX + 55} ${mascotY - 11} Z`} fill={accentHex} stroke="#111111" strokeWidth="1.9" />
          <path d={`M${mascotX + 49} ${mascotY - 34} L${mascotX + 77} ${mascotY - 34} L${mascotX + 75} ${mascotY - 40} L${mascotX + 51} ${mascotY - 40} Z`} fill="#111111" />
          <path d={`M${mascotX + 59} ${mascotY - 46} Q ${mascotX + 55} ${mascotY - 54}, ${mascotX + 61} ${mascotY - 62}`} stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path d={`M${mascotX + 67} ${mascotY - 46} Q ${mascotX + 64} ${mascotY - 53}, ${mascotX + 69} ${mascotY - 60}`} stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {pose === 'laptop' && (
        <g id="mascot-laptop">
          <path d={`M${mascotX + 40} ${mascotY - 2} L${mascotX + 74} ${mascotY - 2} L${mascotX + 84} ${mascotY - 30} L${mascotX + 52} ${mascotY - 30} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x={mascotX + 60} y={mascotY - 22} width="12" height="9" fill={accentHex} stroke="#111111" strokeWidth="1.5" />
          <path d={`M${mascotX + 30} ${mascotY - 2} L${mascotX + 74} ${mascotY - 2}`} stroke="#111111" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}

      {pose === 'newspaper' && (
        <g id="mascot-newspaper">
          <path d={`M${mascotX + 36} ${mascotY - 44} L${mascotX + 64} ${mascotY - 38} L${mascotX + 92} ${mascotY - 48} L${mascotX + 96} ${mascotY - 6} L${mascotX + 66} ${mascotY - 1} L${mascotX + 34} ${mascotY - 8} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          <path d={`M${mascotX + 64} ${mascotY - 38} L${mascotX + 66} ${mascotY - 1}`} stroke="#111111" strokeWidth="1.9" />
          <text x={mascotX + 80} y={mascotY - 26} textAnchor="middle" fill={accentHex} fontFamily="'Patrick Hand SC', cursive" fontSize="10" fontWeight="bold">
            TIMES
          </text>
          <path d={`M${mascotX + 41} ${mascotY - 33} L${mascotX + 58} ${mascotY - 30} M${mascotX + 41} ${mascotY - 24} L${mascotX + 58} ${mascotY - 21}`} stroke="#111111" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      )}

      {pose === 'phone' && (
        <g id="mascot-phone">
          <rect x={mascotX + 52} y={mascotY - 44} width="24" height="38" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" />
          <rect x={mascotX + 56} y={mascotY - 38} width="16" height="24" fill="#FAF9F6" stroke="#111111" strokeWidth="1.5" />
          <circle cx={mascotX + 64} cy={mascotY - 10} r="1.5" fill="#111111" />
          <path d={`M${mascotX + 58} ${mascotY - 52} L${mascotX + 54} ${mascotY - 60} M${mascotX + 66} ${mascotY - 54} L${mascotX + 67} ${mascotY - 63} M${mascotX + 74} ${mascotY - 51} L${mascotX + 80} ${mascotY - 58}`} stroke={accentHex} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function renderHumanScene(
  character: Exclude<StudioCharacterId, 'dog' | 'cat'>,
  pose: StudioPoseId,
  expression: StudioExpressionId,
  accentHex: string,
  signText: string,
  cx: number,
  groundY: number
) {
  const isPro = character === 'pro';
  const charX = pose === 'signboard' ? cx + 38 : pose === 'scribble' ? cx - 44 : cx;

  if (pose === 'nap') {
    return (
      <g id="human-nap-scene">
        <path
          d={`M${cx - 12} ${groundY - 124} C${cx - 20} ${groundY - 124}, ${cx - 22} ${groundY - 136}, ${cx - 12} ${groundY - 138} C${cx - 8} ${groundY - 148}, ${cx + 12} ${groundY - 148}, ${cx + 16} ${groundY - 138} C${cx + 26} ${groundY - 136}, ${cx + 24} ${groundY - 124}, ${cx + 14} ${groundY - 124} Z`}
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2.2"
        />
        <text x={cx + 2} y={groundY - 129} textAnchor="middle" fill="#111111" fontFamily="'Patrick Hand', cursive" fontSize="14" fontWeight="bold">
          zZz
        </text>
        <circle cx={cx + 1} cy={groundY - 115} r="2.4" fill="#111111" />
        {renderCharacterHead(character, expression, cx, groundY - 86, accentHex)}
        <path d={`M${cx - 102} ${groundY - 68} L${cx + 102} ${groundY - 68} L${cx + 110} ${groundY - 26} L${cx - 110} ${groundY - 26} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.8" strokeLinejoin="round" />
        <path d={`M${cx - 92} ${groundY - 26} L${cx - 94} ${groundY} M${cx + 92} ${groundY - 26} L${cx + 94} ${groundY}`} stroke="#111111" strokeWidth="3.2" strokeLinecap="round" />
        <rect x={cx - 88} y={groundY - 56} width="48" height="11" fill="#FAF9F6" stroke="#111111" strokeWidth="2.2" />
        <rect x={cx - 84} y={groundY - 67} width="46" height="11" fill="#111111" stroke="#111111" strokeWidth="2.1" />
        <rect x={cx - 88} y={groundY - 78} width="48" height="11" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
        <path d={`M${cx - 40} ${groundY - 72} L${cx - 26} ${groundY - 68} L${cx - 30} ${groundY - 62} L${cx - 40} ${groundY - 66} Z`} fill={accentHex} stroke="#111111" strokeWidth="1.6" />
        <rect x={cx + 42} y={groundY - 56} width="46" height="11" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
        <rect x={cx + 45} y={groundY - 67} width="42" height="11" fill={accentHex} stroke="#111111" strokeWidth="2.2" />
        <path d={`M${cx - 20} ${groundY - 56} L${cx} ${groundY - 51} L${cx + 20} ${groundY - 56} L${cx + 24} ${groundY - 36} L${cx} ${groundY - 32} L${cx - 24} ${groundY - 36} Z`} fill="#FAF9F6" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
    );
  }

  return (
    <g id="human-standing-scene">
      {renderSharedBackdropProp(pose, accentHex, signText, cx, groundY)}

      {pose === 'genius' && (
        <g id="genius-sparks">
          <path d={`M${charX + 34} ${groundY - 144} C${charX + 34} ${groundY - 156}, ${charX + 52} ${groundY - 156}, ${charX + 52} ${groundY - 144} C${charX + 52} ${groundY - 138}, ${charX + 47} ${groundY - 135}, ${charX + 47} ${groundY - 130} L${charX + 39} ${groundY - 130} C${charX + 39} ${groundY - 135}, ${charX + 34} ${groundY - 138}, ${charX + 34} ${groundY - 144} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" />
          <path d={`M${charX + 43} ${groundY - 160} L${charX + 43} ${groundY - 169} M${charX + 27} ${groundY - 154} L${charX + 20} ${groundY - 160} M${charX + 59} ${groundY - 154} L${charX + 66} ${groundY - 160}`} stroke={accentHex} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {/* Legs & Shoes */}
      <path
        d={`M${charX - 16} ${groundY - 50} L${charX - 19} ${groundY - 6} L${charX - 32} ${groundY - 1} L${charX - 9} ${groundY - 1} L${charX} ${groundY - 38} L${charX + 9} ${groundY - 1} L${charX + 32} ${groundY - 1} L${charX + 19} ${groundY - 6} L${charX + 16} ${groundY - 50} Z`}
        fill="#111111"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Torso */}
      {isPro ? (
        <g id="pro-blazer">
          <path d={`M${charX - 25} ${groundY - 110} Q ${charX} ${groundY - 116}, ${charX + 25} ${groundY - 110} L${charX + 26} ${groundY - 48} L${charX - 26} ${groundY - 48} Z`} fill="#111111" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
          <path d={`M${charX - 10} ${groundY - 111} L${charX} ${groundY - 76} L${charX + 10} ${groundY - 111} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <path d={`M${charX + 9} ${groundY - 94} L${charX + 18} ${groundY - 94} L${charX + 15} ${groundY - 101} Z`} fill={accentHex} />
        </g>
      ) : (
        <g id="casual-shirt">
          <path d={`M${charX - 23} ${groundY - 110} Q ${charX} ${groundY - 116}, ${charX + 23} ${groundY - 110} L${charX + 29} ${groundY - 48} Q ${charX} ${groundY - 45}, ${charX - 29} ${groundY - 48} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.7" strokeLinejoin="round" />
          {(character === 'bun' || character === 'beanie') && (
            <path d={`M${charX - 8} ${groundY - 109} L${charX - 8} ${groundY - 92} M${charX + 8} ${groundY - 109} L${charX + 8} ${groundY - 92}`} stroke={accentHex} strokeWidth="2.2" strokeLinecap="round" />
          )}
          {character === 'spectacles' && (
            <path d={`M${charX - 12} ${groundY - 111} L${charX + 12} ${groundY - 111} L${charX + 10} ${groundY - 102} L${charX - 10} ${groundY - 102} Z`} fill="#111111" />
          )}
        </g>
      )}

      {/* Activity Arms & Props */}
      {(pose === 'coffee' || pose === 'tent') && (
        <g id="pose-coffee">
          <path d={`M${charX - 24} ${groundY - 100} Q ${charX - 38} ${groundY - 84}, ${charX - 28} ${groundY - 68}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX + 24} ${groundY - 100} Q ${charX + 42} ${groundY - 88}, ${charX + 48} ${groundY - 78}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX + 42} ${groundY - 94} L${charX + 66} ${groundY - 94} L${charX + 62} ${groundY - 60} L${charX + 46} ${groundY - 60} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeLinejoin="round" />
          <path d={`M${charX + 44} ${groundY - 83} L${charX + 64} ${groundY - 83} L${charX + 63} ${groundY - 71} L${charX + 45} ${groundY - 71} Z`} fill={accentHex} stroke="#111111" strokeWidth="2" />
          <path d={`M${charX + 39} ${groundY - 94} L${charX + 69} ${groundY - 94} L${charX + 67} ${groundY - 100} L${charX + 41} ${groundY - 100} Z`} fill="#111111" />
          <path d={`M${charX + 49} ${groundY - 106} Q ${charX + 45} ${groundY - 114}, ${charX + 51} ${groundY - 122}`} stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
          <path d={`M${charX + 58} ${groundY - 106} Q ${charX + 55} ${groundY - 114}, ${charX + 60} ${groundY - 121}`} stroke={accentHex} strokeWidth="2.1" strokeLinecap="round" />
        </g>
      )}

      {pose === 'laptop' && (
        <g id="pose-laptop">
          <path d={`M${charX - 24} ${groundY - 98} Q ${charX - 42} ${groundY - 82}, ${charX - 36} ${groundY - 68}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX + 24} ${groundY - 98} Q ${charX + 36} ${groundY - 82}, ${charX + 24} ${groundY - 68}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX - 80} ${groundY - 98} L${charX - 32} ${groundY - 104} L${charX - 26} ${groundY - 68} L${charX - 74} ${groundY - 62} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x={charX - 62} y={groundY - 90} width="15" height="11" rx="2" transform={`rotate(-7 ${charX - 62} ${groundY - 90})`} fill={accentHex} stroke="#111111" strokeWidth="1.6" />
          <path d={`M${charX - 74} ${groundY - 62} L${charX - 26} ${groundY - 68} L${charX - 14} ${groundY - 60} L${charX - 62} ${groundY - 54} Z`} fill="#111111" />
          <path d={`M${charX - 86} ${groundY - 108} L${charX - 94} ${groundY - 114} M${charX - 72} ${groundY - 112} L${charX - 74} ${groundY - 121}`} stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {pose === 'genius' && (
        <g id="pose-genius">
          <path d={`M${charX - 24} ${groundY - 100} L${charX - 42} ${groundY - 84} L${charX - 27} ${groundY - 72}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${charX + 24} ${groundY - 100} Q ${charX + 46} ${groundY - 104}, ${charX + 44} ${groundY - 124}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {pose === 'scribble' && (
        <g id="pose-scribble">
          <path d={`M${charX - 24} ${groundY - 100} Q ${charX - 38} ${groundY - 86}, ${charX - 30} ${groundY - 70}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX + 24} ${groundY - 98} Q ${charX + 42} ${groundY - 96}, ${charX + 52} ${groundY - 108}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {pose === 'signboard' && (
        <g id="pose-signboard">
          <path d={`M${charX - 24} ${groundY - 100} L${charX - 42} ${groundY - 84} L${charX - 27} ${groundY - 72}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${charX + 24} ${groundY - 100} L${charX + 42} ${groundY - 84} L${charX + 27} ${groundY - 72}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {pose === 'newspaper' && (
        <g id="pose-newspaper">
          {/* Wide folded Sunday newspaper held in front */}
          <path d={`M${charX - 44} ${groundY - 102} L${charX} ${groundY - 92} L${charX + 44} ${groundY - 105} L${charX + 48} ${groundY - 52} L${charX + 2} ${groundY - 42} L${charX - 46} ${groundY - 52} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
          <path d={`M${charX} ${groundY - 92} L${charX + 2} ${groundY - 42}`} stroke="#111111" strokeWidth="2.1" />
          <path d={`M${charX - 36} ${groundY - 88} L${charX - 10} ${groundY - 82} M${charX - 36} ${groundY - 78} L${charX - 10} ${groundY - 73} M${charX - 36} ${groundY - 68} L${charX - 12} ${groundY - 64}`} stroke="#111111" strokeWidth="1.9" strokeLinecap="round" />
          <text x={charX + 24} y={groundY - 83} textAnchor="middle" fill="#111111" fontFamily="'Patrick Hand SC', cursive" fontSize="11" fontWeight="bold">
            THE
          </text>
          <text x={charX + 24} y={groundY - 70} textAnchor="middle" fill={accentHex} fontFamily="'Patrick Hand SC', cursive" fontSize="13" fontWeight="bold">
            TIMES
          </text>
          <text x={charX + 24} y={groundY - 58} textAnchor="middle" fill="#111111" fontFamily="'Patrick Hand SC', cursive" fontSize="10">
            OF TECH
          </text>
        </g>
      )}

      {pose === 'phone' && (
        <g id="pose-phone">
          <path d={`M${charX - 24} ${groundY - 98} Q ${charX - 36} ${groundY - 82}, ${charX - 24} ${groundY - 68}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX + 24} ${groundY - 98} Q ${charX + 42} ${groundY - 88}, ${charX + 44} ${groundY - 82}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          {/* Phone + notification ping lines */}
          <rect x={charX + 38} y={groundY - 108} width="22" height="36" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <rect x={charX + 42} y={groundY - 102} width="14" height="22" fill="#FAF9F6" stroke="#111111" strokeWidth="1.6" />
          <circle cx={charX + 49} cy={groundY - 76} r="1.5" fill="#111111" />
          <path d={`M${charX + 42} ${groundY - 115} L${charX + 38} ${groundY - 123} M${charX + 51} ${groundY - 116} L${charX + 52} ${groundY - 125} M${charX + 59} ${groundY - 114} L${charX + 66} ${groundY - 120}`} stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {pose === 'books' && (
        <g id="pose-books">
          <path d={`M${charX - 24} ${groundY - 98} Q ${charX - 36} ${groundY - 82}, ${charX - 24} ${groundY - 72}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d={`M${charX + 22} ${groundY - 96} Q ${charX + 44} ${groundY - 84}, ${charX + 48} ${groundY - 74}`} stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          {/* Wildly teetering stack of 5 textbooks */}
          <path d={`M${charX + 34} ${groundY - 76} L${charX + 86} ${groundY - 78} L${charX + 87} ${groundY - 66} L${charX + 35} ${groundY - 64} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          <path d={`M${charX + 38} ${groundY - 88} L${charX + 90} ${groundY - 86} L${charX + 89} ${groundY - 76} L${charX + 37} ${groundY - 77} Z`} fill="#111111" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
          <path d={`M${charX + 32} ${groundY - 101} L${charX + 84} ${groundY - 103} L${charX + 86} ${groundY - 90} L${charX + 34} ${groundY - 88} Z`} fill="#FAF9F6" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          <path d={`M${charX + 40} ${groundY - 113} L${charX + 88} ${groundY - 110} L${charX + 87} ${groundY - 100} L${charX + 39} ${groundY - 102} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
          <path d={`M${charX + 86} ${groundY - 97} L${charX + 100} ${groundY - 99} L${charX + 98} ${groundY - 86} L${charX + 85} ${groundY - 88} Z`} fill={accentHex} stroke="#111111" strokeWidth="1.9" strokeLinejoin="round" />
        </g>
      )}

      {/* Character Head */}
      {renderCharacterHead(character, expression, charX, groundY - 135, accentHex)}
    </g>
  );
}

export function ComicStripCanvas({
  config,
  svgRef,
  className = 'w-full h-auto',
}: ComicStripCanvasProps) {
  const isSquare = config.aspect === 'square';
  const width = isSquare ? 480 : 560;
  const height = isSquare ? 480 : 420;
  const cx = width / 2;
  const groundY = isSquare ? 406 : 352;

  const { main: accentHex, soft: accentSoft } = getAccentHex(config.accent);
  const bgFill = config.paperStyle === 'pure' ? '#FFFFFF' : '#FAF9F6';

  const thoughtUpper = (config.thought.trim() || 'WRITE YOUR CUNNING THOUGHT HERE...').toUpperCase();
  const effectiveHighlight =
    config.highlightWord.trim() || pickSmartHighlightWord(thoughtUpper);
  const lines = wrapComicLines(thoughtUpper, isSquare ? 26 : 32, 4);

  const bubbleLineHeight = 25;
  const bubblePadY = 18;
  const bubbleHeight = Math.max(66, lines.length * bubbleLineHeight + bubblePadY * 2);
  const bubbleWidth = isSquare ? 372 : 430;
  const bubbleX = (width - bubbleWidth) / 2;
  const bubbleY = 44;

  const tailX =
    config.pose === 'signboard'
      ? cx + 36
      : config.pose === 'scribble'
      ? cx - 42
      : cx;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label={`Custom comic strip showing ${config.character} ${config.pose} saying ${config.thought}`}
    >
      <defs>
        <pattern id="halftone-dots-blue" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="#2563EB" opacity="0.28" />
        </pattern>
        <pattern id="halftone-dots-red" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="#E63946" opacity="0.26" />
        </pattern>
        <pattern id="newsprint-grain" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="0.8" fill="#111111" opacity="0.06" />
          <circle cx="13" cy="12" r="0.7" fill="#111111" opacity="0.04" />
        </pattern>
        <pattern id="grid-ledger-lines" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#2563EB" strokeWidth="0.7" opacity="0.16" />
        </pattern>
      </defs>

      {/* Base paper background */}
      <rect x="0" y="0" width={width} height={height} fill={bgFill} />
      {config.paperStyle !== 'pure' && (
        <rect x="0" y="0" width={width} height={height} fill="url(#newsprint-grain)" />
      )}
      {config.paperStyle === 'grid-ledger' && (
        <rect x="12" y="12" width={width - 24} height={height - 24} fill="url(#grid-ledger-lines)" />
      )}

      {/* Optional Halftone Comic Corner Washes */}
      {config.paperStyle === 'halftone-blue' && (
        <>
          <rect x="14" y="14" width="110" height="110" fill="url(#halftone-dots-blue)" />
          <rect x={width - 124} y={height - 124} width="110" height="110" fill="url(#halftone-dots-blue)" />
        </>
      )}
      {config.paperStyle === 'halftone-red' && (
        <>
          <rect x={width - 124} y="14" width="110" height="110" fill="url(#halftone-dots-red)" />
          <rect x="14" y={height - 124} width="110" height="110" fill="url(#halftone-dots-red)" />
        </>
      )}

      {/* Crisp Newspaper Frame Border (+ Sunday Proof double border + crosshairs) */}
      <rect
        x="12"
        y="12"
        width={width - 24}
        height={height - 24}
        fill="none"
        stroke="#111111"
        strokeWidth="3"
      />
      {config.paperStyle === 'sunday-proof' && (
        <>
          <rect
            x="18"
            y="18"
            width={width - 36}
            height={height - 36}
            fill="none"
            stroke="#111111"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />
          <circle cx={width - 26} cy="28" r="5" fill="none" stroke={accentHex} strokeWidth="1.4" />
          <path d={`M${width - 34} 28 L${width - 18} 28 M${width - 26} 20 L${width - 26} 36`} stroke={accentHex} strokeWidth="1.4" />
        </>
      )}

      {/* Tiny Sunday Backpage Masthead Kicker */}
      <text
        x="26"
        y="31"
        fill={accentHex}
        fontFamily="'Patrick Hand SC', 'Comic Sans MS', cursive"
        fontSize="13"
        fontWeight="bold"
        letterSpacing="1.2"
      >
        01
      </text>
      <text
        x="45"
        y="31"
        fill="#111111"
        fontFamily="Georgia, serif"
        fontSize="12"
        fontWeight="bold"
      >
        the ug backpage · comic lab
      </text>

      {/* THOUGHT / SPEECH / WHISPER BUBBLE */}
      <g id="comic-bubble">
        {config.bubbleStyle === 'speech' && (
          <>
            <rect x={bubbleX + 4} y={bubbleY + 4} width={bubbleWidth} height={bubbleHeight} fill="#111111" />
            <rect x={bubbleX} y={bubbleY} width={bubbleWidth} height={bubbleHeight} fill="#FFFFFF" stroke="#111111" strokeWidth="2.8" />
            <path d={`M${tailX - 10} ${bubbleY + bubbleHeight - 1} L${tailX} ${bubbleY + bubbleHeight + 17} L${tailX + 10} ${bubbleY + bubbleHeight - 1}`} fill="#FFFFFF" />
            <path d={`M${tailX - 10} ${bubbleY + bubbleHeight} L${tailX} ${bubbleY + bubbleHeight + 17} L${tailX + 10} ${bubbleY + bubbleHeight}`} fill="none" stroke="#111111" strokeWidth="2.8" strokeLinejoin="round" />
          </>
        )}

        {config.bubbleStyle === 'whisper' && (
          <>
            <rect x={bubbleX} y={bubbleY} width={bubbleWidth} height={bubbleHeight} rx="6" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" strokeDasharray="7 5" />
            <path d={`M${tailX - 8} ${bubbleY + bubbleHeight} L${tailX} ${bubbleY + bubbleHeight + 14} L${tailX + 8} ${bubbleY + bubbleHeight}`} fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" strokeDasharray="4 3" />
          </>
        )}

        {config.bubbleStyle === 'thought' && (
          <>
            <rect x={bubbleX + 3} y={bubbleY + 3} width={bubbleWidth} height={bubbleHeight} rx="26" fill="#111111" />
            <rect x={bubbleX} y={bubbleY} width={bubbleWidth} height={bubbleHeight} rx="26" fill="#FFFFFF" stroke="#111111" strokeWidth="2.8" />
            <circle cx={tailX} cy={bubbleY + bubbleHeight + 14} r="6.5" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" />
            <circle cx={tailX - 4} cy={bubbleY + bubbleHeight + 29} r="4" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
          </>
        )}

        {lines.map((line, i) => {
          const textY =
            bubbleY +
            bubbleHeight / 2 -
            ((lines.length - 1) * bubbleLineHeight) / 2 +
            i * bubbleLineHeight +
            6;
          const segs = findHighlightSegments(line, effectiveHighlight);

          return (
            <text
              key={`${i}-${line}`}
              x={cx}
              y={textY}
              textAnchor="middle"
              fill="#111111"
              fontFamily="'Patrick Hand', 'Comic Sans MS', cursive"
              fontSize="19"
              fontWeight="bold"
              letterSpacing="0.5"
            >
              {segs ? (
                <>
                  <tspan>{segs.before}</tspan>
                  <tspan fill={accentHex} textDecoration="underline">
                    {segs.match}
                  </tspan>
                  <tspan>{segs.after}</tspan>
                </>
              ) : (
                line
              )}
            </text>
          );
        })}

        <circle cx={bubbleX + bubbleWidth - 14} cy={bubbleY + 14} r="4" fill={accentSoft} stroke={accentHex} strokeWidth="1.4" />
      </g>

      {/* CHARACTER + ACTIVITY SCENE */}
      {config.character === 'dog' || config.character === 'cat'
        ? renderMascotScene(config.character, config.pose, config.expression, accentHex, config.signText, cx, groundY)
        : renderHumanScene(config.character, config.pose, config.expression, accentHex, config.signText, cx, groundY)}

      {/* Hand-drawn Ink Ground Stroke */}
      <path
        d={`M${width * 0.14} ${groundY + 2} Q ${cx} ${groundY - 2}, ${width * 0.86} ${groundY + 2}`}
        stroke="#111111"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Footer Signature & Authentic Newspaper Registration Dots */}
      <g id="strip-colophon">
        <text x="26" y={height - 24} fill="#4A4A4A" fontFamily="Georgia, serif" fontStyle="italic" fontSize="12">
          {config.signature.trim() || '@ugbackpage'}
        </text>

        <g transform={`translate(${width - 78}, ${height - 34})`}>
          <rect x="0" y="0" width="11" height="8" fill="#111111" stroke="#111111" strokeWidth="1" />
          <rect x="14" y="0" width="11" height="8" fill="#E63946" stroke="#111111" strokeWidth="1" />
          <rect x="28" y="0" width="11" height="8" fill="#2563EB" stroke="#111111" strokeWidth="1" />
          <rect x="42" y="0" width="11" height="8" fill="#FAF9F6" stroke="#111111" strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}

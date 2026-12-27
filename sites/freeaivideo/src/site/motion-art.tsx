import { Cat, Dog, Droplet, Eye, Heart, Mountain, PersonStanding, Sparkle, Sun } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { Motion } from '~/photo-effects';
import './motion-art.css';

type Sketch = Exclude<Motion, 'fx-photo-slice'>;

const sketches = {
  'fx-rainbow-breath': {
    tint: '#563786',
    art: (
      <>
        <path d="M20 67 Q59 37 59 86 L70 105 58 108 58 128 Q58 137 37 136 L37 158" fill="#433660" />
        <path d="M38 85 q6 6 12 0 M58 117 h-8" />
        {['#ff738e', '#ffb052', '#ffe387', '#61efc7', '#88a6ff'].map((color, i) => (
          <path
            key={color}
            className="sketch-trace"
            transform={`translate(0 ${i * 6})`}
            stroke={color}
            strokeWidth="5"
            pathLength="1"
            d="M75 106 C108 116 102 39 154 60 Q172 67 170 81"
          />
        ))}
        <Sparkle x={132} y={111} size={24} color="#ffdf84" fill="#ffdf84" />
      </>
    ),
  },
  'fx-dog-hearts': {
    tint: '#65344e',
    art: (
      <>
        <g className="sketch-tilt">
          <ellipse cx="100" cy="128" rx="36" ry="35" fill="#ae6244" stroke="none" />
          <Dog x={44} y={67} size={112} strokeWidth={1.2} />
        </g>
        {[39, 85, 134].map((x, i) => (
          <g key={x} className={`sketch-rise beat-${i}`}>
            <Heart x={x} y={i === 1 ? 20 : 44} size={i === 1 ? 32 : 23} fill="#ff709e" color="#ffb5cb" />
          </g>
        ))}
      </>
    ),
  },
  'fx-calendar-flip-2027': {
    tint: '#304f77',
    art: (
      <>
        <rect x="35" y="47" width="130" height="115" rx="13" fill="#eeeaff" />
        <rect x="35" y="47" width="130" height="33" rx="9" fill="#8c79ed" />
        <text
          x="100"
          y="134"
          fontSize="38"
          fontWeight="bold"
          stroke="none"
          textAnchor="middle"
          fill="#282049"
        >
          2027
        </text>
        <path
          className="sketch-page"
          d="M36 79 H164 V124 Q128 94 36 85 Z"
          stroke="#c3b2ff"
          fill="#c3b2ff"
          opacity=".85"
        />
        <path d="M64 37 v20 M136 37 v20" strokeWidth="9" />
      </>
    ),
  },
  'fx-neon-eyes': {
    tint: '#124a64',
    art: (
      <>
        {[21, 98].map((x) => (
          <g key={x}>
            <Eye x={x} y="74" size={67} strokeWidth={1.5} />
            <path
              className="sketch-trace"
              stroke="#53fff8"
              strokeWidth="6"
              pathLength="1"
              d={`M${x + 34} 107 l48 -62`}
            />
          </g>
        ))}
      </>
    ),
  },
  'fx-retro-film': {
    tint: '#713b29',
    art: (
      <>
        <rect x="23" y="43" width="154" height="114" rx="8" fill="#442633" stroke="#ffcf92" />
        <path stroke="#ffc988" strokeDasharray="7 9" strokeWidth="7" d="M34 56 h134 M34 144 h134" />
        <Sun x={109} y={70} size={37} color="#ffe693" fill="#ffb65a" />
        <Mountain x={52} y={63} size={80} strokeWidth={1.25} fill="#975340" color="#ffe2bc" />
        <path
          className="sketch-leak"
          fill="#ffb465"
          stroke="none"
          opacity=".48"
          d="M60 44 h43 l-28 112 H32Z"
        />
      </>
    ),
  },
  'fx-afterimage-dance': {
    tint: '#463675',
    art: (
      <>
        {['#a06adf', '#50e5de', '#fff4dc'].map((color, i) => (
          <g key={color} className={`sketch-step beat-${2 - i}`}>
            <PersonStanding color={color} x={6 + i * 26} y={32} size={134} strokeWidth={2} />
          </g>
        ))}
        <path stroke="#9688ca" d="M41 170 H164" />
      </>
    ),
  },
  'fx-crystal-nails': {
    tint: '#693863',
    art: (
      <g className="sketch-tilt">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${32 + 48 * i},${i === 1 ? 42 : 60})`}>
            <path fill="#b8789b" d="M0 86 V20 a20 20 0 0 1 40 0 V86" stroke="#ffc8e0" />
            <rect width="31" height="48" x="4.5" y="9" rx="14" fill="#64377e" stroke="#f5b6f0" />
            <g className={`sketch-glint beat-${i}`}>
              <Sparkle x={3} y={11} size={34} color="#fff5cd" fill="#fff5cd" />
            </g>
          </g>
        ))}
      </g>
    ),
  },
  'fx-wok-toss': {
    tint: '#693626',
    art: (
      <>
        <path d="M28 117 Q82 205 147 117 Z" fill="#574557" />
        <path d="M144 118 l34 -21" strokeWidth="10" stroke="#ffc479" />
        <g className="sketch-toss">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <path
              key={i}
              strokeWidth="7"
              stroke={['#fff2bc', '#fea556', '#bcdb91'][i % 3]}
              d={`M${43 + 11 * i} ${53 + 2 * (i - 4) ** 2 + (i % 2) * 14} l6 ${i % 2 ? 4 : -4}`}
            />
          ))}
        </g>
        <path className="sketch-rise" stroke="#ffd5ac" d="M70 107 q-12 -9 -2 -20 M99 110 q12 -10 2 -21" />
      </>
    ),
  },
  'fx-cat-tear': {
    tint: '#284577',
    art: (
      <>
        <Cat x="28" y="22" size={144} strokeWidth={1.15} fill="#7866aa" />
        <g className="sketch-drop">
          <Droplet x="110" y="112" size={30} fill="#5cccea" color="#acfbff" />
        </g>
      </>
    ),
  },
  'fx-anniversary-petals': {
    tint: '#733144',
    art: (
      <>
        <g className="sketch-close">
          <Heart x="31" y="64" size={83} color="#ff9fac" fill="#a7385d" strokeWidth={1.4} />
        </g>
        <Heart x="85" y="64" size={83} color="#ffe5cc" fill="#d66182" strokeWidth={1.4} />
        {[30, 68, 111, 158].map((x, i) => (
          <g key={x} className={`sketch-drop beat-${i % 3}`}>
            <path fill="#ff9cba" stroke="none" d={`M${x} ${31 + (i % 2) * 18} q20 2 9 18 q-16 -4 -9 -18`} />
          </g>
        ))}
      </>
    ),
  },
  'fx-gift-reveal': {
    tint: '#604326',
    art: (
      <>
        <rect x="75" y="68" width="50" height="87" rx="12" fill="#bd7335" stroke="#ffde9b" />
        <rect x="84" y="43" width="32" height="25" rx="6" fill="#2a2027" stroke="#ffe2ae" />
        <Sparkle x={88} y={103} size={24} color="#ffefad" />
        {[-1, 1].map((sign) => (
          <g key={sign} transform={`translate(100,100) scale(${sign},1)`}>
            <path
              className="sketch-bow"
              stroke="#ffcd66"
              strokeWidth="7"
              d="M80 4 H38 Q7 -39 5 -8 Q5 6 38 4 L20 36"
            />
          </g>
        ))}
      </>
    ),
  },
  'fx-roller-coaster-trail': {
    tint: '#1d514e',
    art: (
      <>
        <path stroke="#73baad" d="M24 153 L61 115 85 141 108 120 133 143 154 130 176 153 Z" fill="#234651" />
        <path
          className="sketch-trace"
          stroke="#88ffdf"
          strokeWidth="6"
          pathLength="1"
          d="M19 107 C42 107 32 42 65 42 S89 111 114 104 S133 61 157 72 Q166 76 181 100"
        />
        <Sparkle x={100} y={37} size={22} fill="#ffdb73" color="#ffdb73" />
      </>
    ),
  },
} satisfies Record<Sketch, { tint: string; art: ReactNode }>;

export function MotionArt({ motion, play }: { motion: Sketch; play?: boolean }) {
  const { tint, art } = sketches[motion];
  return (
    <span
      className={play ? 'motion-art motion-playing' : 'motion-art'}
      aria-hidden="true"
      style={{ '--tint': tint } as CSSProperties}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        stroke="#fff1ea"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {art}
      </svg>
    </span>
  );
}

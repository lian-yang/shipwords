import { Cat, Dog, Droplet, Eye, Heart, Mountain, PersonStanding, Sparkle, Sun } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { Motion } from '~/photo-effects';
import './motion-art.css';

type Sketch = Exclude<Motion, 'fx-photo-slice'>;

const sketches = {
  'fx-vhs-tracking': {
    tint: '#483471',
    art: (
      <>
        <rect x="10" y="26" width="180" height="145" rx="22" fill="#28213e" stroke="#c5b0ed" />
        <rect x="22" y="38" width="156" height="110" rx="13" fill="#553d94" stroke="none" />
        <g className="sketch-signal" stroke="none">
          <circle cx="111" cy="86" r="32" fill="#ff9978" />
          <path fill="#f6529e" d="M32 135V87H53V65H70V112H98V98H122V78H147V55H163V135Z" />
          <path fill="#48f1ec" d="M37 136V91H58V69H75V116H103V102H127V82H152V59H168V136Z" />
          <path fill="#161731" d="M35 139V90H56V68H73V115H101V101H125V81H150V58H166V139Z" />
          <path
            stroke="#ffd394"
            strokeWidth="3"
            strokeDasharray="2 7"
            d="M63 77v29M134 89v36M158 68v35M44 99v25"
          />
        </g>
        <path
          d="M28 54h144M28 70h144M28 86h144M28 102h144M28 118h144M28 134h144"
          opacity=".24"
          strokeWidth="2"
        />
        <g className="sketch-tracking" strokeWidth="3">
          <path strokeDasharray="16 5 2 4 28 2 7 5" d="M27 89h146M35 96h133" />
          <path stroke="#6fffee" strokeDasharray="4 6 24 3 8 2" d="M30 92h139" />
        </g>
        <path d="M36 159h55" stroke="#0e0d1d" strokeWidth="6" />
        <circle cx="151" cy="159" r="3" fill="#ff7653" stroke="none" />
      </>
    ),
  },
  'fx-camera-focus': {
    tint: '#21596c',
    art: (
      <>
        <g className="sketch-distant" stroke="none">
          <circle cx="135" cy="54" r="24" fill="#ffca73" />
          <path d="M13 103 64 39 104 87 129 71 187 114H13Z" fill="#80d7cd" />
          <path d="m43 65 21-26 20 24-14-5-7 8-8-7Z" fill="#fff1ea" />
          <path d="M12 108 58 84 91 98 149 65 188 93V130H12Z" fill="#338097" />
          <path d="M12 116Q77 85 111 111T188 91V133H12Z" fill="#133f52" />
        </g>
        <g className="sketch-near">
          <path d="M12 163H188M46 172H127" stroke="#ffbd88" />
          <path d="M115 117C154 105 155 148 113 146" stroke="#ff9364" strokeWidth="9" />
          <path d="M46 107V139Q46 162 71 162H94Q118 162 118 139V107" fill="#ff8252" />
          <ellipse cx="82" cy="107" rx="36" ry="9" fill="#612f38" />
          <path d="M58 127V137Q58 146 65 149" stroke="#ffe2b3" />
        </g>
        <path d="M14 43V21H36M164 21H186V43M14 157V179H36M164 179H186V157" strokeWidth="3" />
      </>
    ),
  },
  'fx-face-stretch': {
    tint: '#804654',
    art: (
      <>
        <g stroke="#ffb488">
          <path d="M35 63 22 50 M28 75 12 70 M165 63 178 50 M172 75 188 70" />
        </g>
        <g className="sketch-stretch">
          <path d="M50 94C50 66 71 44 100 44S150 66 150 94Q172 151 100 156Q28 151 50 94Z" fill="#ffc264" />
          <g fill="#ff8077" stroke="none">
            <ellipse cx="66" cy="110" rx="11" ry="7" />
            <ellipse cx="134" cy="110" rx="11" ry="7" />
          </g>
          <path d="M77 115 Q100 151 123 115 Q100 125 77 115Z" stroke="#502139" fill="#a33458" />
        </g>
        <path d="M70 94q9-18 18 0 M112 94q9-18 18 0" stroke="#502139" strokeWidth="6" />
        <Sparkle x={134} y={26} size={26} fill="#ffe4aa" />
      </>
    ),
  },
  'fx-tabletop-race': {
    tint: '#18545a',
    art: (
      <>
        <path d="M10 140H190 M38 151h54 M105 151h16" stroke="#80d7cd" strokeWidth="2" />
        <path d="M147 124V54h36v27h-36" />
        <path fill="#fff1ea" stroke="none" d="M147 54h12v13.5h-12zM171 54h12v13.5h-12zM159 67.5h12V81h-12z" />
        <g className="sketch-race">
          <g className="sketch-chalk">
            <path
              pathLength={1}
              d="M41 121H34V104L53 101 65 84H90L103 101 118 106 122 121H110M91 121H60M54 101H103M79 86V101M34 104L29 94H19"
            />
            {[51, 100].map((x) => (
              <circle key={x} pathLength={1} cx={x} cy="121" r="10" stroke="#ffca69" />
            ))}
            <path pathLength={1} d="M11 112H24M17 122H26" stroke="#ffca69" />
          </g>
        </g>
      </>
    ),
  },
  'fx-midnight-clock': {
    tint: '#383578',
    art: (
      <>
        <path
          d="M0 174H20V155H37V170H55V143H75V161H104V153H127V167H145V135H163V158H182V148H200V200H0Z"
          fill="#191630"
          stroke="none"
        />
        <path d="M60 154h6m-6 9h6m84-17h7m-7 9h7m-44 10h5m64 3h7" strokeWidth="3" stroke="#ffc776" />
        <g className="sketch-dial" stroke="#ffda85">
          <circle cx="100" cy="79" r="54" strokeWidth="2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <path key={angle} transform={`rotate(${angle} 100 79)`} d="M100 32v5" />
          ))}
          <path d="M100 79V53" strokeWidth="6" />
          <path className="sketch-hand" d="M100 79H64" />
          <circle cx="100" cy="79" r="3" fill="#fff1ea" />
        </g>
        <g className="sketch-stars" fill="#ffda85">
          <Sparkle x={24} y={38} size={21} />
          <Sparkle x={140} y={85} size={28} />
          <Sparkle x={98} y={24} size={14} />
          <Sparkle x={64} y={97} size={16} />
        </g>
      </>
    ),
  },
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

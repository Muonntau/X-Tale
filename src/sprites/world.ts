import { eyes, illustrate, shadow, svg } from './kit';

export const worldSprites: Record<string, string> = {
  anansi: svg(`${shadow()}<g class="bob">
    <path d="M20 30 h120 v150 h-120 z" fill="#f4e1b0"/>
    <path d="M20 30 h120 v12 h-120 z" fill="#1a120c"/>
    <path d="M20 54 h120 M20 78 h120 M20 102 h120" stroke="#c4553a" stroke-width="6"/>
    <path d="M20 66 h120 M20 90 h120" stroke="#e6c27a" stroke-width="4"/>
    <circle cx="80" cy="120" r="16" fill="#1a120c"/>
    ${eyes(80, 118, '#1a120c', '#f2d48a')}
    <path d="M74 128 q6 4 12 0" fill="none" stroke="#f2d48a"/>
    <g class="gesture"><path d="M80 136 l-28 28 M80 136 l28 28 M80 136 l-36 8 M80 136 l36 8 M80 104 l-20 -28 M80 104 l20 -28 M64 116 l-30 -6 M96 116 l30 -6" stroke="#1a120c" stroke-width="2.4" stroke-linecap="round"/></g>
    <circle cx="46" cy="166" r="3" fill="#1a120c"/>
    <circle cx="114" cy="166" r="3" fill="#1a120c"/>
  </g>`),

  ijapa: svg(`${shadow()}<g class="bob">
    <ellipse cx="80" cy="150" rx="34" ry="16" fill="#2f4a38"/>
    <path d="M52 150 l-8 20 M70 162 l-2 18 M96 162 l4 18 M112 148 l10 16" stroke="#6b8f3a" stroke-width="4"/>
    <path d="M50 132 h60 v24 h-60 z" fill="#1d4e89"/>
    <path d="M58 132 v24 M74 132 v24 M90 132 v24 M50 144 h60" stroke="#f7f1de" stroke-width="2"/>
    <circle cx="108" cy="112" r="12" fill="#6b8f3a"/>
    ${eyes(108, 110, '#6b8f3a')}
    <path d="M116 118 l8 2" stroke="#2f4a38" stroke-width="2"/>
    <g class="sway"><path d="M46 140 C24 120 30 100 48 114" fill="#2f4a38"/></g>
  </g>`),

  sungura: svg(`${shadow()}<g class="bob">
    <ellipse cx="80" cy="156" rx="26" ry="18" fill="#c4a574"/>
    <circle cx="96" cy="124" r="16" fill="#d7c4a4"/>
    <g class="sway"><ellipse cx="84" cy="86" rx="7" ry="22" fill="#d7c4a4"/>
      <ellipse cx="108" cy="84" rx="7" ry="24" fill="#d7c4a4"/>
      <ellipse cx="84" cy="90" rx="3" ry="12" fill="#f3c9c0"/>
      <ellipse cx="108" cy="88" rx="3" ry="12" fill="#f3c9c0"/></g>
    ${eyes(98, 122, '#d7c4a4')}
    <ellipse cx="110" cy="130" rx="4" ry="2.4" fill="#c47a8a"/>
    <path d="M58 150 c-16 8 -18 22 -6 20" fill="#c4a574"/>
    <path d="M70 112 h28 v16 h-28 z" fill="#c4553a"/>
    <path d="M74 118 h20" stroke="#e6c27a" stroke-width="2"/>
    <path d="M74 124 h16" stroke="#1a120c" stroke-width="2"/>
  </g>`),

  hlakanyana: illustrate({
    skin: '#c48958',
    headY: 96,
    headRx: 14,
    headRy: 15,
    legs: `<path d="M62 156 h10 v18 h-12 z" fill="#3a2a1c"/><path d="M84 156 h10 v18 h-12 z" fill="#3a2a1c"/>`,
    body: `<path d="M58 112 h40 l4 46 h-48 z" fill="#e07a2f"/><path d="M66 120 h16 v8 h-16 z" fill="#f7f1de"/><circle cx="70" cy="124" r="1.4" fill="#1a120c"/><circle cx="78" cy="124" r="1.4" fill="#1a120c"/>`,
    hair: `<path d="M66 90 h28 v6 h-28 z" fill="#1a120c"/>`,
    prop: `<ellipse cx="112" cy="140" rx="12" ry="8" fill="#6b4632"/><path d="M104 136 h16" stroke="#e6c27a" stroke-width="2"/>`,
    mouth: `<path d="M74 108 q6 5 12 0" fill="none" stroke="#5c2a22" stroke-width="1.2"/>`,
  }),

  'brer-rabbit': svg(`${shadow()}<g class="bob">
    <path d="M30 70 C20 120 40 160 70 150" fill="none" stroke="#2f4a38" stroke-width="2"/>
    <path d="M24 90 c8 8 6 16 -2 14 M36 110 c8 6 6 14 -2 12" stroke="#2f4a38" stroke-width="1.5"/>
    <ellipse cx="86" cy="150" rx="24" ry="18" fill="#8a8f86"/>
    <circle cx="104" cy="118" r="15" fill="#c5c8c0"/>
    <g class="sway"><ellipse cx="92" cy="84" rx="6" ry="20" fill="#c5c8c0"/>
      <ellipse cx="114" cy="82" rx="6" ry="22" fill="#c5c8c0"/></g>
    ${eyes(104, 116, '#c5c8c0')}
    <ellipse cx="116" cy="126" rx="4" ry="2.5" fill="#c47a8a"/>
    <path d="M70 146 c-14 10 -16 20 -4 18" fill="#8a8f86"/>
    <path d="M78 132 h22 v14 h-22 z" fill="#6b4632"/>
    <path d="M82 136 h6 v6 h-6 z" fill="#c4a574"/>
    <path d="M92 136 h6 v6 h-6 z" fill="#8c2f2a"/>
  </g>`),

  'paul-bunyan': svg(`${shadow()}<g class="bob">
    <ellipse cx="46" cy="176" rx="22" ry="12" fill="#3d6ea8"/>
    <path d="M30 168 c8 -16 28 -16 34 0" fill="#1d3557"/>
    <circle cx="58" cy="156" r="6" fill="#d7c4a4"/>
    <path d="M40 120 h48 v46 h-56 z" fill="#8c2f2a"/>
    <path d="M52 128 h20 v16 h-20 z" fill="#1a3a6b"/>
    <path d="M56 128 h4 v16 h-4 z M64 128 h4 v16 h-4 z" fill="#c4a574"/>
    <circle cx="64" cy="92" r="18" fill="#e7b896"/>
    <path d="M46 86 C44 58 86 56 82 88" fill="#3a2418"/>
    ${eyes(64, 92, '#e7b896')}
    <path d="M54 104 q8 5 16 0" fill="none" stroke="#6a3a22" stroke-width="1.4"/>
    <g class="gesture"><path d="M96 130 l36 -20" stroke="#c4a574" stroke-width="5"/>
      <path d="M124 100 l16 -16 l4 18 z" fill="#d7d3cc" stroke="#2a2118"/></g>
  </g>`),

  coyote: svg(`${shadow()}<g class="bob">
    <path d="M20 150 h120" stroke="#c4a574" stroke-width="2"/>
    <path d="M30 146 l6 -10 M50 148 l4 -8 M120 146 l-6 -8" stroke="#a68462" stroke-width="1.5"/>
    <path d="M40 150 C36 120 70 112 96 124 C120 112 140 130 132 152 C110 146 70 160 40 150 Z" fill="#b08968"/>
    <path d="M96 124 L130 96 L118 128 Z" fill="#c4a574"/>
    <path d="M108 108 L120 86 L116 114 Z" fill="#a67850"/>
    ${eyes(112, 116, '#c4a574', '#2a2118')}
    <path d="M124 122 l12 2" stroke="#2a2118" stroke-width="1.5"/>
    <g class="sway"><path d="M48 132 C24 110 20 90 40 100" fill="#8a6848"/></g>
    <path d="M70 146 l-4 16 M88 150 l2 16 M108 150 l6 14" stroke="#8a6848" stroke-width="3"/>
    <path d="M24 40 h16 l-8 10 z M48 28 h12 l-6 8 z" fill="#d7c4a4" opacity="0.7"/>
  </g>`),

  'ti-jean': illustrate({
    skin: '#f0c7a4',
    legs: `<path d="M56 158 h16 v26 h-20 z" fill="#3a2a1c"/><path d="M88 158 h16 v26 h-20 z" fill="#3a2a1c"/>`,
    body: `<path d="M50 108 h60 l6 54 h-72 z" fill="#8c2f2a"/><path d="M62 116 h28 v12 h-28 z" fill="#f4e7c8"/><path d="M48 124 h64" stroke="#e6c27a" stroke-width="4"/>`,
    hair: `<path d="M62 70 C60 48 102 48 98 72" fill="#5c3b2e"/>`,
    hat: `<path d="M58 64 h44 l-6 12 h-32 z" fill="#c4553a"/><path d="M74 52 h12 v14 h-12 z" fill="#f7f1de"/>`,
    prop: `<path d="M112 150 l8 -36" stroke="#8a6a3b" stroke-width="3"/><path d="M116 112 l10 -8 l2 8 z" fill="#c4a574"/>`,
    back: `<path d="M24 46 c16 4 18 20 2 18" fill="#f7f1de" opacity="0.8"/>`,
  }),

  'la-llorona': svg(`${shadow()}<g class="bob">
    <path d="M20 176 c30 -8 90 -8 120 0" fill="none" stroke="#7ea8b8" stroke-width="4"/>
    <path d="M30 176 c20 6 80 6 100 -2" fill="none" stroke="#b7d4e2" stroke-width="2"/>
    <g class="sway"><path d="M48 70 C30 120 36 180 80 188 C124 180 128 120 110 70 C96 96 64 96 48 70 Z" fill="#f7f1de"/>
      <path d="M56 86 C52 40 112 40 104 90" fill="#f7f1de"/>
      <path d="M62 100 v50 M98 100 v46" stroke="#d5e7f3" stroke-width="1.4"/></g>
    <circle cx="80" cy="92" r="8" fill="#e7d3c4" opacity="0.9"/>
    <path d="M74 90 q6 4 12 0" fill="none" stroke="#8a6a6a" stroke-width="1"/>
    <path d="M70 96 q4 6 2 8 M90 96 q-2 6 2 8" stroke="#9ec4de" stroke-width="1" fill="none"/>
  </g>`),

  'pedro-urdemales': illustrate({
    skin: '#d9a574',
    legs: `<path d="M56 158 h16 v26 h-20 z" fill="#3a2a1c"/><path d="M90 158 h16 v26 h-20 z" fill="#3a2a1c"/>`,
    body: `<path d="M44 112 h72 l-4 52 h-64 z" fill="#6b3a2a"/><path d="M48 112 h64 l-6 14 h-52 z" fill="#c4a574"/><path d="M70 126 v36" stroke="#e6c27a" stroke-width="2"/>`,
    hair: `<path d="M64 74 h32 v6 h-32 z" fill="#1a120c"/>`,
    hat: `<ellipse cx="80" cy="66" rx="28" ry="6" fill="#2a2118"/><path d="M64 66 h32 v-16 h-32 z" fill="#3a2a1c"/>`,
    prop: `<path d="M112 150 c8 -16 20 -18 24 -8" fill="none" stroke="#8a6a3b" stroke-width="2"/><circle cx="136" cy="136" r="6" fill="#8c2f2a"/>`,
    mouth: `<path d="M70 88 q12 8 22 -2" fill="none" stroke="#6a3a22" stroke-width="1.3"/>`,
  }),

  saci: svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M40 150 c20 -40 60 -40 80 0 c-20 -10 -60 -10 -80 0 z" fill="#d7d3cc" opacity="0.85"/>
      <path d="M50 140 c16 -20 44 -20 60 0" fill="none" stroke="#b7b1a4" stroke-width="2"/></g>
    <path d="M78 150 h16 v28 h-20 z" fill="#2a2118"/>
    <path d="M58 112 h44 l6 42 h-56 z" fill="#c4553a"/>
    <circle cx="80" cy="86" r="16" fill="#8a5a3c"/>
    <g class="sway"><path d="M60 78 h40 l-4 18 h-32 z" fill="#8c2f2a"/>
      <path d="M64 70 h32 v10 h-32 z" fill="#9d2a2a"/></g>
    ${eyes(80, 86, '#8a5a3c', '#f7f1de')}
    <path d="M72 98 q8 5 16 0" fill="none" stroke="#3a2418"/>
    <g class="gesture"><path d="M108 100 l16 -6" stroke="#6b4632" stroke-width="3"/>
      <circle cx="126" cy="90" r="4" fill="#d7d3cc"/></g>
  </g>`),

  'juan-el-zorro': svg(`${shadow()}<g class="bob">
    <path d="M36 160 C30 130 70 124 100 136 C124 122 146 142 136 164 C100 156 60 172 36 160 Z" fill="#c47a28"/>
    <path d="M100 136 L132 108 L122 140 Z" fill="#e0a15a"/>
    <path d="M112 120 L126 96 L120 126 Z" fill="#f2d48a"/>
    ${eyes(116, 128, '#e0a15a')}
    <ellipse cx="132" cy="136" rx="5" ry="3" fill="#6b4632"/>
    <g class="sway"><path d="M40 148 C18 130 16 110 36 122" fill="#a86a28"/></g>
    <path d="M60 158 l-6 16 M80 162 l0 16 M102 160 l8 14" stroke="#a86a28" stroke-width="3"/>
    <path d="M24 150 h16 v10 h-12 z" fill="#6b8f3a"/>
    <ellipse cx="46" cy="148" rx="5" ry="3" fill="#c4a574"/>
  </g>`),

  tiddalik: svg(`${shadow()}<g class="bob">
    <path d="M24 168 h112" stroke="#7ea8b8" stroke-width="3"/>
    <path d="M30 168 c10 8 90 8 100 0" fill="none" stroke="#b7d4e2" stroke-width="2"/>
    <ellipse cx="80" cy="132" rx="42" ry="32" fill="#6b8f3a"/>
    <ellipse cx="80" cy="138" rx="28" ry="18" fill="#c5d4a4"/>
    <circle cx="80" cy="92" r="20" fill="#6b8f3a"/>
    ${eyes(80, 90, '#6b8f3a', '#2a2118')}
    <path d="M68 104 q12 10 24 0" fill="none" stroke="#2f4a38" stroke-width="1.6"/>
    <path d="M40 150 l-8 12 M120 150 l8 12" stroke="#5c7a32" stroke-width="4"/>
    <path d="M36 120 h12 M112 120 h12" stroke="#c5d4a4" stroke-width="3"/>
  </g>`),

  maui: svg(`${shadow()}<g class="bob">
    <path d="M18 176 h70 l8 -16 h-60 z" fill="#6b4632"/>
    <path d="M30 160 v-20" stroke="#3a2a1c" stroke-width="2"/>
    <path d="M48 156 h16 v22 h-20 z" fill="#3a2a1c"/>
    <path d="M74 156 h16 v22 h-20 z" fill="#3a2a1c"/>
    <path d="M42 108 h56 l6 50 h-68 z" fill="#c4553a"/>
    <path d="M54 116 h28" stroke="#1a120c" stroke-width="3"/>
    <path d="M58 128 h20" stroke="#f2d48a" stroke-width="2"/>
    <path d="M54 140 h28" stroke="#1a120c" stroke-width="3"/>
    <circle cx="70" cy="80" r="16" fill="#c48958"/>
    <path d="M54 74 h32 v8 h-32 z" fill="#1a120c"/>
    ${eyes(70, 80, '#c48958')}
    <g class="gesture"><path d="M104 120 c16 -10 28 -6 36 6" fill="none" stroke="#e6c27a" stroke-width="3"/>
      <path d="M136 112 c8 -16 18 -16 16 0 c-6 2 -12 6 -16 10 z" fill="#e6c27a"/></g>
  </g>`),
};

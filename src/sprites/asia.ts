import { eyes, illustrate, shadow, svg } from './kit';

export const asiaSprites: Record<string, string> = {
  momotaro: svg(`${shadow()}<g class="bob">
    <path d="M54 156 h16 v28 h-20 z" fill="#2a2118"/>
    <path d="M90 156 h16 v28 h-20 z" fill="#2a2118"/>
    <path d="M48 104 h64 l8 58 h-80 z" fill="#f4e7c8"/>
    <path d="M60 112 h40 v16 h-40 z" fill="#8c2f2a"/>
    <circle cx="80" cy="76" r="16" fill="#f0c7a4"/>
    <path d="M62 70 h36 v8 h-36 z" fill="#1a120c"/>
    <path d="M58 62 h44 l-6 12 h-32 z" fill="#8c2f2a"/>
    ${eyes(80, 76, '#f0c7a4')}
    <g class="gesture"><circle cx="118" cy="120" r="16" fill="#f3b4a8" stroke="#c4553a" stroke-width="2"/>
      <path d="M110 120 h16 M118 112 v16" stroke="#c4553a" stroke-width="1.4" opacity="0.7"/></g>
    <circle cx="36" cy="150" r="8" fill="#c4a574"/>
    <circle cx="28" cy="132" r="6" fill="#6b8f3a"/>
    <path d="M130 150 l8 -16 l6 4" fill="none" stroke="#2a2118" stroke-width="1.5"/>
  </g>`),

  urashima: svg(`${shadow()}<g class="bob">
    <g class="sway"><ellipse cx="118" cy="168" rx="28" ry="12" fill="#2f6b4f"/>
      <circle cx="140" cy="160" r="8" fill="#3e8f78"/>
      <path d="M146 156 l10 -4" stroke="#1d4a38" stroke-width="2"/></g>
    <path d="M50 156 h16 v26 h-20 z" fill="#3a2a1c"/>
    <path d="M84 156 h16 v26 h-20 z" fill="#3a2a1c"/>
    <path d="M44 108 h64 l6 52 h-76 z" fill="#1d3557"/>
    <path d="M56 116 h28 v12 h-28 z" fill="#f4e7c8"/>
    <circle cx="74" cy="78" r="16" fill="#f0c7a4"/>
    <path d="M58 72 h32 v6 h-32 z" fill="#1a120c"/>
    <path d="M56 60 h40 l-4 12 h-32 z" fill="#c4a574"/>
    ${eyes(74, 78, '#f0c7a4')}
    <g class="gesture"><rect x="104" y="112" width="16" height="12" fill="#8c2f2a" stroke="#e6c27a"/>
      <path d="M108 112 v-10 h8 v10" fill="none" stroke="#e6c27a"/></g>
  </g>`),

  kaguya: svg(`${shadow()}<g class="bob">
    <path d="M108 150 h8 v40" stroke="#6b8f3a" stroke-width="4"/>
    <path d="M100 146 h24 l-12 -20 z" fill="#6b8f3a"/>
    <g class="sway"><path d="M40 120 C22 150 30 190 80 196 C130 188 132 150 112 120 C96 140 58 140 40 120 Z" fill="#f7f1de"/>
      <path d="M52 132 h64" stroke="#e6c27a" stroke-width="1.5"/>
      <path d="M58 150 h52" stroke="#d7c4a4" stroke-width="1.2"/>
      <circle cx="80" cy="40" r="16" fill="#f7f1de" stroke="#e6c27a" stroke-width="2"/>
      <path d="M80 24 v-8 M66 34 l-6 -6 M94 34 l6 -6" stroke="#e6c27a" stroke-width="1.4"/></g>
    <circle cx="80" cy="86" r="14" fill="#f6d7c4"/>
    <path d="M64 84 C62 58 100 56 96 86" fill="#1a120c"/>
    ${eyes(80, 86, '#f6d7c4')}
  </g>`),

  heungbu: svg(`${shadow()}<g class="bob">
    <path d="M52 158 h16 v26 h-20 z" fill="#2a2118"/>
    <path d="M90 158 h16 v26 h-20 z" fill="#2a2118"/>
    <path d="M46 108 h68 l8 56 h-84 z" fill="#f2d48a"/>
    <path d="M58 116 h36 v14 h-36 z" fill="#1d4e89"/>
    <circle cx="80" cy="78" r="16" fill="#e0b090"/>
    <path d="M62 70 h36 v8 h-36 z" fill="#1a120c"/>
    <path d="M56 60 h48 l-6 12 h-36 z" fill="#1a120c"/>
    ${eyes(80, 78, '#e0b090')}
    <g class="sway"><path d="M112 70 c16 -20 28 -8 18 8 c-6 4 -14 2 -18 -8 z" fill="#2a2118"/>
      <path d="M124 62 l16 -8" stroke="#2a2118" stroke-width="2"/>
      <circle cx="112" cy="78" r="2" fill="#f7f1de"/></g>
    <g class="gesture"><path d="M120 130 c14 -8 22 8 8 16 c-10 2 -18 -4 -8 -16 z" fill="#6b8f3a" stroke="#2f4a38"/></g>
  </g>`),

  'sun-and-moon': svg(`${shadow()}<g class="bob">
    <path d="M36 150 h14 v28 h-16 z" fill="#3a2a1c"/>
    <path d="M30 112 h36 l4 42 h-44 z" fill="#e07a2f"/>
    <circle cx="48" cy="90" r="14" fill="#f0c7a4"/>
    <path d="M34 84 h28 v6 h-28 z" fill="#1a120c"/>
    ${eyes(48, 90, '#f0c7a4')}
    <g class="sway"><circle cx="48" cy="52" r="12" fill="#f2d48a" stroke="#c47a28"/>
      <path d="M48 36 v-6 M36 42 l-4 -4 M60 42 l4 -4 M40 62 l-4 4 M56 62 l4 4" stroke="#e0a15a" stroke-width="1.4"/></g>
    <path d="M96 150 h14 v28 h-16 z" fill="#5c3b2e"/>
    <path d="M90 114 h36 l4 40 h-44 z" fill="#1d3557"/>
    <circle cx="108" cy="94" r="13" fill="#f3d0b0"/>
    <path d="M94 90 C96 70 122 70 120 92" fill="#1a120c"/>
    ${eyes(108, 94, '#f3d0b0')}
    <g class="sway"><circle cx="108" cy="58" r="11" fill="#f7f1de" stroke="#9ec4de"/>
      <path d="M100 58 a8 8 0 1 0 12 -6" fill="#d5e7f3"/></g>
  </g>`),

  'monkey-king': svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M118 150 C140 120 150 80 130 60" fill="none" stroke="#c47a28" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M52 156 h16 v28 h-20 z" fill="#8c2f2a"/>
    <path d="M90 156 h16 v28 h-20 z" fill="#8c2f2a"/>
    <path d="M46 108 h68 l6 52 h-80 z" fill="#e0a15a"/>
    <path d="M58 116 h28 v20 h-28 z" fill="#f4e7c8"/>
    <path d="M62 116 l6 20 l6 -20 l6 20 l6 -20" fill="none" stroke="#8c2f2a" stroke-width="1.3"/>
    <circle cx="80" cy="78" r="18" fill="#e0a15a"/>
    <ellipse cx="58" cy="78" rx="8" ry="10" fill="#e0a15a"/>
    <ellipse cx="102" cy="78" rx="8" ry="10" fill="#e0a15a"/>
    <ellipse cx="80" cy="86" rx="8" ry="5" fill="#f3c9a0"/>
    ${eyes(80, 74, '#e0a15a', '#6b1d24')}
    <path d="M70 56 h20" stroke="#e6c27a" stroke-width="3"/>
    <g class="gesture"><path d="M112 120 l30 -46" stroke="#e6c27a" stroke-width="4"/>
      <path d="M136 70 l8 -8 l2 10 z" fill="#c4553a"/></g>
    <path d="M40 70 c-16 8 -8 24 4 18" fill="#c4553a"/>
  </g>`),

  'ye-xian': svg(`${shadow()}<g class="bob">
    <path d="M58 168 h12 v16 h-16 z" fill="#f7f1de" stroke="#e6c27a"/>
    <path d="M96 168 h12 v16 h-16 z" fill="#e6c27a"/>
    <g class="sway"><path d="M44 112 C30 150 36 186 80 190 C124 186 130 150 116 112 C100 128 60 128 44 112 Z" fill="#1d4e89"/>
      <path d="M56 124 h48" stroke="#e6c27a" stroke-width="1.5"/>
      <path d="M60 140 h40" stroke="#f7f1de" stroke-width="1"/></g>
    <circle cx="80" cy="80" r="15" fill="#f0c7a4"/>
    <path d="M62 78 C60 48 104 46 98 80" fill="#1a120c"/>
    <path d="M70 58 h20 l-2 8 h-16 z" fill="#e6c27a"/>
    ${eyes(80, 80, '#f0c7a4')}
    <g class="gesture"><ellipse cx="120" cy="148" rx="16" ry="7" fill="#f2d48a" stroke="#8a6a3b" stroke-width="1.4"/>
      <path d="M108 148 q12 -6 24 0" fill="none" stroke="#fff" stroke-width="1"/></g>
  </g>`),

  scheherazade: svg(`${shadow()}<g class="bob">
    <path d="M24 36 h112 v140 h-112 z" fill="#f4e1b0" opacity="0.35"/>
    <path d="M28 36 h104 v8 h-104 z" fill="#1d4e89"/>
    <path d="M28 168 h104 v8 h-104 z" fill="#1d4e89"/>
    <path d="M28 36 v140 M132 36 v140" stroke="#1d4e89" stroke-width="3"/>
    <g class="sway"><path d="M48 110 h64 l8 62 h-80 z" fill="#1d4e89"/>
      <path d="M58 120 h44 v16 h-44 z" fill="#c4553a"/>
      <path d="M62 142 h36" stroke="#e6c27a" stroke-width="2"/>
      <circle cx="80" cy="128" r="4" fill="#e6c27a"/></g>
    <circle cx="80" cy="78" r="15" fill="#e7b896"/>
    <path d="M60 76 C58 46 108 44 100 78" fill="#1a120c"/>
    <path d="M64 60 h32 l-4 8 h-24 z" fill="#e6c27a"/>
    <circle cx="96" cy="58" r="3" fill="#c4553a"/>
    ${eyes(80, 78, '#e7b896')}
    <g class="gesture"><path d="M108 112 h20 v24 h-20 z" fill="#f7f1de" stroke="#1d4e89"/>
      <path d="M112 120 h12 M112 126 h12" stroke="#1d4e89" stroke-width="1"/></g>
  </g>`),

  aladdin: svg(`${shadow()}<g class="bob">
    <path d="M54 156 h16 v28 h-20 z" fill="#6b4632"/>
    <path d="M90 156 h16 v28 h-20 z" fill="#6b4632"/>
    <path d="M48 108 h64 l6 52 h-76 z" fill="#1d6a5a"/>
    <path d="M60 116 h24 v18 h-24 z" fill="#f4e7c8"/>
    <path d="M64 116 l4 18 l4 -18 l4 18 l4 -18" fill="none" stroke="#e6c27a"/>
    <circle cx="80" cy="78" r="16" fill="#e0b090"/>
    <path d="M58 66 h44 l-8 14 h-28 z" fill="#f2d48a"/>
    <circle cx="80" cy="58" r="5" fill="#c4553a"/>
    ${eyes(80, 80, '#e0b090')}
    <g class="gesture"><path d="M112 124 c16 -2 22 10 10 16 c-12 2 -20 -6 -10 -16 z" fill="#e6c27a" stroke="#8a6a3b"/>
      <path d="M118 120 q6 -10 4 -16" stroke="#8a6a3b" fill="none" stroke-width="2"/></g>
  </g>`),

  sinbad: svg(`${shadow()}<g class="bob">
    <path d="M18 168 h50 l6 -16 h-40 z" fill="#6b4632"/>
    <path d="M28 152 v-24" stroke="#3a2a1c" stroke-width="2"/>
    <path d="M28 128 l16 -6 l-2 10 z" fill="#f7f1de"/>
    <path d="M52 156 h16 v28 h-20 z" fill="#2a2118"/>
    <path d="M78 156 h16 v28 h-20 z" fill="#2a2118"/>
    <path d="M46 108 h52 l6 52 h-64 z" fill="#8c2f2a"/>
    <path d="M58 116 h22 v12 h-22 z" fill="#f4e7c8"/>
    <circle cx="72" cy="78" r="15" fill="#e0b090"/>
    <path d="M54 68 h36 l-4 12 h-28 z" fill="#f2d48a"/>
    ${eyes(72, 78, '#e0b090')}
    <g class="gesture"><path d="M104 112 l28 -20" stroke="#d5dbe3" stroke-width="3"/>
      <path d="M100 116 l8 2 -2 6 z" fill="#e6c27a"/></g>
  </g>`),

  nasreddin: svg(`${shadow()}<g class="bob">
    <ellipse cx="108" cy="168" rx="30" ry="12" fill="#8a8f86"/>
    <path d="M80 156 c20 -8 40 -4 52 6" fill="none" stroke="#6b4632" stroke-width="4"/>
    <circle cx="136" cy="150" r="8" fill="#8a8f86"/>
    <path d="M142 148 l8 2" stroke="#3a2a1c" stroke-width="2"/>
    <path d="M40 120 h36 l4 36 h-44 z" fill="#f2d48a"/>
    <path d="M48 128 h16 v10 h-16 z" fill="#1d4e89"/>
    <circle cx="58" cy="96" r="14" fill="#e0b090"/>
    <g class="sway"><path d="M40 90 h36 l-6 16 h-24 z" fill="#f7f1de"/>
      <path d="M46 84 h24 v8 h-24 z" fill="#f7f1de"/></g>
    ${eyes(58, 96, '#e0b090')}
    <path d="M50 106 q8 5 16 0" fill="none" stroke="#6a3a22"/>
    <path d="M78 140 l14 10" stroke="#6b4632" stroke-width="3"/>
  </g>`),

  'tenali-rama': illustrate({
    skin: '#d9a574',
    legs: `<path d="M58 160 h14 v24 h-18 z" fill="#6b4632"/><path d="M88 160 h14 v24 h-18 z" fill="#6b4632"/>`,
    body: `<path d="M46 108 h68 c4 20 2 56 -6 64 h-56 c-8 -8 -10 -44 -6 -64 z" fill="#e6c27a"/><path d="M70 108 v64" stroke="#8c2f2a" stroke-width="3"/><path d="M56 128 h48" stroke="#8c2f2a" stroke-width="2"/>`,
    hair: `<path d="M62 72 h36 v8 h-36 z" fill="#1a120c"/><path d="M66 64 h8 v12 h-8 z M90 64 h8 v12 h-8 z" fill="#1a120c"/>`,
    hat: `<path d="M56 62 h48 l-6 8 h-36 z" fill="#f7f1de" stroke="#c4553a"/>`,
    prop: `<path d="M118 96 h18 v28 h-18 z" fill="#f3e6c4" stroke="#8a6a3b"/><path d="M122 104 h10 M122 110 h10 M122 116 h8" stroke="#5c4a38" stroke-width="1"/>`,
    mouth: `<path d="M70 88 q10 7 20 0" fill="none" stroke="#6a3a22" stroke-width="1.3"/>`,
  }),

  vikram: svg(`${shadow()}<g class="bob">
    <path d="M50 156 h18 v30 h-22 z" fill="#3a2a1c"/>
    <path d="M88 156 h18 v30 h-22 z" fill="#3a2a1c"/>
    <path d="M44 100 h64 l10 64 h-84 z" fill="#8c2f2a"/>
    <path d="M60 110 h32 v16 h-32 z" fill="#e6c27a"/>
    <circle cx="76" cy="74" r="16" fill="#d9a574"/>
    <path d="M58 62 h36 l-4 12 h-28 z" fill="#e6c27a"/>
    <circle cx="76" cy="54" r="4" fill="#c4553a"/>
    ${eyes(76, 74, '#d9a574')}
    <path d="M64 86 h16" stroke="#1a120c" stroke-width="1.4"/>
    <g class="sway"><circle cx="118" cy="70" r="14" fill="#6e7c8a"/>
      <path d="M108 62 q10 -16 20 0" fill="#3a4654"/>
      ${eyes(118, 70, '#6e7c8a', '#f2d48a')}
      <path d="M112 80 q6 4 12 0" fill="none" stroke="#24160f"/></g>
    <g class="gesture"><path d="M100 120 l24 -8" stroke="#c4a574" stroke-width="3"/></g>
  </g>`),

  'panchatantra-monkey': svg(`${shadow()}<g class="bob">
    <path d="M30 170 h70 v8 h-70 z" fill="#6b4632"/>
    <path d="M40 110 v60" stroke="#6b4632" stroke-width="6"/>
    <circle cx="78" cy="112" r="22" fill="#c47a28"/>
    <circle cx="78" cy="78" r="16" fill="#e0a15a"/>
    <ellipse cx="60" cy="74" rx="7" ry="9" fill="#e0a15a"/>
    <ellipse cx="96" cy="74" rx="7" ry="9" fill="#e0a15a"/>
    <ellipse cx="78" cy="84" rx="7" ry="4" fill="#f3c9a0"/>
    ${eyes(78, 76, '#e0a15a')}
    <g class="sway"><path d="M96 120 C120 110 132 140 110 150" fill="none" stroke="#c47a28" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M108 150 c16 4 28 16 20 22 c-14 -2 -28 -12 -20 -22 z" fill="#3e8f78"/>
    <circle cx="124" cy="166" r="2" fill="#f7f1de"/>
  </g>`),

  'juan-tamad': svg(`${shadow()}<g class="bob">
    <path d="M70 70 v90" stroke="#6b4632" stroke-width="5"/>
    <circle cx="70" cy="58" r="16" fill="#3f7a3a"/>
    <circle cx="62" cy="52" r="6" fill="#6b8f3a"/>
    <circle cx="80" cy="50" r="5" fill="#6b8f3a"/>
    <path d="M40 150 c20 -20 50 -16 64 4" fill="none" stroke="#2a2118" stroke-width="4"/>
    <ellipse cx="78" cy="156" rx="28" ry="10" fill="#3d6ea8"/>
    <circle cx="64" cy="140" r="12" fill="#d9a574"/>
    <path d="M52 136 h24 l-2 6 h-20 z" fill="#c4a574"/>
    ${eyes(64, 140, '#d9a574')}
    <path d="M58 148 q6 3 12 0" fill="none" stroke="#6a3a22"/>
    <g class="sway"><circle cx="86" cy="92" r="6" fill="#7a9e3a" stroke="#2f4a38"/></g>
  </g>`),

  'malakas-maganda': svg(`${shadow()}<g class="bob">
    <path d="M70 40 v130" stroke="#6b8f3a" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 50 c-24 16 -20 40 0 32 c20 8 24 -16 0 -32 z" fill="#8fb86a"/>
    <path d="M70 90 c-28 10 -24 36 0 28 c24 8 28 -18 0 -28 z" fill="#6b8f3a"/>
    <path d="M58 78 h24 v70 h-24 z" fill="#c4a574" opacity="0.35"/>
    <circle cx="52" cy="120" r="12" fill="#d9a574"/>
    <path d="M40 116 h20 v6 h-20 z" fill="#1a120c"/>
    ${eyes(52, 120, '#d9a574')}
    <path d="M44 132 h16 v28 h-12 z" fill="#8c2f2a"/>
    <circle cx="96" cy="124" r="12" fill="#f0c7a4"/>
    <path d="M84 118 C86 100 110 100 108 122" fill="#1a120c"/>
    ${eyes(96, 124, '#f0c7a4')}
    <path d="M86 136 h20 v30 h-16 z" fill="#f4e7c8"/>
    <path d="M40 168 h80" stroke="#6b4632" stroke-width="3"/>
  </g>`),

  kancil: svg(`${shadow()}<g class="bob">
    <ellipse cx="84" cy="150" rx="36" ry="18" fill="#c47a28"/>
    <path d="M52 146 l-10 16 M70 158 l-4 16 M100 158 l6 16 M118 148 l10 14" stroke="#8a5a32" stroke-width="3"/>
    <circle cx="118" cy="124" r="14" fill="#d0893e"/>
    <path d="M108 112 l-4 -16 l10 10 z" fill="#e0a15a"/>
    <path d="M124 110 l6 -16 l2 14 z" fill="#e0a15a"/>
    ${eyes(118, 122, '#d0893e', '#2a2118')}
    <ellipse cx="132" cy="128" rx="5" ry="3" fill="#6b4632"/>
    <g class="sway"><path d="M50 140 C28 120 30 100 48 112" fill="#c47a28"/></g>
    <path d="M40 80 c20 -20 40 -8 30 10" fill="#2f6b4f"/>
    <path d="M70 70 c16 -10 20 6 6 10" fill="#3e8f78"/>
    <circle cx="96" cy="148" r="6" fill="#f2d48a" opacity="0.8"/>
  </g>`),

  'sang-thong': svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M46 120 C30 150 40 190 80 188 C120 190 128 150 112 120 C98 142 62 142 46 120 Z" fill="#f2d48a" stroke="#c47a28" stroke-width="2"/>
      <path d="M60 140 q20 16 40 0" fill="none" stroke="#fff" stroke-width="1.4"/></g>
    <path d="M64 150 h14 v24 h-16 z" fill="#8c2f2a"/>
    <path d="M90 150 h14 v24 h-16 z" fill="#8c2f2a"/>
    <path d="M58 112 h44 l4 40 h-52 z" fill="#8c2f2a"/>
    <path d="M68 120 h20 v10 h-20 z" fill="#e6c27a"/>
    <circle cx="80" cy="86" r="14" fill="#e0b090"/>
    <path d="M64 80 h32 v6 h-32 z" fill="#1a120c"/>
    <path d="M66 70 h28 l-4 10 h-20 z" fill="#e6c27a"/>
    ${eyes(80, 86, '#e0b090')}
  </g>`),
};

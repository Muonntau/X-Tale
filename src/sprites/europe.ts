import { eyes, illustrate, shadow, svg } from './kit';

export const europeSprites: Record<string, string> = {
  'red-riding-hood': svg(`${shadow()}<g class="bob">
    <path d="M48 150 h18 v32 h-22 z" fill="#5c3b2e"/>
    <path d="M86 150 h18 v32 h-22 z" fill="#5c3b2e"/>
    <path d="M62 112 h36 l8 48 h-52 z" fill="#f4e7c8"/>
    <path d="M70 118 h12 v16 h-12 z" fill="#8c2f2a"/>
    <g class="sway"><path d="M46 78 C22 110 28 168 58 182 L70 100 Z" fill="#9d2a2a"/>
      <path d="M114 78 C138 110 132 168 102 182 L90 100 Z" fill="#8c2424"/>
      <path d="M50 70 h60 l8 28 c-20 16 -56 16 -76 0 z" fill="#b4332e"/>
      <path d="M58 48 h44 l6 24 h-56 z" fill="#b4332e"/>
    </g>
    <circle cx="80" cy="78" r="16" fill="#f0c7a4"/>
    ${eyes(80, 78, '#f0c7a4')}
    <path d="M74 88 q6 4 12 0" fill="none" stroke="#6a3a28" stroke-width="1.2"/>
    <g class="gesture"><path d="M108 128 c10 8 18 6 22 2 c-8 10 -20 14 -28 8 z" fill="#c9843a"/>
      <path d="M112 124 h16 v8 h-16 z" fill="#8a5a32"/>
      <path d="M116 132 c4 6 8 6 10 2" fill="none" stroke="#f4e7c8" stroke-width="1.4"/>
    </g>
  </g>`),

  'puss-in-boots': svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M104 128 C132 116 146 92 136 74" fill="none" stroke="#c4843c" stroke-width="6" stroke-linecap="round"/>
      <circle cx="134" cy="70" r="5" fill="#c4843c"/></g>
    <path d="M50 158 h22 v28 h-28 q2 -12 6 -28 z" fill="#2a2118"/>
    <path d="M90 158 h22 v28 h-28 q2 -12 6 -28 z" fill="#2a2118"/>
    <path d="M46 154 h28 v8 h-30 z" fill="#f6efe0"/>
    <path d="M86 154 h28 v8 h-30 z" fill="#f6efe0"/>
    <path d="M60 100 h40 l8 62 h-56 z" fill="#d0893e"/>
    <path d="M70 108 h22 v22 h-22 z" fill="#f6e7c4"/>
    <circle cx="81" cy="118" r="3" fill="#7a1e32"/>
    <g class="sway"><path d="M58 96 C26 112 24 158 50 172 L68 104 Z" fill="#7a1e32"/>
      <path d="M60 108 C40 120 40 150 56 162" fill="none" stroke="#e6c27a" stroke-width="1.3"/></g>
    <ellipse cx="80" cy="78" rx="20" ry="18" fill="#e0a45a"/>
    <path d="M62 70 L52 38 L78 64 Z" fill="#e0a45a"/>
    <path d="M98 70 L108 38 L82 64 Z" fill="#e0a45a"/>
    <path d="M64 66 L58 44 L76 62 Z" fill="#f3c9a0"/>
    <path d="M96 66 L102 44 L84 62 Z" fill="#f3c9a0"/>
    <path d="M56 66 h48 l-4 12 h-40 z" fill="#1d3557"/>
    <path d="M52 76 h56 v5 h-56 z" fill="#e6c27a"/>
    <g class="sway"><path d="M100 58 C122 44 128 26 116 18" fill="none" stroke="#1d3557" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 20 l12 -14 l3 16 z" fill="#f7f1de"/></g>
    ${eyes(80, 78, '#e0a45a')}
    <path d="M72 90 q8 5 16 0" fill="none" stroke="#6a3a22" stroke-width="1.2"/>
    <path d="M46 84 h14 M48 90 h12 M100 84 h14 M98 90 h12" stroke="#6a3a22" stroke-width="1"/>
    <g class="gesture"><path d="M112 118 L150 92" stroke="#d5dbe3" stroke-width="2"/>
      <path d="M108 122 l10 -2 -1 8 z" fill="#e6c27a"/></g>
  </g>`),

  cinderella: svg(`${shadow()}<g class="bob">
    <ellipse cx="46" cy="188" rx="16" ry="8" fill="#e7a04a"/>
    <path d="M36 182 q10 -8 20 0 q-4 8 -20 6 z" fill="#c47a28"/>
    <g class="sway"><path d="M40 118 C18 150 22 190 80 196 C138 190 142 150 120 118 C108 132 52 132 40 118 Z" fill="#8eb4d4"/>
      <path d="M48 130 C40 160 70 184 80 186 C90 184 120 160 112 130" fill="none" stroke="#f7f1de" stroke-width="1.4"/>
      <path d="M80 120 v70" stroke="#f7f1de" stroke-width="1.2" opacity="0.7"/></g>
    <path d="M68 108 h24 l6 20 h-36 z" fill="#f7f1de"/>
    <circle cx="80" cy="78" r="16" fill="#f3d0b0"/>
    <path d="M62 74 C60 40 100 40 98 74 C90 60 70 60 62 74 Z" fill="#d7a35a"/>
    <path d="M70 52 h20 l-2 8 h-16 z" fill="#e6c27a"/>
    <circle cx="80" cy="48" r="3" fill="#f7f1de"/>
    ${eyes(80, 78, '#f3d0b0')}
    <path d="M74 90 q6 3 12 0" fill="none" stroke="#8a4a4a" stroke-width="1"/>
    <path d="M58 176 h10 l2 8 h-14 z" fill="#d7eef8" stroke="#9fd0e4"/>
    <path d="M96 176 h10 l2 8 h-14 z" fill="#d7eef8" stroke="#9fd0e4"/>
  </g>`),

  'hansel-gretel': svg(`${shadow()}<g class="bob">
    <path d="M112 96 h36 v70 h-36 z" fill="#f3d2a4"/>
    <path d="M112 96 h36 l-4 12 h-28 z" fill="#8c2f2a"/>
    <circle cx="122" cy="118" r="3" fill="#f7f1de"/>
    <circle cx="136" cy="128" r="3" fill="#7a1e32"/>
    <rect x="124" y="140" width="12" height="8" fill="#2f6b4f"/>
    <path d="M28 150 h16 v30 h-18 z" fill="#3d4f73"/>
    <path d="M52 150 h16 v30 h-18 z" fill="#3d4f73"/>
    <path d="M24 112 h40 l6 46 h-52 z" fill="#6e8cae"/>
    <circle cx="46" cy="92" r="14" fill="#f0c7a4"/>
    <path d="M32 88 h28 v8 h-28 z" fill="#8c5a32"/>
    ${eyes(46, 92, '#f0c7a4')}
    <g class="gesture"><ellipse cx="70" cy="124" rx="8" ry="5" fill="#e6c27a"/>
      <path d="M64 124 h12" stroke="#8a5a32" stroke-width="1"/></g>
    <path d="M96 158 h12 v22 h-14 z" fill="#7a1e32"/>
    <path d="M108 158 h12 v22 h-14 z" fill="#7a1e32"/>
    <path d="M90 118 h34 l4 44 h-42 z" fill="#f4e7c8"/>
    <path d="M96 124 h16 v12 h-16 z" fill="#8c2f2a"/>
    <circle cx="108" cy="96" r="13" fill="#f0c7a4"/>
    <path d="M96 90 C98 70 122 70 122 92" fill="#e6b04a"/>
    <path d="M100 78 h8" stroke="#e24b4b" stroke-width="2"/>
    ${eyes(108, 96, '#f0c7a4')}
  </g>`),

  rapunzel: svg(`${shadow()}<g class="bob">
    <path d="M96 46 h40 v150 h-40 z" fill="#cbb892" stroke="#5c4a38" stroke-width="1.5"/>
    <path d="M104 70 h24 v18 h-24 z" fill="#6e928f"/>
    <path d="M104 110 h24 v18 h-24 z" fill="#6e928f"/>
    <path d="M108 150 h16 v28 h-16 z" fill="#3a2a1c"/>
    <circle cx="62" cy="78" r="15" fill="#f3d0b0"/>
    <path d="M46 80 C40 40 84 36 86 78" fill="#e6b85c"/>
    ${eyes(62, 78, '#f3d0b0')}
    <path d="M52 112 h22 l4 40 h-30 z" fill="#7a1e32"/>
    <g class="sway"><path d="M78 70 C110 90 118 130 112 190" fill="none" stroke="#e2b04a" stroke-width="8" stroke-linecap="round"/>
      <path d="M84 78 C118 100 126 150 116 198" fill="none" stroke="#c4923a" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M40 150 h16 v28 h-18 z" fill="#5c3b2e"/>
  </g>`),

  rumpelstiltskin: svg(`${shadow()}<g class="bob">
    <g class="gesture"><circle cx="118" cy="150" r="22" fill="none" stroke="#8a6a3b" stroke-width="4"/>
      <circle cx="118" cy="150" r="4" fill="#8a6a3b"/>
      <path d="M118 128 v-16" stroke="#8a6a3b" stroke-width="3"/>
      <path d="M96 146 h-20" stroke="#e6c27a" stroke-width="2"/></g>
    <path d="M48 150 h14 v22 h-16 z" fill="#2a2118"/>
    <path d="M70 150 h14 v22 h-16 z" fill="#2a2118"/>
    <path d="M42 104 h48 l6 52 h-60 z" fill="#6b3f86"/>
    <path d="M52 112 h16 v20 h-16 z" fill="#e6c27a"/>
    <circle cx="66" cy="82" r="16" fill="#e7b896"/>
    <path d="M48 96 C40 110 78 116 86 96" fill="#8a5a32"/>
    <path d="M50 70 L44 36 L66 62 Z" fill="#3a2a1c"/>
    <path d="M82 70 L92 32 L70 62 Z" fill="#3a2a1c"/>
    ${eyes(66, 80, '#e7b896', '#3a2418')}
    <path d="M56 92 q10 8 20 0" fill="none" stroke="#6a3a22" stroke-width="1.3"/>
    <g class="sway"><path d="M40 60 h36 l-4 14 h-28 z" fill="#2a2118"/>
      <path d="M70 48 l10 -16 l4 16 z" fill="#e6c27a"/></g>
  </g>`),

  'little-mermaid': svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M48 130 C30 160 40 196 78 188 C110 198 130 160 112 132 C96 150 64 150 48 130 Z" fill="#2f7d78"/>
      <path d="M70 186 l10 16 l10 -16" fill="#7ed0c4"/>
      <path d="M54 150 c20 10 36 8 52 -4" fill="none" stroke="#b7ebe3" stroke-width="1.5"/></g>
    <path d="M62 100 h36 l4 36 h-44 z" fill="#f3d0b0"/>
    <circle cx="80" cy="74" r="16" fill="#f3d0b0"/>
    <g class="sway"><path d="M58 78 C40 40 70 28 78 70" fill="#c4553a"/>
      <path d="M100 78 C124 36 96 24 84 70" fill="#a84332"/>
      <path d="M70 100 C90 120 120 110 130 86" fill="none" stroke="#c4553a" stroke-width="5" stroke-linecap="round"/></g>
    ${eyes(80, 74, '#f3d0b0', '#1d4e89')}
    <path d="M74 86 q6 3 12 0" fill="none" stroke="#8a4a4a" stroke-width="1"/>
    <path d="M96 108 c8 2 12 8 8 12 c-6 -2 -12 -6 -8 -12 z" fill="#f4e1b0"/>
  </g>`),

  'ugly-duckling': svg(`${shadow()}<g class="bob">
    <ellipse cx="78" cy="150" rx="36" ry="22" fill="#b7b1a4"/>
    <ellipse cx="112" cy="146" rx="16" ry="10" fill="#c4beb2"/>
    <path d="M124 142 l18 4 l-16 8 z" fill="#e0a15a"/>
    <circle cx="96" cy="112" r="16" fill="#c4beb2"/>
    ${eyes(96, 110, '#c4beb2')}
    <g class="sway"><path d="M46 140 C20 120 24 100 48 112 C36 124 36 136 46 140 Z" fill="#a7a194"/>
      <ellipse cx="128" cy="118" rx="8" ry="14" fill="#f7f1de" opacity="0.85"/></g>
    <path d="M62 168 h10 l2 12 h-14 z" fill="#e0a15a"/>
    <path d="M90 170 h10 l2 12 h-14 z" fill="#e0a15a"/>
  </g>`),

  'baba-yaga': svg(`${shadow()}<g class="bob">
    <g class="gesture"><path d="M108 150 h34 v28 h-34 z" fill="#6b4a32"/>
      <path d="M112 178 l6 16 M138 178 l-4 16" stroke="#c4a574" stroke-width="3"/>
      <path d="M116 150 v-16 h16" fill="none" stroke="#2a2118" stroke-width="2"/>
      <circle cx="140" cy="128" r="5" fill="#8c2f2a"/></g>
    <path d="M36 168 l8 -28 h10 l8 28 z" fill="#3a2a1c"/>
    <path d="M40 118 h40 l16 52 h-70 z" fill="#2f4a38"/>
    <path d="M48 128 h16 v18 h-16 z" fill="#8c2f2a"/>
    <circle cx="60" cy="92" r="16" fill="#e3b48f"/>
    <path d="M42 90 C40 60 84 58 82 92" fill="#d7d0c4"/>
    <path d="M40 78 h44 l-4 12 h-36 z" fill="#8c2f2a"/>
    ${eyes(60, 92, '#e3b48f')}
    <path d="M50 104 q8 6 18 2" fill="none" stroke="#6a3a22" stroke-width="1.2"/>
    <g class="sway"><path d="M78 120 l28 -8 l4 10 l-24 6 z" fill="#6b4a32"/>
      <path d="M104 112 l16 -20" stroke="#2a2118" stroke-width="3"/>
      <ellipse cx="122" cy="88" rx="10" ry="6" fill="#c4a574"/></g>
  </g>`),

  koschei: svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M40 80 C18 120 24 180 70 190 L78 100 Z" fill="#1c2430"/>
      <path d="M120 80 C146 120 136 180 90 190 L82 100 Z" fill="#151b26"/></g>
    <path d="M62 120 h36 l6 50 h-48 z" fill="#2a3340"/>
    <circle cx="80" cy="78" r="16" fill="#d9d3c6"/>
    <path d="M66 70 h8 v10 h-8 z M88 70 h8 v10 h-8 z" fill="#1c2430"/>
    <path d="M70 96 q10 4 20 0" fill="none" stroke="#1c2430" stroke-width="1.2"/>
    <path d="M64 64 h32" stroke="#1c2430" stroke-width="2"/>
    <g class="gesture"><ellipse cx="118" cy="132" rx="10" ry="14" fill="#f7f1de" stroke="#8a6a3b"/>
      <path d="M118 120 v-18" stroke="#8a6a3b" stroke-width="2"/>
      <circle cx="118" cy="98" r="3" fill="#c4553a"/></g>
    ${eyes(80, 78, '#d9d3c6', '#6a1c1c')}
  </g>`),

  vasilisa: svg(`${shadow()}<g class="bob">
    <path d="M48 160 h16 v26 h-20 z" fill="#6b1d24"/>
    <path d="M90 160 h16 v26 h-20 z" fill="#6b1d24"/>
    <path d="M46 108 h68 l10 64 h-88 z" fill="#9d2a2a"/>
    <path d="M58 120 h44 v18 h-44 z" fill="#f4e7c8"/>
    <path d="M62 120 l6 18 l6 -18 l6 18 l6 -18 l6 18 l6 -18" fill="none" stroke="#e6c27a" stroke-width="1.4"/>
    <circle cx="80" cy="78" r="16" fill="#f0c7a4"/>
    <g class="sway"><path d="M60 80 C54 36 108 36 100 80 C92 58 68 58 60 80 Z" fill="#c4553a"/>
      <path d="M78 40 C70 20 96 16 92 40" fill="#e6c27a"/></g>
    ${eyes(80, 78, '#f0c7a4')}
    <g class="gesture"><circle cx="112" cy="128" r="8" fill="#f3d2a4" stroke="#8c2f2a"/>
      <circle cx="112" cy="126" r="2" fill="#8c2f2a"/>
      <path d="M108 132 q4 4 8 0" stroke="#8c2f2a" fill="none"/></g>
  </g>`),

  firebird: svg(`${shadow()}<g class="bob">
    <g class="sway"><path d="M30 120 C10 80 30 40 70 70 C40 50 36 100 60 130 Z" fill="#c4553a"/>
      <path d="M24 100 C8 70 28 46 52 68" fill="none" stroke="#e6c27a" stroke-width="3"/>
      <path d="M120 110 C150 70 140 40 110 74 C138 60 146 100 118 128 Z" fill="#e07a2f"/>
      <path d="M36 140 C20 150 24 180 60 170" fill="#f0c14a"/>
      <path d="M130 140 C150 160 140 186 108 170" fill="#f0c14a"/></g>
    <ellipse cx="86" cy="132" rx="28" ry="18" fill="#e25822"/>
    <path d="M108 124 l28 4 l-22 10 z" fill="#f2d48a"/>
    <circle cx="112" cy="100" r="12" fill="#e25822"/>
    <path d="M118 96 l12 -8 l-4 12 z" fill="#f2d48a"/>
    ${eyes(112, 100, '#e25822', '#2a2118')}
    <path d="M70 150 l6 16 M96 154 l4 16" stroke="#c4553a" stroke-width="3"/>
  </g>`),

  snegurochka: svg(`${shadow()}<g class="bob">
    <path d="M50 160 h16 v26 h-20 z" fill="#dfeaf2"/>
    <path d="M90 160 h16 v26 h-20 z" fill="#dfeaf2"/>
    <g class="sway"><path d="M42 104 h76 l12 78 h-100 z" fill="#f7fbff"/>
      <path d="M50 116 h60" stroke="#9ec4de" stroke-width="3"/>
      <path d="M58 132 h44" stroke="#b7d4e8" stroke-width="2"/>
      <path d="M36 96 h88 l-8 16 h-72 z" fill="#d5e7f3"/></g>
    <circle cx="80" cy="74" r="16" fill="#f6d7c4"/>
    <path d="M62 70 C60 42 102 42 98 72" fill="#f7f1de"/>
    <path d="M58 62 h44 l-6 10 h-32 z" fill="#7eb0d4"/>
    <circle cx="80" cy="52" r="4" fill="#d5e7f3" stroke="#7eb0d4"/>
    ${eyes(80, 74, '#f6d7c4', '#2c5f86')}
    <path d="M70 40 l4 8 l4 -8 l4 8 l4 -8" fill="none" stroke="#9ec4de" stroke-width="1.4"/>
  </g>`),

  masha: svg(`${shadow()}<g class="bob">
    <ellipse cx="118" cy="150" rx="28" ry="22" fill="#6b4632"/>
    <circle cx="138" cy="132" r="14" fill="#6b4632"/>
    <circle cx="132" cy="126" r="4" fill="#f3e6c4"/>
    ${eyes(136, 132, '#6b4632', '#2a2118')}
    <ellipse cx="150" cy="136" rx="6" ry="4" fill="#c4a574"/>
    <path d="M40 156 h14 v24 h-16 z" fill="#5c3b2e"/>
    <path d="M62 156 h14 v24 h-16 z" fill="#5c3b2e"/>
    <path d="M34 112 h44 l6 48 h-56 z" fill="#c4553a"/>
    <path d="M42 120 h20 v14 h-20 z" fill="#f4e7c8"/>
    <circle cx="56" cy="90" r="14" fill="#f0c7a4"/>
    <path d="M40 84 h32 v10 h-32 z" fill="#e6c27a"/>
    <path d="M36 80 h40 l-4 8 h-32 z" fill="#8c2f2a"/>
    ${eyes(56, 90, '#f0c7a4')}
    <g class="gesture"><ellipse cx="86" cy="132" rx="12" ry="8" fill="#e6c27a" stroke="#8a5a32"/>
      <path d="M78 132 h16" stroke="#8a5a32"/></g>
  </g>`),

  jack: illustrate({
    skin: '#f0c7a4',
    legs: `<path d="M58 156 h16 v28 h-20 z" fill="#5c6b3a"/><path d="M86 156 h16 v28 h-20 z" fill="#5c6b3a"/>`,
    body: `<path d="M52 104 h56 l8 58 h-72 z" fill="#6e8c4a"/><path d="M64 112 h20 v16 h-20 z" fill="#f4e7c8"/>`,
    hair: `<path d="M60 70 C58 46 104 44 100 72" fill="#8a5a32"/>`,
    hat: `<ellipse cx="80" cy="58" rx="20" ry="6" fill="#5c3b2e"/><path d="M68 58 h24 v-12 h-24 z" fill="#6b4632"/>`,
    prop: `<path d="M112 150 C120 80 130 40 126 16" fill="none" stroke="#3f7a3a" stroke-width="4"/><path d="M126 16 c8 6 14 4 16 0 c-6 2 -10 8 -16 8 z" fill="#3f7a3a"/><circle cx="108" cy="132" r="4" fill="#d7e38a"/>`,
    cape: `<path d="M48 108 C24 130 30 170 54 176" fill="none" stroke="#5c6b3a" stroke-width="6"/>`,
  }),

  goldilocks: illustrate({
    skin: '#f6d2b4',
    legs: `<path d="M60 160 h14 v24 h-16 z" fill="#d7b48a"/><path d="M88 160 h14 v24 h-16 z" fill="#d7b48a"/>`,
    body: `<path d="M50 108 h60 l8 60 h-76 z" fill="#f4e7c8"/><path d="M62 116 h28 v8 h-28 z" fill="#7a9e7e"/>`,
    hair: `<path d="M52 78 C40 20 122 20 108 78 C100 50 64 50 52 78 Z" fill="#f0c14a"/><path d="M48 90 C36 120 46 150 60 140" fill="#e2b04a"/><path d="M112 90 C128 120 118 150 102 140" fill="#e2b04a"/>`,
    prop: `<ellipse cx="122" cy="132" rx="10" ry="6" fill="#f7f1de" stroke="#8a6a3b"/><ellipse cx="122" cy="122" rx="8" ry="5" fill="#e7d3a4" stroke="#8a6a3b"/><ellipse cx="122" cy="114" rx="6" ry="4" fill="#c47a28" stroke="#8a6a3b"/>`,
  }),

  'finn-mccool': svg(`${shadow()}<g class="bob">
    <path d="M36 150 h28 v40 h-32 z" fill="#3d4a32"/>
    <path d="M96 150 h28 v40 h-32 z" fill="#3d4a32"/>
    <path d="M40 90 h80 l16 70 h-112 z" fill="#5c6b3a"/>
    <path d="M62 102 h36 v22 h-36 z" fill="#c4a574"/>
    <circle cx="80" cy="62" r="22" fill="#e7b896"/>
    <path d="M56 58 C52 24 112 24 104 60" fill="#8a3b24"/>
    <path d="M58 70 q-10 8 -6 16 M108 70 q10 8 6 16" fill="#e7b896"/>
    ${eyes(80, 64, '#e7b896')}
    <path d="M68 78 q12 8 24 0" fill="none" stroke="#6a3a22" stroke-width="1.6"/>
    <g class="gesture"><path d="M118 110 l28 -40" stroke="#8a6a3b" stroke-width="4"/>
      <path d="M142 64 l8 -10 l4 12 z" fill="#c4a574"/>
      <ellipse cx="126" cy="128" rx="14" ry="6" fill="#d07a4a"/></g>
    <path d="M24 176 h18 v8 h-18 z" fill="#8a8f86"/>
  </g>`),

  'children-of-lir': svg(`${shadow()}<g class="bob">
    <ellipse cx="80" cy="170" rx="50" ry="10" fill="#9ec4de" opacity="0.7"/>
    <g class="sway"><path d="M30 120 c16 -28 36 -20 28 6 c-8 8 -24 8 -28 -6 z" fill="#f7f1de"/>
      <path d="M70 96 c18 -30 40 -18 30 8 c-10 8 -26 6 -30 -8 z" fill="#f7f1de"/>
      <path d="M108 118 c16 -26 34 -16 26 6 c-8 8 -22 6 -26 -6 z" fill="#f7f1de"/>
      <path d="M52 146 c14 -22 30 -12 22 6 c-6 6 -18 4 -22 -6 z" fill="#f4f7fb"/></g>
    <path d="M46 124 l8 4 M86 102 l8 4 M122 122 l8 4 M68 148 l6 3" stroke="#e6c27a" stroke-width="1.4"/>
    <circle cx="58" cy="116" r="1.4" fill="#24160f"/>
    <circle cx="98" cy="94" r="1.4" fill="#24160f"/>
    <circle cx="132" cy="116" r="1.4" fill="#24160f"/>
    <circle cx="74" cy="144" r="1.2" fill="#24160f"/>
    <path d="M40 86 h80" stroke="#c4a574" stroke-width="2" fill="none"/>
    <circle cx="80" cy="86" r="6" fill="none" stroke="#c4a574" stroke-width="1.5"/>
  </g>`),

  pinocchio: svg(`${shadow()}<g class="bob">
    <path d="M58 156 h16 v28 h-20 z" fill="#c47a28"/>
    <path d="M88 156 h16 v28 h-20 z" fill="#c47a28"/>
    <path d="M50 104 h60 l6 58 h-72 z" fill="#e0a15a"/>
    <path d="M62 112 h16 v14 h-16 z" fill="#f4e7c8"/>
    <circle cx="74" cy="112" r="2" fill="#8c2f2a"/>
    <circle cx="80" cy="78" r="16" fill="#f0c48a"/>
    <path d="M64 66 h28 l-4 10 h-20 z" fill="#8c2f2a"/>
    <path d="M92 70 l6 -16" stroke="#f7f1de" stroke-width="2"/>
    <g class="gesture"><path d="M96 80 h28" stroke="#e0a15a" stroke-width="6" stroke-linecap="round"/>
      <circle cx="126" cy="80" r="3" fill="#c47a28"/></g>
    ${eyes(78, 78, '#f0c48a')}
    <path d="M70 92 q8 4 14 0" fill="none" stroke="#8a5a32" stroke-width="1.2"/>
    <path d="M58 120 l-16 8" stroke="#e0a15a" stroke-width="5" stroke-linecap="round"/>
  </g>`),

  'raton-perez': svg(`${shadow()}<g class="bob">
    <ellipse cx="80" cy="150" rx="28" ry="20" fill="#c8b6a6"/>
    <circle cx="80" cy="112" r="18" fill="#d9c8b8"/>
    <g class="sway"><ellipse cx="52" cy="96" rx="10" ry="16" fill="#d9c8b8"/>
      <ellipse cx="108" cy="96" rx="10" ry="16" fill="#d9c8b8"/>
      <ellipse cx="52" cy="96" rx="5" ry="9" fill="#f3c9c0"/>
      <ellipse cx="108" cy="96" rx="5" ry="9" fill="#f3c9c0"/></g>
    ${eyes(80, 110, '#d9c8b8', '#5c3b2e')}
    <ellipse cx="80" cy="122" rx="5" ry="3" fill="#c47a8a"/>
    <path d="M70 126 h4 M90 126 h4" stroke="#fff" stroke-width="2"/>
    <path d="M100 156 C130 150 136 180 110 184" fill="none" stroke="#c8b6a6" stroke-width="4"/>
    <g class="gesture"><rect x="112" y="132" width="18" height="14" rx="2" fill="#8c2f2a"/>
      <circle cx="121" cy="140" r="3" fill="#e6c27a"/>
      <path d="M116 124 l4 8 h6" stroke="#f7f1de" stroke-width="2" fill="none"/></g>
    <path d="M62 168 h8 v8 h-8 z M92 168 h8 v8 h-8 z" fill="#c47a8a"/>
  </g>`),

  askeladden: illustrate({
    skin: '#e7b896',
    legs: `<path d="M58 158 h16 v26 h-20 z" fill="#3a2a1c"/><path d="M88 158 h16 v26 h-20 z" fill="#3a2a1c"/>`,
    body: `<path d="M52 108 h56 l6 54 h-68 z" fill="#6b7c4a"/><path d="M64 116 h22 v10 h-22 z" fill="#c4b49a"/>`,
    hair: `<path d="M60 72 C58 48 104 50 98 74" fill="#c4a574"/><path d="M62 66 h36 v6 h-36 z" fill="#8a7a62" opacity="0.45"/>`,
    hat: `<path d="M54 64 h52 l-8 10 h-36 z" fill="#8c2f2a"/>`,
    prop: `<path d="M112 140 c8 -20 20 -28 18 -40" fill="none" stroke="#8a6a3b" stroke-width="3"/><circle cx="132" cy="96" r="7" fill="#f0c14a"/><path d="M126 90 h12 M132 84 v12" stroke="#8c2f2a" stroke-width="1.4"/>`,
    back: `<path d="M18 40 c20 10 16 30 0 24 c8 -8 8 -16 0 -24 z" fill="#7a1e32" opacity="0.35"/>`,
  }),

  'wawel-dragon': svg(`${shadow()}<g class="bob">
    <path d="M108 40 h36 v70 h-36 z" fill="#c4a574" stroke="#5c4a38"/>
    <path d="M114 52 h24 v16 h-24 z" fill="#6e928f"/>
    <path d="M116 92 h20 v10 h-20 z" fill="#8c2f2a"/>
    <g class="sway"><path d="M30 150 C20 120 40 100 70 110 C50 90 80 80 100 100 C80 80 110 70 130 96 C110 110 90 130 70 150 C50 170 30 170 30 150 Z" fill="#2f6b4f"/>
      <path d="M40 140 c30 -10 50 -8 70 6" fill="none" stroke="#1d4a38" stroke-width="3"/>
      <path d="M24 120 l-12 -8 l8 14 z" fill="#2f6b4f"/>
      <path d="M18 146 l-10 6 l12 4 z" fill="#2f6b4f"/></g>
    <circle cx="118" cy="120" r="14" fill="#2f6b4f"/>
    <path d="M128 116 l16 2 l-12 6 z" fill="#e6c27a"/>
    ${eyes(114, 116, '#2f6b4f', '#f2d48a')}
    <path d="M78 160 l8 18 M96 164 l6 16" stroke="#1d4a38" stroke-width="4"/>
  </g>`),

  marushka: illustrate({
    skin: '#f3d0b0',
    legs: `<path d="M62 164 h12 v22 h-14 z" fill="#6b1d24"/><path d="M88 164 h12 v22 h-14 z" fill="#6b1d24"/>`,
    body: `<path d="M48 106 h64 l6 64 h-76 z" fill="#f4e7c8"/><path d="M56 114 h48 v10 h-48 z" fill="#8c2f2a"/><path d="M60 132 h40 v8 h-40 z" fill="#2f4a38"/><path d="M64 148 h32" stroke="#e6c27a" stroke-width="2"/>`,
    hair: `<path d="M58 74 C56 42 106 42 102 76" fill="#6b3a28"/><path d="M70 48 h8 M80 44 h8 M90 48 h6" stroke="#e6c27a" stroke-width="2"/>`,
    hat: `<path d="M60 60 h40 l-4 12 h-32 z" fill="#f7f1de" stroke="#8c2f2a"/>`,
    prop: `<g><circle cx="124" cy="70" r="8" fill="#f7f1de" stroke="#8a6a3b"/><circle cx="124" cy="96" r="7" fill="#f2d48a" stroke="#8a6a3b"/><circle cx="124" cy="120" r="6" fill="#7a9e7e" stroke="#2f4a38"/></g>`,
  }),

  'aesop-fox': svg(`${shadow()}<g class="bob">
    <circle cx="80" cy="108" r="46" fill="#c47a28"/>
    <circle cx="80" cy="108" r="40" fill="#1a120c"/>
    <g class="sway"><path d="M40 130 C16 100 28 70 52 90 C34 78 30 110 46 128 Z" fill="#1a120c"/>
      <path d="M122 150 C150 140 156 110 136 108" fill="none" stroke="#1a120c" stroke-width="8" stroke-linecap="round"/></g>
    <path d="M52 120 l28 10 l-8 16 z" fill="#1a120c"/>
    <path d="M70 118 l16 -4 l2 8 z" fill="#c47a28"/>
    <circle cx="78" cy="100" r="3" fill="#f7f1de"/>
    <circle cx="96" cy="100" r="3" fill="#f7f1de"/>
    <path d="M46 70 h16 M98 62 h18" stroke="#2a2118" stroke-width="2"/>
    <circle cx="50" cy="66" r="3" fill="#6b8f3a"/>
    <circle cx="112" cy="58" r="3" fill="#6b8f3a"/>
    <path d="M118 48 q6 -8 12 -2" stroke="#6b8f3a" fill="none" stroke-width="1.5"/>
  </g>`),
};

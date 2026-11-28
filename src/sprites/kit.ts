/** Shared ink for hand-authored character drawings. Each tale still brings its own paths. */

export function svg(inner: string): string {
  return `<svg class="sprite" viewBox="0 0 160 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

export function shadow(): string {
  return `<ellipse cx="80" cy="202" rx="36" ry="6" fill="rgba(48,32,14,0.18)"/>`;
}

export function eyes(cx: number, cy: number, skin: string, iris = '#24160f'): string {
  return `<g class="eyes">
    <ellipse cx="${cx - 8}" cy="${cy}" rx="4.4" ry="5" fill="#f7f1e4"/>
    <ellipse cx="${cx + 8}" cy="${cy}" rx="4.4" ry="5" fill="#f7f1e4"/>
    <circle cx="${cx - 8}" cy="${cy + 0.8}" r="2.15" fill="${iris}"/>
    <circle cx="${cx + 8}" cy="${cy + 0.8}" r="2.15" fill="${iris}"/>
    <circle cx="${cx - 7}" cy="${cy - 0.7}" r="0.8" fill="#fff"/>
    <circle cx="${cx + 9}" cy="${cy - 0.7}" r="0.8" fill="#fff"/>
    <rect class="blink" x="${cx - 16}" y="${cy - 6}" width="32" height="12" rx="2" fill="${skin}"/>
  </g>`;
}

export function animalEyes(cx: number, cy: number, lid: string, iris = '#1a120c'): string {
  return eyes(cx, cy, lid, iris);
}

export interface Portrait {
  skin?: string;
  iris?: string;
  head?: string;
  headY?: number;
  headRx?: number;
  headRy?: number;
  back?: string;
  cape?: string;
  legs?: string;
  body: string;
  hair?: string;
  hat?: string;
  prop?: string;
  front?: string;
  mouth?: string;
  ears?: string;
}

export function illustrate(spec: Portrait): string {
  const y = spec.headY ?? 74;
  const skin = spec.skin ?? '#f0c7a4';
  const head =
    spec.head ??
    `<ellipse cx="80" cy="${y}" rx="${spec.headRx ?? 18}" ry="${spec.headRy ?? 20}" fill="${skin}"/>`;
  const face = spec.head
    ? ''
    : `${spec.ears ?? ''}${eyes(80, y + 1, skin, spec.iris ?? '#24160f')}${
        spec.mouth ?? `<path d="M72 ${y + 11} q8 5 16 0" fill="none" stroke="#6a3a28" stroke-width="1.2"/>`
      }`;
  return svg(`${shadow()}<g class="bob">
    ${spec.back ?? ''}
    ${spec.cape ? `<g class="sway">${spec.cape}</g>` : ''}
    ${spec.legs ?? ''}
    ${spec.body}
    ${head}
    ${face}
    ${spec.hair ?? ''}
    ${spec.hat ? `<g class="sway">${spec.hat}</g>` : ''}
    ${spec.prop ? `<g class="gesture">${spec.prop}</g>` : ''}
    ${spec.front ?? ''}
  </g>`);
}

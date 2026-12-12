import type { Project } from '../types';

// Small landscape illustrations. The viewBox doubles as the pixel grid.
const canvas = (sky: string, shapes: string) =>
  `<svg aria-hidden="true" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">
    <path fill="${sky}" d="M0 0h180v96H0z"/>${shapes}
  </svg>`;
const twinkle = (x: number, y: number) => `<path fill="#fffbd5" d="M${x} ${y}h2v3h3v2h-3v3h-2v-3h-3v-2h3z"/>`;

const cloud = (x: number, y: number) =>
  `<path fill="#fffdf3" transform="translate(${x} ${y})" d="M0 0v-3h5v-4h9v-5h5v-3h12v2h4v6h6v4h4v3z"/>`;

function puzzle() {
  const paints = [
    ['ffb8a2', 'ff6e62', 'ce4255'],
    ['fff492', 'ffc83d', 'ed892e'],
    ['b4f895', '52d49e', '149f85'],
    ['aeecff', '51b8fb', '4276d8'],
  ];
  function block(x: number, y: number, i: number, size = 1) {
    const [top, left, right] = paints[i];
    return `<g transform="translate(${x} ${y}) scale(${size})">
      <path fill="#225281" d="M0 -7 14 0V16L0 23 -14 16V0z"/>
      <path fill="#${left}" d="M-13 1 0 7V22L-13 15z"/>
      <path fill="#${right}" d="M13 1 0 7V22L13 15z"/>
      <path fill="#${top}" d="M0 -6 13 0 0 7 -13 0z"/>
      <path fill="#fff" opacity=".6" d="M-12 1 -1 7v2l-11-6z"/>
      <path fill="#fff" opacity=".24" d="M-11 5h2v7h-2z"/>
    </g>`;
  }
  return canvas(
    '#87d6fc',
    `
    <path fill="#abe5fe" d="M0 48h180v48H0z"/><path fill="#cbf1fe" d="M0 64h180v32H0z"/>
    ${cloud(-10, 48)}${cloud(143, 36)}${cloud(112, 75)}${cloud(21, 79)}
    <path fill="#efffff" d="M0 77h12v5h18v6h15v4h84v-6h14v-8h6v-5h15v-5h16v28H0z"/>
    ${block(64, 43, 2)}${block(90, 43, 1)}${block(116, 43, 0)}
    ${block(77, 50, 3)}${block(103, 50, 0)}${block(90, 57, 1)}
    ${block(77, 34, 0)}${block(103, 34, 3)}${block(90, 41, 2)}${block(90, 18, 1)}
    ${block(42, 50, 1, 0.48)}${block(139, 21, 0, 0.48)}${block(144, 61, 2, 0.38)}
    ${twinkle(56, 25)}${twinkle(126, 49)}${twinkle(34, 68)}${twinkle(113, 11)}`,
  );
}

function atlas() {
  const roof = (y: number, w: number) =>
    `<path transform="translate(132 ${y})" fill="#214451" d="M-3 -3H3L${w - 3} 1h3v-2h1v3h-2v1h-${2 * w - 2}v-1h-2v-3h1v2h3z"/>`;
  return canvas(
    '#ffe3ac',
    `
    <path fill="#fff1c9" d="M0 35h180v61H0z"/>
    <circle cx="99" cy="34" r="15" fill="#fa8055"/>
    <path fill="#fff0c8" d="M62 31h30v1H62zm41 7h38v2h-38zm-8 4h24v1H95z"/>
    <path fill="#a7c7b3" d="M0 38 17 32 30 41 49 24 55 25 67 42 73 36 87 51 96 44 106 42 111 45 139 25 158 37 173 21 180 29V76H0z"/>
    <path fill="#75aba2" d="M0 30 19 40 29 50 40 38 53 55 60 50 75 57 97 49 108 52 115 45 128 55 150 34 154 36 165 28 180 47V70H0z"/>
    <path fill="#57918a" d="M0 44 11 36 22 50 30 48 49 62 86 67 110 63 131 51 161 41 180 30V70H0z"/>
    <path fill="#c8dec0" d="M0 65h180v31H0z"/><path fill="#fff0bf" d="M42 65h58v2H69v2h39v2H80v4h16v2H58v5h20v3H57v7H41v-3H24v-5h18v-5h9v-5h19v-3H47v-2h9v-2H42z"/>
    <path fill="#336b6a" d="M0 43 10 50 20 51 35 62 47 64 60 68 32 69 21 73 0 73zM180 45 151 54 143 62 110 70 89 71 123 80 180 78z"/>
    <path fill="#294e55" d="M0 67 19 71 28 77 41 79 54 85 80 92 96 96H0zM180 50 149 59 137 59 121 64 110 72 82 78 94 82 119 83 126 90 86 96H180z"/>
    <path fill="#223e4d" d="M131 18h2v8h-2zm-2 8h6v8h-6zm-1 7h8v8h-8zm-1 8h10v10h-10zm-1 9h12v12h-12z"/>
    <path fill="#ffbd70" d="M130 31h1v3h-1zm3 0h1v3h-1zm-4 8h2v3h-2zm4 0h2v3h-2zm-4 8h2v4h-2zm4 0h2v4h-2zm-5 9h2v5h-2zm5 0h2v5h-2z"/>
    ${roof(27, 7)}${roof(35, 9)}${roof(43, 11)}${roof(52, 14)}
    <path fill="#193845" d="M162 68V32h3v36zm-8-23h17v2h-17zm-5 4h25v3h-25zm12-17h6v5h-6zm-5 5h16v4h-16zM5 78V52h3v23h13v5zm-5-24h16v3H0zm11 6h15v3H11zM68 75h11v1h-2v2h-7zM73 69h1v5h-1z"/>
    <path fill="none" stroke="#204458" d="m62 19 4 2 4-3m3-5 3 2 3-2m-1 11 2 2 4-3"/>`,
  );
}

function terminal() {
  return canvas(
    '#b8acfa',
    `
    <path fill="#998aea" d="M0 67h180v29H0z"/><path fill="#7866ca" d="M29 77h20v-3h85v3h16v4H29z"/>
    ${twinkle(29, 51)}${twinkle(149, 26)}${twinkle(157, 59)}${twinkle(63, 8)}
    <path fill="#332d5a" d="M47 17h86v3h3v54h-3v3H47v-3h-3V20h3z"/>
    <path fill="#474376" d="M47 30h86v43H47z"/><path fill="#f2e1ff" d="M47 20h86v9H47z"/>
    <path fill="#ff7560" d="M50 23h4v3h-4z"/><path fill="#fbad44" d="M56 23h4v3h-4z"/><path fill="#45c88d" d="M62 23h4v3h-4z"/>
    <path fill="#ede8ff" d="M55 38h3v2h3v2h3v3h-3v2h-3v2h-3v-4h3v-3h-3zm11 8h10v3H66z"/>
    <path fill="#7cf5c7" d="M55 55h26v3H55zm0 7h13v3H55z"/><path fill="#efadfe" d="M71 62h19v3H71zM84 55h9v3h-9z"/>
    <path fill="#282648" d="M107 41h25v3h8v18h-3v7h-5v5h-7v4h-10v-4h-7v-5h-5v-7h-3V44h7z"/>
    <path fill="#50d8ad" d="M109 44h21v3h7v13h-3v7h-5v4h-6v4h-6v-4h-6v-4h-5v-7h-3V47h6z"/>
    <path fill="#82f3cb" d="M109 44h11v30h-3v-3h-6v-4h-5v-7h-3V47h6z"/>
    <path fill="#253657" d="M109 56h5v3h3v2h2v-4h3v-3h3v-3h5v5h-3v3h-3v3h-3v3h-7v-3h-3v-2h-2z"/>
  `,
  );
}

const graph = canvas(
  '#235080',
  `
  <g stroke="#6fc2f7" stroke-width="1.4" fill="none"><path d="m47 64 20-40 51 10 10 37-81-7 43-13 28-17m-51-10 23 27 38 20"/></g>
  ${[
    [47, 64],
    [67, 24],
    [118, 34],
    [128, 71],
    [90, 51],
  ]
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${i === 4 ? 12 : 7}" fill="${i === 4 ? '#ffe692' : '#7ef2e0'}" stroke="#172d5b" stroke-width="2"/>`,
    )
    .join('')}`,
);
const media = canvas(
  '#ffa990',
  `
  <path fill="#5d3e68" d="M40 24h65v54H40z"/><path fill="#ffedc3" d="M43 27h59v48H43z"/>
  <path fill="#d07ab5" d="M49 33h47v31H49z"/><circle cx="61" cy="43" r="6" fill="#ffcf73"/>
  <path fill="#6f5f9f" d="M49 63 64 50 72 56 84 43 96 56V64H49z"/>
  <path fill="#44395a" d="M81 16h59v51H81z"/><path fill="#8469b4" d="M84 19h53v45H84z"/>
  <path fill="#fff0c8" d="m103 30 19 12-19 12z"/>
  <path stroke="#42345e" stroke-width="4" stroke-dasharray="4" d="M87 23h47M87 60h47"/>`,
);

const art: Record<string, string> = {
  flippop: puzzle(),
  shanheji: atlas(),
  'qa-skill-forge': terminal(),
  chainpulse: graph,
  'omni-media-workbench': media,
};

export function cover(project: Project) {
  const icon = 'icon' in project ? project.icon : undefined;
  return `<div class="cover c-${project.id}">${
    art[project.id] ?? `<img loading="lazy" alt="" width="120" height="120" src="${icon}"/>`
  }</div>`;
}

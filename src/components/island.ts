// The scene is drawn on a 168 × 112 grid. Keep all the scenery decorative.
const star = (x: number, y: number, color: string) =>
  `<path transform="translate(${x} ${y})" fill="${color}" d="M3 0h1v2h1v1h2v1H5v1H4v2H3V5H2V4H0V3h2V2h1z"/>`;

const bloom = (x: number, y: number, color: string) =>
  `<g transform="translate(${x} ${y})">
    <path fill="#35815b" d="M0 3h1v2h2V4h1v3H0z"/>
    <path fill="${color}" d="M0 -2h2v1h1v1h1v2H2v1H0V2h-2V0h1v-1h1z"/>
    <path fill="#f9a23e" d="M0 0h2v2H0z"/>
  </g>`;

export function island() {
  return `<svg class="island" viewBox="0 0 168 112" fill="#25324b" shape-rendering="crispEdges" aria-hidden="true">
    <!-- Clouds reflected in the underside of the floating garden -->
    <path fill="#7899df" opacity=".17" d="M45 107h70v1h13v2h-12v1H49v-1H32v-2h13z"/>
    <g class="island-body">
      <path d="M18 69h10v-5h14v-4h83v4h13v4h9v4h6v4h5v9h-4v5h-7v3h-11v3h-12v4h-18v3H59v-2H46v-3H35v-3H25v-4H15v-4h-5v-8h3v-6h5z"/>
      <path fill="#925758" d="M12 79h144v5h-4v4h-7v3h-11v3h-12v4h-18v3H61v-2H48v-3H37v-3H27v-4H17v-4h-5z"/>
      <path fill="#c67a57" d="M20 84h103v12H95v3H80v-2H65v-3h-4v3H50v-4h-8v-2H30v-4H20z"/>
      <path fill="#f0ad65" d="M36 86h8v4h-8zm16 3h7v5h-7zm15 1h7v3h-7zm9 4h6v3h-6zm15-4h9v4h-9zm13 4h4v3h-4z"/>
      <path fill="#633e54" d="M29 87h4v3h-4zm17 4h3v3h-3zm17 4h4v3h-4zm24 2h4v3h-4zm24-5h6v4h-6zm16-3h3v4h-3zm9-4h6v3h-6z"/>
      <path fill="#378660" d="M15 76h6v-5h9v-5h13v-4h80v4h13v4h10v4h5v4h5v5h-6v3h-8v-1h-5v5h-4v-4h-6v3h-10v2h-11v-2h-4v3h-8v-2H78v3h-5v-3h-9v2H53v-4h-7v-2H34v2h-4v-3H18v-2h-6v-3h3z"/>
      <path fill="#84c559" d="M15 76h6v-5h9v-5h13v-4h80v4h13v4h10v4h5v4h4v3h-7v2h-11v-1h-5v3h-16v2h-9v-3h-8v4H78v-2h-8v2H56v-3h-8v-2H33v-1h-9v-2H14z"/>
      <path fill="#c0e96c" d="M19 75h6v-3h10v-4h94v3h13v3h5v3h-6v2h-13v1h-12v2H98v2H66v-1H52v-2H40v-2H28v-1h-9z"/>
      <path fill="#689f4d" d="M32 71h9v-4h81v3h14v6h-6v2h-19v2H50v-2h-9v-4h-9z"/>
      <path fill="#427a51" d="M39 69h81v5H39zm17 7h54v3H56z"/>
      <path fill="#e5f590" d="M26 74h4v2h-4zm12 3h5v1h-5zm30 4h10v2H68zm39 0h6v2h-6zm32-7h3v2h-3z"/>
      <!-- Cream compact computer and recessed CRT -->
      <path d="M55 15h50v2h5v2h5v3h2v42h-2v4h-5v3H55v-2h-3v-2h-2V19h2v-2h3z"/>
      <path fill="#8992ac" d="M94 17h10v2h5v2h4v2h2v40h-2v3h-5v2H94z"/>
      <path fill="#c0bbbd" d="M104 19h4v2h5v2h2v15h-9v23h-3z"/>
      <path d="M107 43h1v11h-1zm3 0h1v11h-1zm3 0h1v11h-1z"/>
      <path fill="#e6d9be" d="M54 17h49v2h2v46h-3v2H54v-2h-2V19h2z"/>
      <path fill="#fff4d8" d="M55 17h46v2h2v43h-2v2H52V20h1v-2h2z"/>
      <path fill="#fffdf1" d="M55 17h46v2H55v2h-1v40h-2V19h3z"/>
      <path fill="#b6a993" d="M58 21h40v1h2v2h1v28h-2v2H57v-1h-2V24h1v-2h2z"/>
      <path fill="#fffef0" d="M56 52h44v2h-1v1H57v-1h-1z"/>
      <path d="M60 23h36v1h2v2h1v23h-1v2h-2v1H60v-1h-2v-2h-1V26h1v-2h2z"/>
      <path fill="#25465e" d="M61 26h34v1h2v21h-2v2H61v-2h-2V28h2z"/>
      <path fill="#37617a" d="M61 27h10v1h-2v1h-2v2h-2v2h-2v2h-2zm32 19h2v2h-7v-1h3v-1z"/>
      <g fill="#8effde">
        <path class="eyes" d="M68 33h3v7h-3zm17 0h3v7h-3z"/>
        <path d="M74 40h2v2h5v-2h2v3h-2v1h-5v-1h-2z"/>
      </g>
      <path fill="#ff9482" d="M64 41h4v2h-4zm25 0h4v2h-4z"/>
      <path d="M58 57h5v5h-5zm26 1h14v2H84z"/>
      <path fill="#ff8254" d="M59 58h3v3h-3z"/>
      <path fill="#83819a" d="M85 60h12v1H85z"/>
      <path fill="#998f91" d="M55 67h46v2H55z"/>
      <!-- Keyboard -->
      <path d="M54 68h50v3h2v3h2v5H49v-5h2v-3h3z"/>
      <path fill="#bab5b3" d="M55 69h48v3h2v3h1v2H51v-2h2v-3h2z"/>
      <path fill="#ffefd0" d="M55 69h47v3h2v3H53v-3h2z"/>
      <path fill="#897f84" d="${Array.from({ length: 11 }, (_, i) => 'M' + (57 + i * 4) + ' 70h3v1h-3z').join('')}M55 73h4v1h-4zm6 0h5v1h-5zm8 0h18v1H69zm21 0h4v1h-4zm6 0h5v1h-5z"/>
      <!-- A little potted plant -->
      <path d="M36 57v-6h-6v-2h-3v-4h-2v-4h8v2h3v-8h3v-2h5v5h-1v6h5v-2h5v7h-2v3h-3v2h-6v3z"/>
      <path fill="#409359" d="M37 55v-7h-4v-3h-4v-2h-2v3h2v2h3v2h5v5zm1-9V36h2v-1h3v4h-2v6h-1v7h2v-5h3v-2h6v4h-2v2h-4v1h-4v5h-3z"/>
      <path fill="#98d654" d="M27 42h5v2h3v2h2v2h-3v-2h-3v-2h-4zm11-5h2v-2h3v2h-3v6h-2zm6 10h2v-2h5v2h-4v2h-3z"/>
      <path d="M29 55h21v7h-2v6h-2v4H33v-4h-2v-6h-2z"/>
      <path fill="#c35f4c" d="M31 57h17v3h-2v7h-2v3H35v-3h-2v-7h-2z"/>
      <path fill="#ff9751" d="M31 57h14v3H31zm2 5h9v5h-1v3h-6v-3h-2z"/>
      <path fill="#ffd184" d="M32 57h3v3h-3zm2 5h2v4h-2z"/>
      <!-- Sunbathing tabby and curled tail -->
      <path d="M133 66h5v-2h4v-5h-2v-4h6v2h2v8h-2v3h-3v2h-10z"/>
      <path fill="#f69943" d="M135 67h5v-2h3v-7h2v1h1v5h-2v3h-3v1h-6z"/>
      <path d="M107 55v-9h3v1h2v2h2v2h5v-2h2v-2h3v9h4v1h4v2h3v3h2v4h2v6h-2v2h-32v-2h-2v-4h2v-3h-2v-8h2v-2z"/>
      <path fill="#ed8538" d="M124 58h4v1h3v2h2v2h2v4h2v4h-4v1h-13V61z"/>
      <path fill="#af5233" d="M127 59h3v5h-2v-2h-1zm5 3h2v5h-2z"/>
      <path fill="#ffb54f" d="M109 49h1v2h2v2h8v-2h2v6h2v2h1v6h-2v2h-3v2h-11v-2h-2v-2h-2v-7h2v-2h2z"/>
      <path fill="#fff0cd" d="M112 61h1v-2h2v2h2v2h5v3h-2v2h-12v-2h-2v-3h6zM107 69h7v3h-9v-2h2zm12 0h8v3h-10v-2h2z"/>
      <path fill="#b96034" d="M111 53h2v3h-2zm4 0h2v3h-2zm-10 4h3v2h-3zm16 0h2v2h-2z"/>
      <path d="M107 60h1v1h4v1h-4v-1h-1zm10 1h4v-1h1v1h-1v1h-4zm-4 2h3v1h-1v1h-1v-1h-1z"/>
      ${bloom(22, 66, '#fffce5')}${bloom(41, 74, '#ffe458')}${bloom(149, 70, '#fffce5')}${bloom(125, 75, '#ff8166')}${bloom(119, 78, '#fffce5')}
      <path fill="#32694b" d="M19 73v-5h2v3h2v-4h2v7zm117 6v-6h2v3h2v-5h2v7zm-85 4v-4h2v2h3v2z"/>
    </g>
    <g class="bubble">
      <path d="M123 6h25v2h2v2h2v18h-2v2h-2v2h-15v2h-3v2h-3v2h-4v-6h-3v-2h-2V10h2V8h3z"/>
      <path fill="#fffef3" d="M123 8h25v2h2v18h-2v2h-16v2h-3v2h-4v-4h-4v-2h-1V10h3z"/>
      <path fill="#ee5158" d="M129 13h5v2h2v-2h5v2h2v5h-2v2h-2v2h-2v2h-4v-2h-2v-2h-2v-2h-2v-5h2z"/>
      <path fill="#ffb8a5" d="M129 15h3v2h-3z"/>
    </g>
    ${star(24, 18, '#ffac35')}${star(153, 44, '#ffac35')}${star(6, 54, '#fff')}${star(90, 2, '#fff')}
    <path fill="#5497e0" d="M36 7h2v2h2v2h-2v2h-2v-2h-2V9h2zm117 88h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
  </svg>`;
}

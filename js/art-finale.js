(function () {
  const K = window.YYKit;

  function hand(side) {
    const flip = side === 'right' ? 'translate(1600 0) scale(-1 1)' : '';
    const nails =
      '<g fill="#4a3c49" stroke="#1a131d" stroke-width="3" opacity=".95">' +
      '<ellipse cx="58" cy="-270" rx="11" ry="25" transform="rotate(-5 58 -270)"/>' +
      '<ellipse cx="130" cy="-338" rx="12" ry="27" transform="rotate(2 130 -338)"/>' +
      '<ellipse cx="189" cy="-312" rx="11" ry="25" transform="rotate(9 189 -312)"/>' +
      '<ellipse cx="228" cy="-250" rx="9.5" ry="22" transform="rotate(17 228 -250)"/>' +
      '<ellipse cx="-18" cy="-142" rx="10" ry="23" transform="rotate(28 -18 -142)"/>' +
      '</g>';
    const creases =
      '<g fill="none" stroke="#6f6258" stroke-width="4" stroke-linecap="round" opacity=".7">' +
      '<path d="M74 -150 q14 6 26 2 M124 -196 q16 7 30 2 M186 -172 q14 6 26 1 M222 -128 q10 5 18 2 M24 -84 q8 -6 12 -14"/>' +
      '<path d="M68 -112 q12 5 22 2 M120 -138 q13 6 25 2 M184 -112 q11 5 20 1"/>' +
      '</g>';
    return (
      '<g transform="' + flip + '">' +
      '<g transform="translate(250 840) rotate(-8)">' +
      '<g transform="translate(-10 16)" filter="url(#fin-blur6)" opacity=".65">' +
      '<g fill="none" stroke="#000" stroke-linecap="round">' +
      '<path d="M92 -20 C60 -110 48 -200 58 -282" stroke-width="46"/>' +
      '<path d="M134 -30 C120 -150 118 -260 130 -350" stroke-width="48"/>' +
      '<path d="M178 -24 C186 -140 196 -240 188 -322" stroke-width="46"/>' +
      '<path d="M218 0 C240 -98 244 -190 228 -260" stroke-width="42"/>' +
      '<path d="M60 30 C10 -20 -18 -80 -18 -150" stroke-width="44"/>' +
      '</g></g>' +
      '<path d="M40 160 C30 80 36 20 62 -10 C100 -40 180 -36 232 -4 C274 24 292 84 280 164 Z" fill="url(#fin-handGrad)" stroke="#0d0a11" stroke-width="10"/>' +
      '<path d="M76 130 C70 74 80 28 104 8 M148 140 C144 70 148 26 158 2" fill="none" stroke="rgba(40,30,40,.4)" stroke-width="6" stroke-linecap="round"/>' +
      '<g fill="none" stroke-linecap="round">' +
      '<path d="M92 -20 C60 -110 48 -200 58 -282" stroke="#17121c" stroke-width="40"/>' +
      '<path d="M92 -20 C60 -110 48 -200 58 -282" stroke="#b7ab98" stroke-width="29"/>' +
      '<path d="M86 -28 C56 -112 44 -198 54 -274" stroke="#e3d9c6" stroke-width="7" opacity=".8"/>' +
      '<path d="M134 -30 C120 -150 118 -260 130 -350" stroke="#17121c" stroke-width="42"/>' +
      '<path d="M134 -30 C120 -150 118 -260 130 -350" stroke="#c5b9a5" stroke-width="31"/>' +
      '<path d="M126 -38 C112 -152 110 -260 122 -342" stroke="#ece2cf" stroke-width="7.5" opacity=".82"/>' +
      '<path d="M178 -24 C186 -140 196 -240 188 -322" stroke="#17121c" stroke-width="40"/>' +
      '<path d="M178 -24 C186 -140 196 -240 188 -322" stroke="#b9ad99" stroke-width="29"/>' +
      '<path d="M171 -32 C179 -142 189 -240 181 -314" stroke="#e3d9c6" stroke-width="7" opacity=".8"/>' +
      '<path d="M218 0 C240 -98 244 -190 228 -260" stroke="#17121c" stroke-width="36"/>' +
      '<path d="M218 0 C240 -98 244 -190 228 -260" stroke="#aa9e8b" stroke-width="26"/>' +
      '<path d="M211 -8 C233 -100 237 -188 221 -252" stroke="#dcd2bf" stroke-width="6" opacity=".76"/>' +
      '<path d="M60 30 C10 -20 -18 -80 -18 -150" stroke="#17121c" stroke-width="38"/>' +
      '<path d="M60 30 C10 -20 -18 -80 -18 -150" stroke="#c0b4a0" stroke-width="28"/>' +
      '<path d="M52 22 C4 -26 -24 -82 -24 -146" stroke="#e8deca" stroke-width="6.5" opacity=".8"/>' +
      '</g>' +
      nails + creases +
      '</g></g>'
    );
  }

  window.YYFinaleArt = `
<svg class="finale-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="fin-bg" cx=".5" cy=".44" r=".72">
      <stop offset="0" stop-color="#2a2237"/>
      <stop offset=".42" stop-color="#14101c"/>
      <stop offset="1" stop-color="#060509"/>
    </radialGradient>
    <radialGradient id="fin-halo" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#98a5b8" stop-opacity=".5"/>
      <stop offset=".55" stop-color="#566178" stop-opacity=".18"/>
      <stop offset="1" stop-color="#1a1626" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fin-faceGrad" cx=".34" cy=".26" r=".9">
      <stop offset="0" stop-color="#ede3d0"/>
      <stop offset=".38" stop-color="#cfc4b0"/>
      <stop offset=".74" stop-color="#8e8479"/>
      <stop offset="1" stop-color="#3f383c"/>
    </radialGradient>
    <linearGradient id="fin-handGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#857a70"/>
      <stop offset=".5" stop-color="#5e5552"/>
      <stop offset="1" stop-color="#2b242c"/>
    </linearGradient>
    <linearGradient id="fin-doorway" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8b93a8" stop-opacity=".5"/>
      <stop offset=".55" stop-color="#3f4257" stop-opacity=".25"/>
      <stop offset="1" stop-color="#12101a" stop-opacity="0"/>
    </linearGradient>
    <filter id="fin-blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="fin-blur2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="fin-blur12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="fin-glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="7" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="fin-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="5" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.8  0 0 0 0 0.76  0 0 0 0 0.68  0 0 0 0.5 0"/>
    </filter>
    <radialGradient id="fin-vignette" cx=".5" cy=".46" r=".72">
      <stop offset=".42" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".86"/>
    </radialGradient>
  </defs>

  <rect width="1600" height="1000" fill="url(#fin-bg)"/>
  <g class="fin-doorway">
    <path d="M574 1000 V270 Q800 52 1026 270 V1000 Z" fill="url(#fin-doorway)" filter="url(#fin-blur12)"/>
    <path d="M574 1000 V270 Q800 52 1026 270 V1000" fill="none" stroke="rgba(180,188,208,.28)" stroke-width="8" filter="url(#fin-blur2)"/>
    <path d="M604 1000 V284 Q800 102 996 284 V1000" fill="none" stroke="rgba(12,10,18,.75)" stroke-width="16"/>
  </g>
  <circle cx="800" cy="440" r="520" fill="url(#fin-halo)"/>
  <g fill="#c9d1e2" opacity=".35">
    <circle cx="420" cy="240" r="2.4"/><circle cx="1190" cy="312" r="2"/><circle cx="1260" cy="520" r="3"/>
    <circle cx="342" cy="560" r="2"/><circle cx="480" cy="690" r="1.8"/><circle cx="1130" cy="180" r="2.2"/>
  </g>

  <g class="fin-hair" fill="none" stroke="#08060d" stroke-linecap="round">
    <path d="M690 250 C560 180 470 250 430 380 C406 460 420 560 370 660" stroke-width="46"/>
    <path d="M910 250 C1040 180 1130 250 1170 380 C1194 460 1180 560 1230 660" stroke-width="46"/>
    <path d="M640 320 C520 320 470 420 470 540 C470 630 410 720 420 850" stroke-width="34"/>
    <path d="M960 320 C1080 320 1130 420 1130 540 C1130 630 1190 720 1180 850" stroke-width="34"/>
    <path d="M620 300 C500 240 400 300 350 420" stroke-width="22"/>
    <path d="M980 300 C1100 240 1200 300 1250 420" stroke-width="22"/>
  </g>

  <g class="fin-creature" filter="url(#fin-blur2)">
    <g transform="translate(800 420) scale(5.4)">
      ${K.creepFace('fin')}
    </g>
  </g>

  <g class="fin-hands">
    ${hand('left')}
    ${hand('right')}
  </g>

  <rect width="1600" height="1000" fill="url(#fin-vignette)"/>
  <rect width="1600" height="1000" filter="url(#fin-grain)" opacity=".22" style="mix-blend-mode:screen"/>
</svg>`;
})();

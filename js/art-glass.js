(function () {
  function lemonSlice(r, id) {
    const rind = r;
    const pith = r - 4;
    const fleshOuter = r - 10;
    const fleshInner = r * 0.12;
    const cx = 0;
    const cy = 0;
    let segs = '';
    const count = 8;
    for (let i = 0; i < count; i++) {
      const a0 = (i * 360) / count + 4;
      const a1 = ((i + 1) * 360) / count - 4;
      const rad = (deg) => (deg * Math.PI) / 180;
      const x0 = Math.cos(rad(a0)) * fleshOuter;
      const y0 = Math.sin(rad(a0)) * fleshOuter;
      const x1 = Math.cos(rad(a1)) * fleshOuter;
      const y1 = Math.sin(rad(a1)) * fleshOuter;
      const ix0 = Math.cos(rad(a0)) * fleshInner;
      const iy0 = Math.sin(rad(a0)) * fleshInner;
      const ix1 = Math.cos(rad(a1)) * fleshInner;
      const iy1 = Math.sin(rad(a1)) * fleshInner;
      segs += '<path d="M' + ix0.toFixed(1) + ' ' + iy0.toFixed(1) + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
        ' A' + fleshOuter + ' ' + fleshOuter + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' L' + ix1.toFixed(1) + ' ' + iy1.toFixed(1) + ' A' + fleshInner + ' ' + fleshInner + ' 0 0 0 ' +
        ix0.toFixed(1) + ' ' + iy0.toFixed(1) + ' Z" fill="#ffe27e" opacity=".92"/>';
    }
    return (
      '<g class="lemon-slice" data-lemon="' + id + '">' +
      '<circle r="' + rind + '" fill="#f2c13c" stroke="#d99c1c" stroke-width="2.5"/>' +
      '<circle r="' + pith + '" fill="#fff6da"/>' +
      segs +
      '<circle r="' + Math.max(3, r * 0.11) + '" fill="#fff6da"/>' +
      '<ellipse cx="' + (r * 0.26) + '" cy="' + (-r * 0.28) + '" rx="' + (r * 0.08) + '" ry="' + (r * 0.14) +
      '" fill="#fff8e6" transform="rotate(38 ' + (r * 0.26) + ' ' + (-r * 0.28) + ')"/>' +
      '</g>'
    );
  }

  function droplets(count) {
    const pts = [
      [226, 218, 4.2], [240, 300, 3.2], [252, 392, 4.6], [268, 462, 2.8],
      [286, 250, 2.6], [306, 540, 3.6], [332, 330, 3], [352, 470, 2.5],
      [372, 236, 3.4], [386, 354, 4.2], [398, 440, 2.8], [410, 290, 3.2],
      [262, 208, 2.2], [376, 564, 2.6], [290, 352, 2.2], [398, 520, 3]
    ];
    let out = '';
    pts.slice(0, count).forEach(function (p, i) {
      out += '<g class="cond-drop" style="--d:' + (i * 0.7).toFixed(1) + 's" transform="translate(' + p[0] + ' ' + p[1] + ')">' +
        '<path d="M0 ' + (-p[2] * 1.9) + ' C' + (p[2] * 0.95) + ' ' + (-p[2] * 0.5) + ' ' + p[2] + ' ' + (p[2] * 0.3) + ' ' + p[2] + ' ' + p[2] +
        ' A' + p[2] + ' ' + p[2] + ' 0 1 1 ' + (-p[2]) + ' ' + p[2] +
        ' C' + (-p[2]) + ' ' + (p[2] * 0.3) + ' ' + (-p[2] * 0.95) + ' ' + (-p[2] * 0.5) + ' 0 ' + (-p[2] * 1.9) + ' Z" fill="rgba(255,255,255,.22)" stroke="rgba(255,255,255,.62)" stroke-width="1.2"/>' +
        '<circle cx="' + (-p[2] * 0.32) + '" cy="' + (p[2] * 0.15) + '" r="' + (p[2] * 0.28) + '" fill="rgba(255,255,255,.85)"/>' +
        '</g>';
    });
    return out;
  }

  window.YYGlassArt = `
<svg class="glass-svg" viewBox="0 0 640 760" role="img" aria-label="桌上的一杯水">
  <defs>
    <clipPath id="gInnerClip">
      <path d="M206 152 C212 292 233 500 244 584 C248 606 266 616 288 616 L352 616 C374 616 392 606 396 584 C407 500 428 292 434 152 A114 21 0 0 1 206 152 Z"/>
    </clipPath>
    <linearGradient id="gWaterGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style="stop-color:var(--water-top,#d7efec)"/>
      <stop offset=".45" style="stop-color:var(--water-mid,#a9d3d6)"/>
      <stop offset="1" style="stop-color:var(--water-deep,#7bb3bf)"/>
    </linearGradient>
    <linearGradient id="gWaterGlow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset=".45" stop-color="#ffffff" stop-opacity=".05"/>
      <stop offset="1" stop-color="#1f5b6a" stop-opacity=".18"/>
    </linearGradient>
    <linearGradient id="gSurfaceGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" style="stop-color:var(--water-top,#d7efec)" stop-opacity=".75"/>
      <stop offset=".5" stop-color="#ffffff" stop-opacity=".72"/>
      <stop offset="1" style="stop-color:var(--water-top,#d7efec)" stop-opacity=".55"/>
    </linearGradient>
    <linearGradient id="gBodyGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".24"/>
      <stop offset=".45" stop-color="#ffffff" stop-opacity=".04"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity=".13"/>
    </linearGradient>
    <linearGradient id="gHighlightGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
      <stop offset=".55" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity=".05"/>
    </linearGradient>
    <linearGradient id="gStrawGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".9"/>
      <stop offset=".45" stop-color="#cfecef" stop-opacity=".5"/>
      <stop offset="1" stop-color="#7fb0b8" stop-opacity=".55"/>
    </linearGradient>
    <linearGradient id="gBaseGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity=".08"/>
    </linearGradient>
    <radialGradient id="gCoasterGrad" cx=".42" cy=".32" r=".8">
      <stop offset="0" stop-color="#fffaf0"/>
      <stop offset=".65" stop-color="#f3e7d2"/>
      <stop offset="1" stop-color="#e6d3b4"/>
    </radialGradient>
    <filter id="gBlur6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="gBlur14" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="gBlur3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="gSteamBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>

  <ellipse cx="342" cy="666" rx="218" ry="40" fill="#7b4b22" opacity=".3" filter="url(#gBlur14)"/>
  <ellipse cx="448" cy="654" rx="92" ry="22" fill="#fff0b8" opacity=".5" filter="url(#gBlur6)"/>

  <g class="coaster">
    <ellipse cx="320" cy="648" rx="204" ry="37" fill="#b98a58" opacity=".38"/>
    <ellipse cx="320" cy="640" rx="198" ry="35" fill="url(#gCoasterGrad)" stroke="#d7bd97" stroke-width="1.5"/>
    <ellipse cx="320" cy="640" rx="166" ry="27" fill="none" style="stroke:var(--drink-ring,#c96f3a)" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".75"/>
    <ellipse cx="320" cy="631" rx="160" ry="24" fill="#ffffff" opacity=".24"/>
  </g>

  <g class="steam" aria-hidden="true">
    <path d="M282 124 C258 96 300 72 282 34" fill="none" stroke="rgba(255,255,255,.72)" stroke-width="9" stroke-linecap="round" filter="url(#gSteamBlur)"/>
    <path d="M326 110 C304 82 344 58 328 20" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="8" stroke-linecap="round" filter="url(#gSteamBlur)" style="animation-delay:-1.8s"/>
    <path d="M362 126 C342 100 382 76 364 44" fill="none" stroke="rgba(255,255,255,.58)" stroke-width="7" stroke-linecap="round" filter="url(#gSteamBlur)" style="animation-delay:-3.3s"/>
  </g>

  <g id="glassTilt" class="glass-tilt">
    <path d="M196 148 C202 290 224 508 236 594 C240 624 262 636 290 636 L350 636 C378 636 400 624 404 594 C416 508 438 290 444 148 A124 25 0 0 1 196 148 Z" fill="url(#gBodyGrad)"/>

    <g clip-path="url(#gInnerClip)">
      <rect id="waterRect" x="188" y="222" width="264" height="400" fill="url(#gWaterGrad)"/>
      <rect id="waterRectGlow" x="188" y="222" width="264" height="400" fill="url(#gWaterGlow)"/>
      <g id="lemonLayer"></g>
      <g id="iceLayer">
        <g class="ice-cube" data-i="0">
          <rect x="-25" y="-25" width="50" height="50" rx="10" fill="rgba(255,255,255,.32)" stroke="rgba(255,255,255,.92)" stroke-width="2.6"/>
          <path d="M-15 -15 L10 -15 L-6 8 L-15 8 Z" fill="rgba(255,255,255,.42)"/>
          <path d="M4 15 L15 1 L15 11 L10 15 Z" fill="rgba(255,255,255,.28)"/>
          <path d="M-15 -15 L10 -15 L4 -9 L-10 -9 Z" fill="rgba(255,255,255,.5)"/>
        </g>
        <g class="ice-cube" data-i="1">
          <rect x="-21" y="-21" width="42" height="42" rx="9" fill="rgba(255,255,255,.28)" stroke="rgba(255,255,255,.88)" stroke-width="2.4"/>
          <path d="M-12 -12 L8 -12 L-5 6 L-12 6 Z" fill="rgba(255,255,255,.4)"/>
          <path d="M4 12 L12 1 L12 9 L8 12 Z" fill="rgba(255,255,255,.24)"/>
        </g>
        <g class="ice-cube" data-i="2">
          <rect x="-19" y="-19" width="38" height="38" rx="8" fill="rgba(255,255,255,.26)" stroke="rgba(255,255,255,.85)" stroke-width="2.2"/>
          <path d="M-11 -11 L7 -11 L-4 5 L-11 5 Z" fill="rgba(255,255,255,.38)"/>
        </g>
      </g>
      <g id="bubblesLayer"></g>
      <ellipse id="waterSurface" cx="320" cy="222" rx="104" ry="11" fill="url(#gSurfaceGrad)" opacity=".92"/>
      <path id="waterWave" d="" fill="none" stroke="rgba(255,255,255,.88)" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse id="waterSurfaceBack" cx="320" cy="222" rx="104" ry="11" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4"/>
    </g>
    <g id="residualDrops" opacity="0">
      <ellipse cx="284" cy="608" rx="10" ry="5" fill="rgba(255,255,255,.7)"/>
      <ellipse cx="338" cy="611" rx="14" ry="6" fill="rgba(255,255,255,.55)"/>
      <ellipse cx="372" cy="606" rx="7" ry="4" fill="rgba(255,255,255,.6)"/>
    </g>

    <path d="M206 152 C212 292 233 500 244 584 C248 606 266 616 288 616 L352 616 C374 616 392 606 396 584 C407 500 428 292 434 152" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="2.4"/>
    <path d="M210 160 C216 298 238 500 250 584" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>

    <path d="M214 168 C217 300 236 498 250 584 L263 581 C249 498 230 300 226 167 Z" fill="url(#gHighlightGrad)" opacity=".72"/>
    <path d="M419 176 C415 310 399 470 388 548" fill="none" stroke="rgba(255,255,255,.48)" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M407 190 C403 310 389 454 380 516" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-linecap="round"/>

    <ellipse cx="320" cy="148" rx="124" ry="25" fill="rgba(255,255,255,.12)"/>
    <path d="M196 148 A124 25 0 0 1 444 148" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>
    <path d="M196 148 A124 25 0 0 0 444 148" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="320" cy="151" rx="113" ry="20.5" fill="none" stroke="rgba(255,255,255,.58)" stroke-width="2.6"/>
    <path d="M208 151 A112 20 0 0 0 432 151" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.4"/>

    <path d="M237 590 C241 620 263 632 290 632 L350 632 C377 632 399 620 403 590 C392 607 374 614 352 614 L288 614 C266 614 248 607 237 590 Z" fill="url(#gBaseGrad)"/>
    <path d="M252 626 Q320 648 388 626" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M268 636 Q320 651 372 636" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>
    <path d="M244 604 Q320 634 396 604" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/>

    <g class="straw" id="strawGroup">
      <path d="M337 558 L386 66" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="15" stroke-linecap="round"/>
      <path d="M337 558 L386 66" fill="none" stroke="url(#gStrawGrad)" stroke-width="11" stroke-linecap="round"/>
      <path d="M334 552 L383 68" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M346 550 L393 74" fill="none" stroke="rgba(60,110,116,.35)" stroke-width="1.6" stroke-linecap="round"/>
      <g id="strawSlugs"></g>
      <ellipse cx="387" cy="66" rx="7.5" ry="4.2" fill="rgba(255,255,255,.5)" stroke="rgba(255,255,255,.85)" stroke-width="1.6" transform="rotate(8 387 66)"/>
    </g>
  </g>

  <g class="condensation" id="condensation">${droplets(16)}</g>
  <g id="fxLayer"></g>
</svg>`;
})();

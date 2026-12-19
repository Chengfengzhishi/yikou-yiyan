(function () {
  function citrusSlice(r, pal) {
    pal = pal || { rind: '#f2a53c', edge: '#d67e22', pith: '#fff3d9', flesh: '#fbc05a', seg: '#e58f2d' };
    const fleshOuter = r - 4;
    const inner = r * 0.14;
    let segs = '';
    const rad = (d) => (d * Math.PI) / 180;
    for (let i = 0; i < 8; i++) {
      const a0 = i * 45 + 5;
      const a1 = (i + 1) * 45 - 5;
      const p = (a, rr) => [Math.cos(rad(a)) * rr, Math.sin(rad(a)) * rr];
      const A = p(a0, fleshOuter), B = p(a1, fleshOuter), C = p(a1, inner), D = p(a0, inner);
      segs += '<path d="M' + D[0].toFixed(1) + ' ' + D[1].toFixed(1) + ' L' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) +
        ' A' + fleshOuter + ' ' + fleshOuter + ' 0 0 1 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) +
        ' L' + C[0].toFixed(1) + ' ' + C[1].toFixed(1) + ' Z" fill="' + pal.flesh + '" stroke="' + pal.seg + '" stroke-width="1.2" stroke-opacity=".55"/>';
    }
    return '<g><circle r="' + r + '" fill="' + pal.rind + '" stroke="' + pal.edge + '" stroke-width="2"/>' +
      '<circle r="' + (r - 2.5) + '" fill="' + pal.pith + '"/>' + segs +
      '<circle r="' + Math.max(2.5, r * 0.1) + '" fill="' + pal.pith + '"/>' +
      '<path d="M' + (-r * 0.55) + ' ' + (-r * 0.62) + ' Q' + (-r * 0.1) + ' ' + (-r * 0.9) + ' ' + (r * 0.42) + ' ' + (-r * 0.72) +
      '" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/></g>';
  }

  function shelfBooks(x0, baseY, arr) {
    let x = x0;
    let out = '';
    arr.forEach(function (b) {
      const w = b[0], h = b[1], c = b[2], lean = b[3] || 0;
      out += '<g transform="translate(' + x + ' ' + baseY + ') rotate(' + lean + ' 0 0)">' +
        '<rect x="0" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="2.5" fill="' + c + '"/>' +
        '<rect x="0" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="2.5" fill="none" stroke="rgba(60,30,10,.28)" stroke-width="1.2"/>' +
        '<rect x="1.5" y="' + (-h + 4) + '" width="' + (w - 3) + '" height="4" fill="rgba(255,255,255,.28)"/>' +
        '<rect x="2.5" y="' + (-h + 14) + '" width="' + (w - 5) + '" height="2" fill="rgba(255,248,230,.6)"/>' +
        '<rect x="3" y="' + (-h * 0.5) + '" width="' + (w - 6) + '" height="6" rx="1" fill="rgba(255,248,230,.55)"/>' +
        '<rect x="3" y="' + (-h * 0.5 + 10) + '" width="' + (w - 9) + '" height="2" rx="1" fill="rgba(255,248,230,.4)"/>' +
        '</g>';
      x += w + (b[4] == null ? 3 : b[4]);
    });
    return out;
  }

  function dustMotes(n) {
    let out = '';
    let seed = 20260919;
    function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
    for (let i = 0; i < n; i++) {
      const x = 190 + rnd() * 950;
      const y = 110 + rnd() * 720;
      const r = 1.4 + rnd() * 3.2;
      const dur = 9 + rnd() * 12;
      const delay = -rnd() * dur;
      const dx = (rnd() * 46 - 16).toFixed(0);
      const dy = (-30 - rnd() * 46).toFixed(0);
      const o = (0.25 + rnd() * 0.5).toFixed(2);
      out += '<circle class="dust" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + r.toFixed(1) +
        '" fill="#fff6d8" opacity="' + o + '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--dur:' + dur.toFixed(1) + 's;--delay:' + delay.toFixed(1) + 's"/>';
    }
    return out;
  }

  function rugDiamonds() {
    let out = '';
    const rows = [872, 906, 940];
    rows.forEach(function (y, ri) {
      const count = ri === 0 ? 9 : ri === 1 ? 11 : 12;
      for (let i = 0; i < count; i++) {
        const x = 400 + (i + (ri === 2 ? 0.5 : 0)) * (800 / count) + (ri === 1 ? 18 : 0);
        if (x < 390 || x > 1250) continue;
        const w = 12 - ri, h = 7 - ri * 0.6;
        const col = (i + ri) % 3 === 0 ? '#e27652' : (i + ri) % 3 === 1 ? '#2f7d78' : '#e6b450';
        out += '<path d="M' + x + ' ' + (y - h) + ' L' + (x + w) + ' ' + y + ' L' + x + ' ' + (y + h) + ' L' + (x - w) + ' ' + y + ' Z" fill="' + col + '" opacity=".72"/>';
      }
    });
    return out;
  }

  function wallFrameArt() {
    return (
      '<g class="art-frame-oval" transform="translate(1084 326)">' +
      '<ellipse cx="6" cy="8" rx="82" ry="102" fill="rgba(120,74,34,.25)"/>' +
      '<ellipse rx="81" ry="101" fill="#b57e44" stroke="#8f5d31" stroke-width="3"/>' +
      '<ellipse rx="71" ry="91" fill="#d7a76b"/>' +
      '<ellipse rx="63" ry="83" fill="#f9e9ca"/>' +
      '<clipPath id="art-ovalClip"><ellipse rx="63" ry="83"/></clipPath>' +
      '<g clip-path="url(#art-ovalClip)">' +
      '<rect x="-70" y="-90" width="140" height="180" fill="#fbe8bd"/>' +
      '<circle cx="20" cy="-30" r="28" fill="#f6c15a" opacity=".9"/>' +
      '<path d="M-70 30 C-30 4 6 22 32 36 C50 24 64 20 75 26 L75 95 L-70 95 Z" fill="#a9b376"/>' +
      '<path d="M-70 54 C-26 38 20 50 74 40 L74 95 L-70 95 Z" fill="#7b8f58"/>' +
      '<path d="M-16 48 L2 32 L20 48 L20 68 L-16 68 Z" fill="#f4e0bc"/>' +
      '<path d="M-22 50 L2 28 L26 50 Z" fill="#d56c4d"/>' +
      '<rect x="-4" y="54" width="8" height="14" fill="#8d5a38"/>' +
      '<path d="M-45 12 q5 -5 10 0 M-34 18 q4 -4 8 0" fill="none" stroke="#8d6f4d" stroke-width="2" stroke-linecap="round"/>' +
      '</g>' +
      '<path d="M-48 -52 C-22 -76 22 -76 46 -54" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      '<g class="art-frame-small" transform="translate(706 250) rotate(-2)">' +
      '<rect x="-52" y="-64" width="116" height="144" rx="5" fill="rgba(120,74,34,.22)"/>' +
      '<rect x="-58" y="-72" width="116" height="144" rx="5" fill="#a76c3c" stroke="#875530" stroke-width="2"/>' +
      '<rect x="-48" y="-62" width="96" height="124" rx="2" fill="#fbf0da"/>' +
      '<path d="M2 48 C-2 22 4 0 14 -34" fill="none" stroke="#6f8a54" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="-8" cy="20" rx="16" ry="7" fill="#8ca368" transform="rotate(-32 -8 20)"/>' +
      '<ellipse cx="18" cy="4" rx="15" ry="6.5" fill="#748f5a" transform="rotate(32 18 4)"/>' +
      '<ellipse cx="-2" cy="-12" rx="13" ry="6" fill="#9cb079" transform="rotate(-30 -2 -12)"/>' +
      '<g transform="translate(14 -36)"><circle r="8" fill="#e27652"/><circle cx="9" cy="2" r="7" fill="#e78865"/><circle cx="-8" cy="3" r="6.5" fill="#ea9373"/><circle r="3.4" fill="#f6c453"/></g>' +
      '<path d="M-38 -48 L28 -48" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-linecap="round"/>' +
      '</g>'
    );
  }

  function pothos() {
    return (
      '<g class="art-pothos">' +
      '<path d="M1294 122 L1346 122 L1338 158 L1302 158 Z" fill="#e9d8bb" stroke="#c3a276" stroke-width="2"/>' +
      '<rect x="1290" y="114" width="60" height="12" rx="5" fill="#f2e4cb" stroke="#c3a276" stroke-width="2"/>' +
      '<path d="M1336 128 C1368 150 1386 196 1376 250 C1368 298 1384 338 1372 382 C1366 402 1356 416 1352 432" fill="none" stroke="#5e7f4c" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M1312 122 C1300 100 1308 84 1326 92 C1340 72 1358 86 1350 104 C1362 116 1350 130 1336 124" fill="none" stroke="#5e7f4c" stroke-width="3.4" stroke-linecap="round"/>' +
      '<g fill="#7c9f5d" stroke="#557843" stroke-width="1.4">' +
      '<path d="M1350 152 C1372 146 1388 160 1382 180 C1362 184 1348 170 1350 152 Z"/>' +
      '<path d="M1372 206 C1394 202 1406 220 1398 238 C1378 238 1368 224 1372 206 Z"/>' +
      '<path d="M1366 270 C1344 264 1330 280 1338 298 C1358 300 1370 288 1366 270 Z" fill="#8cab69"/>' +
      '<path d="M1380 330 C1402 326 1414 344 1406 360 C1386 360 1376 346 1380 330 Z" fill="#6c9354"/>' +
      '<path d="M1368 384 C1348 380 1336 394 1342 410 C1360 414 1372 400 1368 384 Z"/>' +
      '<path d="M1350 424 C1328 420 1314 436 1322 454 C1344 456 1356 442 1350 424 Z" fill="#86a765"/>' +
      '<path d="M1300 104 C1282 96 1272 110 1278 124 C1292 128 1304 118 1300 104 Z" fill="#8cab69"/>' +
      '<path d="M1322 92 C1318 72 1334 62 1346 72 C1346 88 1334 98 1322 92 Z" fill="#6c9354"/>' +
      '<path d="M1352 98 C1370 88 1384 100 1378 114 C1364 120 1352 112 1352 98 Z"/>' +
      '</g></g>'
    );
  }

  function tableItems() {
    return (
      '<g class="art-table-items">' +
      '<ellipse cx="290" cy="852" rx="42" ry="11" fill="rgba(95,55,25,.28)" filter="url(#art-blur4)"/>' +
      '<g class="mini-glass">' +
      '<path d="M262 756 C266 790 270 822 272 840 C274 848 280 852 290 852 C300 852 306 848 308 840 C310 822 314 790 318 756 Z" fill="rgba(255,255,255,.26)" stroke="rgba(255,255,255,.9)" stroke-width="2.4"/>' +
      '<path d="M265 780 C281 784 299 784 315 780 C313 806 310 828 307 840 C305 848 299 851 290 851 C281 851 275 848 273 840 C270 828 267 806 265 780 Z" fill="#b9e0e2" opacity=".82"/>' +
      '<ellipse cx="290" cy="780" rx="25" ry="6" fill="rgba(255,255,255,.64)"/>' +
      '<path d="M270 766 C272 796 276 822 278 838" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="3.2" stroke-linecap="round"/>' +
      '<ellipse cx="290" cy="756" rx="28" ry="6.5" fill="rgba(255,255,255,.3)" stroke="rgba(255,255,255,.9)" stroke-width="2.2"/>' +
      '<path d="M298 758 L306 730" fill="none" stroke="#d9f0f1" stroke-width="4.5" stroke-linecap="round"/>' +
      '</g>' +
      '<ellipse cx="506" cy="878" rx="92" ry="20" fill="rgba(95,55,25,.22)" filter="url(#art-blur4)"/>' +
      '<ellipse cx="504" cy="864" rx="86" ry="25" fill="#e6d4b8"/>' +
      '<ellipse cx="504" cy="858" rx="86" ry="25" fill="#fff8ea" stroke="#d9bf99" stroke-width="1.6"/>' +
      '<ellipse cx="504" cy="858" rx="64" ry="17" fill="none" stroke="#e6d2af" stroke-width="1.4" stroke-dasharray="2 7" stroke-linecap="round"/>' +
      '<g transform="translate(466 838) rotate(-10)">' + citrusSlice(25) + '</g>' +
      '<g transform="translate(508 829) rotate(6)">' + citrusSlice(27) + '</g>' +
      '<g transform="translate(546 844) rotate(18)">' + citrusSlice(22) + '</g>' +
      '<path d="M518 812 C528 798 548 794 560 800 C548 812 532 816 518 812 Z" fill="#748f58" stroke="#597a48" stroke-width="1.4"/>' +
      '<path d="M518 812 C534 808 548 804 560 800" fill="none" stroke="#4e6f42" stroke-width="1.4"/>' +
      '<g class="bud-vase" transform="translate(602 842)">' +
      '<ellipse cx="2" cy="8" rx="30" ry="8" fill="rgba(95,55,25,.26)" filter="url(#art-blur3)"/>' +
      '<path d="M-18 0 C-24 -22 -20 -42 -8 -50 L8 -50 C20 -42 24 -22 18 0 C10 8 -10 8 -18 0 Z" fill="#e8d7bd" stroke="#c5a67c" stroke-width="2"/>' +
      '<path d="M-10 -48 L10 -48 L8 -66 L-8 -66 Z" fill="#f0e2ca" stroke="#c5a67c" stroke-width="2"/>' +
      '<path d="M-2 -64 C-10 -98 -16 -128 -8 -160" fill="none" stroke="#6b8b54" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M2 -64 C10 -104 22 -134 30 -168" fill="none" stroke="#6b8b54" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-4 -64 C-2 -96 2 -120 0 -146" fill="none" stroke="#7b9a60" stroke-width="2.6" stroke-linecap="round"/>' +
      '<ellipse cx="-15" cy="-96" rx="14" ry="6" fill="#7b9a60" transform="rotate(-30 -15 -96)"/>' +
      '<ellipse cx="14" cy="-108" rx="14" ry="6" fill="#6b8b54" transform="rotate(30 14 -108)"/>' +
      '<g transform="translate(-8 -164)"><g fill="#fff7e8" stroke="#e3d3b8" stroke-width="1.2"><ellipse cx="0" cy="-10" rx="5.5" ry="9"/><ellipse cx="0" cy="-10" rx="5.5" ry="9" transform="rotate(60)"/><ellipse cx="0" cy="-10" rx="5.5" ry="9" transform="rotate(120)"/><ellipse cx="0" cy="-10" rx="5.5" ry="9" transform="rotate(180)"/><ellipse cx="0" cy="-10" rx="5.5" ry="9" transform="rotate(240)"/><ellipse cx="0" cy="-10" rx="5.5" ry="9" transform="rotate(300)"/></g><circle r="5" fill="#f2b83e"/></g>' +
      '<g transform="translate(30 -172) scale(.86)"><g fill="#fff3dc" stroke="#e3d3b8" stroke-width="1.2"><ellipse cx="0" cy="-9" rx="5" ry="8"/><ellipse cx="0" cy="-9" rx="5" ry="8" transform="rotate(60)"/><ellipse cx="0" cy="-9" rx="5" ry="8" transform="rotate(120)"/><ellipse cx="0" cy="-9" rx="5" ry="8" transform="rotate(180)"/><ellipse cx="0" cy="-9" rx="5" ry="8" transform="rotate(240)"/><ellipse cx="0" cy="-9" rx="5" ry="8" transform="rotate(300)"/></g><circle r="4.6" fill="#f2b83e"/></g>' +
      '</g>' +
      '</g>'
    );
  }

  function floorToys() {
    return (
      '<g class="art-yarn">' +
      '<ellipse cx="700" cy="948" rx="42" ry="10" fill="rgba(60,32,14,.28)" filter="url(#art-blur4)"/>' +
      '<circle cx="700" cy="922" r="25" fill="#e0552d" stroke="#b83f1e" stroke-width="2"/>' +
      '<path d="M684 906 C702 918 718 918 722 912 M679 920 C698 930 714 928 723 922 M683 936 C696 940 710 940 718 934 M691 901 C700 914 706 924 706 942" fill="none" stroke="#f6b19b" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M716 938 C752 950 768 970 804 958 C838 948 858 966 886 952" fill="none" stroke="#e0552d" stroke-width="3" stroke-linecap="round"/>' +
      '</g>' +
      '<g class="art-blocks" transform="translate(1158 900)">' +
      '<ellipse cx="42" cy="42" rx="66" ry="12" fill="rgba(60,32,14,.25)" filter="url(#art-blur4)"/>' +
      '<g transform="translate(6 2) rotate(-6)"><rect width="42" height="42" rx="6" fill="#e8b450" stroke="#c28b2f" stroke-width="2"/><rect x="5" y="5" width="32" height="32" rx="3" fill="none" stroke="rgba(255,248,225,.6)" stroke-width="2"/><text x="21" y="31" text-anchor="middle" font-size="25" font-family="Georgia,serif" font-weight="700" fill="#fff6de">A</text></g>' +
      '<g transform="translate(50 8) rotate(5)"><rect width="38" height="38" rx="6" fill="#5f9792" stroke="#3f7772" stroke-width="2"/><rect x="5" y="5" width="28" height="28" rx="3" fill="none" stroke="rgba(255,248,225,.5)" stroke-width="2"/><text x="19" y="28" text-anchor="middle" font-size="22" font-family="Georgia,serif" font-weight="700" fill="#fff6de">B</text></g>' +
      '<g transform="translate(24 -30) rotate(9)"><rect width="36" height="36" rx="6" fill="#e47a58" stroke="#bd583b" stroke-width="2"/><rect x="5" y="5" width="26" height="26" rx="3" fill="none" stroke="rgba(255,248,225,.5)" stroke-width="2"/><text x="18" y="26" text-anchor="middle" font-size="20" font-family="Georgia,serif" font-weight="700" fill="#fff6de">C</text></g>' +
      '</g>'
    );
  }

  function creepFace(p) {
    const mouth = 'M-29 17 C-16 25 16 25 29 17 C22 43 10 52 0 52 C-10 52 -22 43 -29 17 Z';
    function tooth(x, y, w, o) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="38" rx="2" fill="#e9e0d0" opacity="' + o + '"/>';
    }
    return (
      '<path d="M0 -72 C34 -76 55 -46 51 -10 C49 12 43 25 38 38 C47 22 44 -6 36 -22 C31 -46 19 -58 0 -58 C-19 -58 -31 -46 -36 -22 C-44 -6 -47 22 -38 38 C-43 25 -49 12 -51 -10 C-55 -46 -34 -76 0 -72 Z" fill="#0a0810"/>' +
      '<path d="M-49 -22 C-60 4 -54 34 -42 54 C-46 34 -42 14 -38 -4 Z" fill="#0c0911"/>' +
      '<path d="M49 -22 C60 4 54 34 42 54 C46 34 42 14 38 -4 Z" fill="#0c0911"/>' +
      '<path d="M0 -59 C25 -59 35 -37 33 -9 C31 15 22 40 10 54 C6 59 2 63 0 64 C-2 63 -6 59 -10 54 C-22 40 -31 15 -33 -9 C-35 -37 -25 -59 0 -59 Z" fill="url(#' + p + '-faceGrad)" stroke="#877c72" stroke-width="1.6"/>' +
      '<path d="M14 -52 C28 -40 32 -20 29 2 C26 24 18 42 8 55 C20 44 29 24 32 4 C35 -18 30 -40 14 -52 Z" fill="rgba(52,40,48,.32)"/>' +
      '<path d="M-22 -36 C-28 -24 -30 -12 -29 4 C-28 20 -23 34 -16 46 C-24 36 -31 20 -32 2 C-33 -14 -29 -28 -22 -36 Z" fill="rgba(255,250,235,.5)"/>' +
      '<path d="M-26 10 C-24 24 -18 38 -10 48 M25 8 C24 22 19 36 12 46" fill="none" stroke="rgba(70,56,60,.35)" stroke-width="1.7" stroke-linecap="round"/>' +
      '<path d="M-7 6 L-2 8 M7 6 L2 8" fill="none" stroke="rgba(58,45,48,.55)" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M-26 -20 C-23 -30 -11 -32 -4 -25 C-1 -19 -2 -7 -6 0 C-12 7 -22 5 -26 -4 C-28 -9 -28 -15 -26 -20 Z" fill="#0b0810"/>' +
      '<path d="M26 -20 C23 -30 11 -32 4 -25 C1 -19 2 -7 6 0 C12 7 22 5 26 -4 C28 -9 28 -15 26 -20 Z" fill="#0b0810"/>' +
      '<ellipse class="creep-pupil" cx="-13.6" cy="-11" rx="2.5" ry="3.2" fill="#fff9e8"/>' +
      '<ellipse class="creep-pupil" cx="16.4" cy="-11" rx="2.5" ry="3.2" fill="#fff9e8"/>' +
      '<circle cx="-13.6" cy="-10.4" r="1.2" fill="#0b0810"/>' +
      '<circle cx="16.4" cy="-10.4" r="1.2" fill="#0b0810"/>' +
      '<path d="M-27 -24 C-22 -34 -10 -36 -3 -29 M27 -24 C22 -34 10 -36 3 -29" fill="none" stroke="rgba(35,25,30,.6)" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M-24 -2 C-20 4 -12 5 -7 1 M24 -2 C20 4 12 5 7 1" fill="none" stroke="rgba(255,246,230,.4)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<clipPath id="' + p + '-mouthClip"><path d="' + mouth + '"/></clipPath>' +
      '<path d="' + mouth + '" fill="#110b11"/>' +
      '<g clip-path="url(#' + p + '-mouthClip)">' +
      tooth(-24, 16, 4.6, 0.9) + tooth(-17.5, 16, 4.6, 0.92) + tooth(-11, 16, 4.8, 0.9) + tooth(-4.3, 16, 4.8, 0.94) +
      tooth(2.5, 16, 4.8, 0.92) + tooth(9.3, 16, 4.8, 0.92) + tooth(16, 16, 4.6, 0.9) + tooth(22.5, 16, 4.6, 0.88) +
      '<path d="M-34 14 C-18 22 18 22 34 14 L34 30 C18 38 -18 38 -34 30 Z" fill="#0b0810" opacity=".55"/>' +
      '</g>' +
      '<path d="M-29 17 C-16 25 16 25 29 17" fill="none" stroke="#1b1119" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M-33 12 C-37 9 -40 6 -42 2 M33 12 C37 9 40 6 42 2" fill="none" stroke="rgba(30,20,26,.65)" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M-22 58 C-10 64 10 64 22 58" fill="none" stroke="rgba(60,44,50,.35)" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M-16 -50 C-9 -55 -3 -56 2 -60 M8 -52 C14 -56 20 -52 25 -46 M-46 -30 C-44 -44 -38 -56 -28 -64 M46 -30 C46 -40 42 -48 36 -54" fill="none" stroke="#0b0810" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M-10 -50 C-4 -46 4 -47 10 -52" fill="none" stroke="rgba(70,54,58,.35)" stroke-width="1.4" stroke-linecap="round"/>'
    );
  }

  window.YYKit = {
    citrusSlice: citrusSlice,
    shelfBooks: shelfBooks,
    dustMotes: dustMotes,
    rugDiamonds: rugDiamonds,
    wallFrameArt: wallFrameArt,
    pothos: pothos,
    tableItems: tableItems,
    floorToys: floorToys,
    creepFace: creepFace
  };
})();

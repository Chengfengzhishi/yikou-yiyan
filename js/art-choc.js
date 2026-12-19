(function () {
  'use strict';

  function cells(cols, rows, x, y, w, h, gap) {
    var cw = (w - gap * (cols - 1)) / cols;
    var ch = (h - gap * (rows - 1)) / rows;
    var out = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        out.push({
          x: +(x + c * (cw + gap)).toFixed(2),
          y: +(y + r * (ch + gap)).toFixed(2),
          w: +cw.toFixed(2),
          h: +ch.toFixed(2),
          r: r, c: c, i: out.length
        });
      }
    }
    return out;
  }

  function rng(seed) {
    var s = seed % 233280;
    return function () {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }

  function fmt(n) { return (+n).toFixed(2); }

  function star(x, y, s, fill, op) {
    return '<path d="M' + fmt(x) + ' ' + fmt(y - s) + ' L' + fmt(x + s * 0.28) + ' ' + fmt(y - s * 0.28) +
      ' L' + fmt(x + s) + ' ' + fmt(y) + ' L' + fmt(x + s * 0.28) + ' ' + fmt(y + s * 0.28) +
      ' L' + fmt(x) + ' ' + fmt(y + s) + ' L' + fmt(x - s * 0.28) + ' ' + fmt(y + s * 0.28) +
      ' L' + fmt(x - s) + ' ' + fmt(y) + ' L' + fmt(x - s * 0.28) + ' ' + fmt(y - s * 0.28) +
      ' Z" fill="' + fill + '" opacity="' + (op == null ? 1 : op) + '"/>';
  }

  /* ---------------- stage scene: plate + props ---------------- */

  function scenePartA() {
    return '' +
    '<svg class="choc-scene-svg" viewBox="0 0 640 760" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<filter id="choc-props-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>' +
        '<linearGradient id="choc-berry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a9d"/><stop offset=".55" stop-color="#e85670"/><stop offset="1" stop-color="#b93050"/></linearGradient>' +
        '<linearGradient id="choc-berry-cut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0ec"/><stop offset=".5" stop-color="#fbc3c9"/><stop offset="1" stop-color="#e97b90"/></linearGradient>' +
        '<linearGradient id="choc-cup" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8ea"/><stop offset="1" stop-color="#e3cba9"/></linearGradient>' +
        '<radialGradient id="choc-nut" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#d9ec99"/><stop offset=".58" stop-color="#a8c45b"/><stop offset="1" stop-color="#7c983c"/></radialGradient>' +
        '<linearGradient id="choc-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e8c6"/><stop offset="1" stop-color="#cbb184"/></linearGradient>' +
      '</defs>' +
      '<g class="choc-table">' +
        '<path d="M0 532 C170 504 470 504 640 532 L640 760 L0 760 Z" fill="rgba(255,255,255,.035)"/>' +
        '<path d="M0 536 C170 508 470 508 640 536" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>' +
        '<path d="M-20 584 C180 556 460 556 660 584" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="26" opacity=".28"/>' +
      '</g>' +
      '<g class="choc-plate-group">' +
        '<ellipse cx="322" cy="414" rx="252" ry="184" fill="rgba(8,4,2,.55)" filter="url(#choc-props-blur)"/>' +
        '<ellipse class="plate-outer" cx="320" cy="372" rx="286" ry="218"/>' +
        '<ellipse class="plate-rim" cx="320" cy="372" rx="286" ry="218"/>' +
        '<ellipse class="plate-rim-dots" cx="320" cy="372" rx="270" ry="203"/>' +
        '<ellipse class="plate-inner" cx="320" cy="366" rx="242" ry="180"/>' +
        '<ellipse class="plate-inner-line" cx="320" cy="366" rx="242" ry="180"/>' +
        '<path class="plate-glint" d="M88 306 C128 236 222 198 318 190" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="7" stroke-linecap="round"/>' +
        '<path class="plate-glint" d="M512 236 C536 262 550 292 556 320" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="5" stroke-linecap="round"/>' +
      '</g>' +
      /* classic props */
      '<g class="scene-props scene-classic">' +
        '<g transform="translate(-40 140) scale(.78)">' +
          '<ellipse cx="92" cy="701" rx="70" ry="18" fill="rgba(8,4,2,.4)" filter="url(#choc-props-blur)"/>' +
          '<ellipse cx="92" cy="690" rx="66" ry="19" fill="#f3e4cb" stroke="#c8ad87" stroke-width="2.4"/>' +
          '<ellipse cx="92" cy="686" rx="46" ry="12" fill="rgba(150,108,64,.24)"/>' +
          '<path d="M117 644 C144 640 147 672 114 677" fill="none" stroke="#ead7ba" stroke-width="8.5" stroke-linecap="round"/>' +
          '<path d="M118 645 C136 643 139 666 116 671" fill="none" stroke="#b9996f" stroke-width="2" opacity=".55"/>' +
          '<path d="M60 634 C62 666 70 688 92 688 C114 688 122 666 124 634 Z" fill="url(#choc-cup)" stroke="#c8ad87" stroke-width="2.4"/>' +
          '<path d="M68 648 C72 664 78 676 88 680" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="4" stroke-linecap="round"/>' +
          '<ellipse cx="92" cy="634" rx="32" ry="9" fill="#f7ecd8" stroke="#c8ad87" stroke-width="2"/>' +
          '<ellipse cx="92" cy="635" rx="27" ry="6.6" fill="#48230f"/>' +
          '<path d="M72 633 C84 628 100 632 112 636 C100 639 82 639 72 633 Z" fill="#cf9259" opacity=".72"/>' +
          '<g class="prop-steam" fill="none" stroke="rgba(255,246,232,.5)" stroke-width="3.4" stroke-linecap="round">' +
            '<path d="M82 618 C74 604 88 596 82 582 C78 572 84 564 88 558"/>' +
            '<path d="M99 618 C91 602 107 594 100 578 C96 568 103 560 106 554"/>' +
          '</g>' +
        '</g>' +
        '<g transform="translate(606 692) scale(.78)">' +
          '<ellipse cx="2" cy="36" rx="72" ry="18" fill="rgba(8,4,2,.4)" filter="url(#choc-props-blur)"/>' +
          '<g transform="rotate(-24)">' +
            '<ellipse cx="18" cy="-6" rx="21" ry="45" fill="#84451f" stroke="#552711" stroke-width="2.6"/>' +
            '<path d="M10 -42 C6 -16 6 10 10 32 M26 -42 C30 -16 30 10 26 32 M18 -50 L18 38" fill="none" stroke="rgba(255,205,150,.28)" stroke-width="2"/>' +
            '<path d="M18 -51 C16 -63 22 -67 28 -71" fill="none" stroke="#5a3217" stroke-width="5" stroke-linecap="round"/>' +
          '</g>' +
          '<g transform="translate(-50 28) rotate(16)"><ellipse rx="17" ry="11" fill="#6e3c1e" stroke="#4a2510" stroke-width="2"/><path d="M-9 -3 C-3 -7 4 -7 9 -3" fill="none" stroke="rgba(255,210,160,.4)" stroke-width="2" stroke-linecap="round"/></g>' +
          '<g transform="translate(-26 44) rotate(-18)"><ellipse rx="15" ry="10" fill="#824823" stroke="#4a2510" stroke-width="2"/><path d="M-8 -2 C-3 -6 4 -6 8 -2" fill="none" stroke="rgba(255,210,160,.4)" stroke-width="2" stroke-linecap="round"/></g>' +
          star(38, 36, 7, '#f0c66c', 0.85) + star(0, 60, 4.2, '#f0c66c', 0.7) +
        '</g>' +
        '<g fill="rgba(240,205,150,.5)">' +
          '<circle cx="548" cy="604" r="2.6"/><circle cx="578" cy="622" r="1.8"/><circle cx="604" cy="596" r="2.2"/>' +
          '<circle cx="28" cy="610" r="2.2"/><circle cx="50" cy="624" r="1.6"/><circle cx="16" cy="640" r="1.4"/>' +
        '</g>' +
      '</g>' +
      /* strawberry props */
      '<g class="scene-props scene-strawberry">' +
        '<g transform="translate(56 668) scale(.8)">' +
          '<ellipse cx="0" cy="40" rx="50" ry="14" fill="rgba(8,4,2,.38)" filter="url(#choc-props-blur)"/>' +
          '<path d="M0 -23 C25 -23 39 0 25 22 C15 38 7 46 0 50 C-7 46 -15 38 -25 22 C-39 0 -25 -23 0 -23 Z" fill="url(#choc-berry)" stroke="#a82f49" stroke-width="2"/>' +
          '<g fill="#ffe7c2" opacity=".92">' +
            '<ellipse cx="-15" cy="-3" rx="1.8" ry="2.8" transform="rotate(-18 -15 -3)"/>' +
            '<ellipse cx="0" cy="-8" rx="1.8" ry="2.8"/>' +
            '<ellipse cx="15" cy="-2" rx="1.8" ry="2.8" transform="rotate(18 15 -2)"/>' +
            '<ellipse cx="-8" cy="13" rx="1.8" ry="2.8" transform="rotate(-10 -8 13)"/>' +
            '<ellipse cx="8" cy="14" rx="1.8" ry="2.8" transform="rotate(10 8 14)"/>' +
            '<ellipse cx="0" cy="28" rx="1.8" ry="2.8"/>' +
            '<ellipse cx="-21" cy="12" rx="1.6" ry="2.5" transform="rotate(-24 -21 12)"/>' +
            '<ellipse cx="21" cy="13" rx="1.6" ry="2.5" transform="rotate(24 21 13)"/>' +
          '</g>' +
          '<path d="M-22 -20 C-11 -18 -6 -13 -2 -8 C0 -16 3 -22 4 -28 C8 -19 15 -15 23 -22 C19 -11 16 -7 10 -4 C2 -1 -10 -6 -22 -20 Z" fill="#6f9a52" stroke="#4d7340" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M4 -25 C2 -37 8 -43 12 -47" fill="none" stroke="#5f8446" stroke-width="4" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(98 684) rotate(26) scale(.72)">' +
          '<ellipse cx="2" cy="24" rx="34" ry="9" fill="rgba(8,4,2,.3)" filter="url(#choc-props-blur)"/>' +
          '<path d="M0 -34 C17 -31 25 -12 20 8 C16 24 7 34 0 37 C-7 34 -16 24 -20 8 C-25 -12 -17 -31 0 -34 Z" fill="#dc4d68" stroke="#a82f49" stroke-width="2"/>' +
          '<path d="M0 -26 C12 -23 17 -9 14 6 C11 18 5 26 0 29 C-5 26 -11 18 -14 6 C-17 -9 -12 -23 0 -26 Z" fill="url(#choc-berry-cut)"/>' +
          '<path d="M0 -17 C6 -12 7 -2 4 5 C2 10 0 13 0 13 C0 13 -2 10 -4 5 C-7 -2 -6 -12 0 -17 Z" fill="#fff6f1" opacity=".88"/>' +
          '<g fill="#c53b58" opacity=".7"><circle cx="-9" cy="-12" r="1.2"/><circle cx="9" cy="-10" r="1.2"/><circle cx="-11" cy="6" r="1.2"/><circle cx="11" cy="8" r="1.2"/><circle cx="-5" cy="20" r="1.1"/><circle cx="5" cy="22" r="1.1"/></g>' +
        '</g>' +
        '<g transform="translate(576 676) scale(.84)">' +
          '<ellipse cx="0" cy="30" rx="52" ry="14" fill="rgba(8,4,2,.36)" filter="url(#choc-props-blur)"/>' +
          '<g fill="url(#choc-cup)" stroke="#d8c0b0" stroke-width="1.8">' +
            '<ellipse cx="0" cy="-22" rx="14" ry="22"/>' +
            '<ellipse cx="0" cy="-22" rx="14" ry="22" transform="rotate(72)"/>' +
            '<ellipse cx="0" cy="-22" rx="14" ry="22" transform="rotate(144)"/>' +
            '<ellipse cx="0" cy="-22" rx="14" ry="22" transform="rotate(216)"/>' +
            '<ellipse cx="0" cy="-22" rx="14" ry="22" transform="rotate(288)"/>' +
          '</g>' +
          '<circle r="11" fill="#f0be58"/><circle cx="-3" cy="-3" r="3.2" fill="rgba(255,255,255,.5)"/>' +
          '<circle cx="4" cy="4" r="1.6" fill="rgba(160,100,20,.4)"/><circle cx="-4" cy="5" r="1.4" fill="rgba(160,100,20,.35)"/>' +
        '</g>' +
        '<g transform="translate(612 716) rotate(-14) scale(.62)">' +
          '<path d="M0 -22 C24 -22 38 0 24 22 C14 38 6 44 0 48 C-6 44 -14 38 -24 22 C-38 0 -24 -22 0 -22 Z" fill="url(#choc-berry)" stroke="#a82f49" stroke-width="3"/>' +
          '<path d="M-20 -19 C-8 -10 -2 -4 2 -4 C6 -14 14 -18 20 -21 C12 -8 6 0 2 6 C-8 0 -16 -10 -20 -19 Z" fill="#6f9a52" stroke="#4d7340" stroke-width="3"/>' +
        '</g>' +
        '<g fill="rgba(255,214,220,.55)">' +
          '<circle cx="38" cy="642" r="2.6"/><circle cx="76" cy="620" r="1.8"/>' +
          '<path d="M512 606 c-3 -5 -10 -1 -6 4 l6 6 l6 -6 c4 -5 -3 -9 -6 -4 z"/>' +
          '<path d="M534 636 c-2 -3 -6 -1 -4 2.6 l4 4 l4 -4 c2 -3.6 -2 -5.6 -4 -2.6 z" opacity=".7"/>' +
        '</g>' +
      '</g>' +
      /* dubai props */
      '<g class="scene-props scene-dubai">' +
        '<g transform="translate(50 670) scale(.76)">' +
          '<ellipse cx="0" cy="38" rx="62" ry="17" fill="rgba(4,4,1,.4)" filter="url(#choc-props-blur)"/>' +
          '<g transform="translate(-30 2) rotate(-18)"><ellipse rx="17" ry="11" fill="url(#choc-shell)" stroke="#b09565" stroke-width="2"/><ellipse cx="2" cy="1" rx="12" ry="7" fill="url(#choc-nut)"/><path d="M-5 -1 C-1 -4 4 -4 8 -1" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<g transform="translate(-4 -10) rotate(12)"><ellipse rx="17" ry="11" fill="url(#choc-shell)" stroke="#b09565" stroke-width="2"/><ellipse cx="2" cy="1" rx="12" ry="7" fill="url(#choc-nut)"/><path d="M-5 -1 C-1 -4 4 -4 8 -1" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<g transform="translate(28 2) rotate(24)"><ellipse rx="17" ry="11" fill="url(#choc-shell)" stroke="#b09565" stroke-width="2"/><ellipse cx="2" cy="1" rx="12" ry="7" fill="url(#choc-nut)"/><path d="M-5 -1 C-1 -4 4 -4 8 -1" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<g transform="translate(-14 16) rotate(6)"><ellipse rx="16" ry="10" fill="#d9c08f" stroke="#a98d5c" stroke-width="2"/><path d="M-8 -3 C-2 -6 4 -5 8 -2" fill="none" stroke="rgba(255,250,230,.45)" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<g transform="translate(16 17) rotate(-10)"><ellipse rx="16" ry="10" fill="url(#choc-shell)" stroke="#a98d5c" stroke-width="2"/><ellipse cx="1" cy="1" rx="11" ry="6.4" fill="url(#choc-nut)"/><path d="M-5 -1 C-1 -4 4 -4 8 -1" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<path d="M-55 12 C-46 40 -20 50 0 50 C20 50 46 40 55 12 C34 28 -34 28 -55 12 Z" fill="#ece5cc" stroke="#b3a67f" stroke-width="2.4"/>' +
          '<path d="M-38 28 C-22 38 22 38 38 28" fill="none" stroke="rgba(120,100,60,.35)" stroke-width="2" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(604 674) scale(.74)">' +
          '<ellipse cx="2" cy="30" rx="64" ry="17" fill="rgba(4,4,1,.4)" filter="url(#choc-props-blur)"/>' +
          '<g fill="none" stroke-linecap="round">' +
            '<path d="M-52 6 C-48 -14 -24 -26 0 -26 C24 -26 48 -14 52 6" stroke="#c9953e" stroke-width="5"/>' +
            '<path d="M-46 12 C-36 -8 -18 -16 0 -16 C18 -16 36 -8 46 12" stroke="#e8c26a" stroke-width="4.4"/>' +
            '<path d="M-40 16 C-28 0 -12 -6 0 -6 C12 -6 28 0 40 16" stroke="#d9a64c" stroke-width="4"/>' +
            '<path d="M-46 14 C-34 4 -26 12 -14 2 C-4 -6 10 14 22 2 C32 -6 40 8 48 10" stroke="#f3d78a" stroke-width="3.4"/>' +
            '<path d="M-36 20 C-24 8 -10 18 2 8 C14 0 26 16 38 12" stroke="#c9953e" stroke-width="3.2"/>' +
            '<path d="M-28 -18 C-18 -34 6 -36 16 -24 C22 -38 42 -30 42 -14" stroke="#e2b65a" stroke-width="4"/>' +
            '<path d="M-8 -28 C-2 -42 14 -44 20 -34" stroke="#d2a046" stroke-width="3.4"/>' +
            '<path d="M-58 2 C-68 -8 -62 -22 -50 -20 M52 0 C64 -6 68 -18 58 -24" stroke="#d9a64c" stroke-width="3.2"/>' +
          '</g>' +
          '<g transform="translate(-16 2) rotate(-14)"><ellipse rx="14" ry="9" fill="url(#choc-nut)" stroke="#7c983c" stroke-width="1.8"/><path d="M-4 -2 C0 -5 4 -4 7 -1" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-linecap="round"/></g>' +
          '<g transform="translate(16 8) rotate(16)"><ellipse rx="13" ry="8.5" fill="url(#choc-nut)" stroke="#7c983c" stroke-width="1.8"/><path d="M-4 -2 C0 -5 4 -4 7 -1" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-linecap="round"/></g>' +
          star(38, -22, 6.5, '#f4d47c', 0.85) + star(-44, 14, 4.4, '#f4d47c', 0.7) +
        '</g>' +
        '<g fill="rgba(214,228,140,.5)">' +
          '<circle cx="30" cy="622" r="2.4"/><circle cx="50" cy="640" r="1.8"/><circle cx="162" cy="652" r="2"/>' +
          '<circle cx="606" cy="612" r="2.2"/><circle cx="618" cy="634" r="1.6"/>' +
        '</g>' +
      '</g>' +
    '</svg>';
  }

  /* ---------------- wrapper ---------------- */

  function foilPts(side) {
    var ys = [], n = 15, y0 = 58, y1 = 358, i;
    for (i = 0; i <= n; i++) ys.push(+(y0 + (y1 - y0) * i / n).toFixed(1));
    var pts = [];
    if (side === 'left') {
      pts.push([84, y0]);
      ys.forEach(function (y, k) { pts.push([k % 2 ? 38 : 24, y]); });
      pts.push([84, y1]);
    } else {
      pts.push([476, y0]);
      ys.forEach(function (y, k) { pts.push([k % 2 ? 522 : 536, y]); });
      pts.push([476, y1]);
    }
    return pts.map(function (q) { return q[0] + ',' + q[1]; }).join(' ');
  }

  function badgeIcon(kind) {
    if (kind === 'classic') {
      return '<g transform="translate(280 101) rotate(-24)" fill="none" stroke="#fff3dc" stroke-width="2.6" stroke-linecap="round">' +
        '<ellipse rx="8" ry="14"/><path d="M0 -12 C-3 -4 -3 4 0 12 M0 -12 C3 -4 3 4 0 12"/></g>';
    }
    if (kind === 'strawberry') {
      return '<g transform="translate(280 101)">' +
        '<path d="M0 -9 C9 -9 13 -1 5 8 C2 11 0 13 0 13 C0 13 -2 11 -5 8 C-13 -1 -9 -9 0 -9 Z" fill="#fff7ef"/>' +
        '<path d="M-8 -7 C-4 -5 -1 -3 0 -1 C1 -3 4 -5 8 -7 C5 -10 2 -10 0 -8 C-2 -10 -5 -10 -8 -7 Z" fill="#8fb365"/>' +
        '<g fill="#d85a78"><circle cx="-4" cy="1" r="1"/><circle cx="3" cy="0" r="1"/><circle cx="0" cy="5" r="1"/><circle cx="-6" cy="5" r=".8"/><circle cx="6" cy="5" r=".8"/></g>' +
      '</g>';
    }
    return '<g transform="translate(280 101)">' +
      '<g transform="rotate(-20)"><ellipse cx="-6" cy="2" rx="7" ry="11" fill="#fff4d6" stroke="#4e6327" stroke-width="1.4"/><ellipse cx="-5" cy="2" rx="4.4" ry="7.6" fill="#b7d266"/></g>' +
      '<g transform="rotate(24)"><ellipse cx="7" cy="-2" rx="7" ry="11" fill="#fff4d6" stroke="#4e6327" stroke-width="1.4"/><ellipse cx="6" cy="-2" rx="4.4" ry="7.6" fill="#b9d36a"/></g>' +
    '</g>';
  }

  function buildWrapper(cfg) {
    var p = cfg.prefix;
    return '<g class="choc-wrapper">' +
      '<g transform="rotate(1.7 280 210)">' +
        '<rect x="68" y="52" width="432" height="336" rx="16" fill="rgba(8,4,2,.34)"/>' +
        '<polygon points="' + foilPts('left') + '" fill="url(#' + p + '-foil)" stroke="rgba(60,35,10,.28)" stroke-width="1.4"/>' +
        '<polygon points="' + foilPts('right') + '" fill="url(#' + p + '-foil)" stroke="rgba(60,35,10,.28)" stroke-width="1.4"/>' +
        '<g fill="none" stroke-linecap="round">' +
          '<path d="M50 66 L50 350 M58 62 L58 354 M502 62 L502 354 M510 66 L510 350" stroke="rgba(70,42,14,.28)" stroke-width="1.6"/>' +
          '<path d="M44 70 L44 346 M518 70 L518 346" stroke="rgba(255,255,255,.38)" stroke-width="1.6"/>' +
        '</g>' +
        '<rect x="64" y="40" width="432" height="336" rx="14" fill="url(#' + p + '-paper)"/>' +
        '<rect x="64" y="40" width="432" height="336" rx="14" fill="url(#' + p + '-pattern)"/>' +
        '<rect x="65" y="41" width="430" height="334" rx="13" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6"/>' +
        '<rect x="76" y="52" width="408" height="312" rx="9" fill="none" stroke="' + cfg.frame + '" stroke-width="1.3"/>' +
        '<path d="M64 84 H132 M428 84 H496 M64 332 H132 M428 332 H496" stroke="' + cfg.frameSoft + '" stroke-width="1" opacity=".8"/>' +
        '<text class="choc-wrap-brand" x="280" y="68" text-anchor="middle" fill="' + cfg.inkSoft + '">一口一眼一嚼 · 手作巧克力</text>' +
        '<text class="choc-wrap-foot" x="280" y="356" text-anchor="middle" fill="' + cfg.inkSoft + '">慢慢嚼 · 净含量：开心</text>' +
        '<rect x="115" y="107" width="336" height="202" rx="18" fill="rgba(20,10,4,.24)"/>' +
        '<rect x="112" y="101" width="336" height="204" rx="18" fill="url(#' + p + '-label)" stroke="' + cfg.plaqueStroke + '" stroke-width="2"/>' +
        '<rect x="122" y="111" width="316" height="184" rx="12" fill="none" stroke="' + cfg.dotted + '" stroke-width="1.4" stroke-dasharray="1 5.5" stroke-linecap="round"/>' +
        '<circle cx="280" cy="101" r="28" fill="url(#' + p + '-badge)" stroke="rgba(255,255,255,.62)" stroke-width="3"/>' +
        badgeIcon(cfg.badge) +
        '<text class="choc-label-kicker" x="280" y="151" text-anchor="middle" fill="' + cfg.inkSoft + '">' + cfg.kicker + '</text>' +
        '<text class="choc-label-name" x="280" y="196" text-anchor="middle" fill="' + cfg.ink + '" style="font-size:' + cfg.nameSize + 'px">' + cfg.name + '</text>' +
        '<path d="M236 212 H269 M291 212 H324" stroke="' + cfg.dotted + '" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M280 207.5 L284.5 212 L280 216.5 L275.5 212 Z" fill="' + cfg.dotted + '"/>' +
        '<text class="choc-label-sub" x="280" y="237" text-anchor="middle" fill="' + cfg.inkSoft + '">' + cfg.en + '</text>' +
        '<text class="choc-label-meta" x="280" y="280" text-anchor="middle" fill="' + cfg.ink + '">' + cfg.meta + '</text>' +
      '</g>' +
    '</g>';
  }

  /* ---------------- classic milk chocolate ---------------- */

  function classicPiece(c, i) {
    var x = c.x, y = c.y, w = c.w, h = c.h;
    var cx = x + w / 2, cy = y + h / 2;
    var r = rng(31 + i * 13);
    function sp() { return (r() * 2 - 1); }
    return '<g class="choc-piece" data-piece="' + i + '" role="img" aria-label="第 ' + (i + 1) + ' 块巧克力">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="url(#cc-piece)"/>' +
      '<rect x="' + (x + 1.4) + '" y="' + (y + 1.4) + '" width="' + (w - 2.8) + '" height="' + (h - 2.8) + '" rx="12.6" fill="none" stroke="rgba(255,225,185,.28)" stroke-width="1.4"/>' +
      '<rect x="' + (x + 11) + '" y="' + (y + 11) + '" width="' + (w - 22) + '" height="' + (h - 22) + '" rx="9" fill="rgba(70,35,13,.16)" stroke="rgba(51,24,8,.42)" stroke-width="1.8"/>' +
      '<rect x="' + (x + 12.4) + '" y="' + (y + 12.4) + '" width="' + (w - 24.8) + '" height="' + (h - 24.8) + '" rx="8" fill="none" stroke="rgba(255,226,182,.14)" stroke-width="1"/>' +
      '<g transform="translate(' + fmt(cx) + ' ' + fmt(cy) + ') rotate(-24)">' +
        '<ellipse rx="16" ry="25" fill="rgba(56,26,9,.22)"/>' +
        '<ellipse rx="16" ry="25" fill="none" stroke="rgba(47,22,8,.55)" stroke-width="3"/>' +
        '<path d="M0 -22 C-6 -10 -6 10 0 22 M0 -22 C6 -10 6 10 0 22" fill="none" stroke="rgba(47,22,8,.4)" stroke-width="1.8"/>' +
        '<path d="M1 8 C-4 18 -4 32 1 40" stroke="rgba(51,25,8,.38)" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="1.4" cy="1.4" rx="16" ry="25" fill="none" stroke="rgba(255,224,180,.15)" stroke-width="1.2"/>' +
      '</g>' +
      '<g fill="rgba(255,228,188,.22)">' +
        '<circle cx="' + fmt(x + 25 + sp() * 4) + '" cy="' + fmt(y + 24 + sp() * 4) + '" r="1.6"/>' +
        '<circle cx="' + fmt(x + w - 28 + sp() * 5) + '" cy="' + fmt(y + 32 + sp() * 5) + '" r="1.3"/>' +
        '<circle cx="' + fmt(x + 32 + sp() * 5) + '" cy="' + fmt(y + h - 28 + sp() * 4) + '" r="1.5"/>' +
        '<circle cx="' + fmt(x + w - 26 + sp() * 4) + '" cy="' + fmt(y + h - 26 + sp() * 4) + '" r="1.8"/>' +
        '<circle cx="' + fmt(cx - 30 + sp() * 6) + '" cy="' + fmt(cy + 34 + sp() * 4) + '" r="1.2"/>' +
        '<circle cx="' + fmt(cx + 32 + sp() * 5) + '" cy="' + fmt(cy - 32 + sp() * 5) + '" r="1.3"/>' +
      '</g>' +
      '<path d="M' + fmt(x + 16) + ' ' + fmt(y + h - 18) + ' C' + fmt(x + 30) + ' ' + fmt(y + h - 12) + ' ' + fmt(x + w - 30) + ' ' + fmt(y + h - 12) + ' ' + fmt(x + w - 16) + ' ' + fmt(y + h - 18) + '" fill="none" stroke="rgba(40,18,6,.35)" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';
  }

  function classicResidue(c, i) {
    var cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    var r = rng(41 + i * 7);
    var ox = (r() - 0.5) * 14, oy = (r() - 0.5) * 10;
    return '<g class="choc-residue" data-residue="' + i + '">' +
      '<path d="M' + fmt(cx - 23 + ox) + ' ' + fmt(cy + 7 + oy) + ' l 11 -7 l 8 9 l -10 5 z" fill="#7c4724"/>' +
      '<path d="M' + fmt(cx + 8 - ox) + ' ' + fmt(cy - 15 + oy) + ' l 9 3 l -2 9 l -8 -3 z" fill="#9c5d32"/>' +
      '<circle cx="' + fmt(cx + 20 + ox) + '" cy="' + fmt(cy + 16 + oy) + '" r="3.6" fill="#6c3a1d"/>' +
      '<circle cx="' + fmt(cx - 6 + ox) + '" cy="' + fmt(cy + 22 + oy) + '" r="2.5" fill="#8a5028"/>' +
      '<circle cx="' + fmt(cx + 34 - ox) + '" cy="' + fmt(cy - 2 + oy) + '" r="2.2" fill="#b1743f"/>' +
      '<circle cx="' + fmt(cx - 32 - ox) + '" cy="' + fmt(cy - 14 + oy) + '" r="2.2" fill="#5f3318"/>' +
      '<circle cx="' + fmt(cx + 2 + ox) + '" cy="' + fmt(cy - 28 + oy) + '" r="1.8" fill="#d3a05a"/>' +
      '<circle cx="' + fmt(cx - 18 + ox) + '" cy="' + fmt(cy + 28 + oy) + '" r="1.6" fill="#e0b36b"/>' +
      '<circle cx="' + fmt(cx + 28 + ox) + '" cy="' + fmt(cy + 30 + oy) + '" r="2.4" fill="#7c4724"/>' +
    '</g>';
  }

  function classicSVG() {
    var cs = cells(3, 2, 100, 74, 360, 272, 5);
    var under = '', res = '', pcs = '';
    cs.forEach(function (c) {
      under += '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="13" fill="url(#cc-under)"/>' +
        '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="13" fill="none" stroke="rgba(50,25,8,.22)" stroke-width="2"/>';
      res += classicResidue(c, c.i);
      pcs += classicPiece(c, c.i);
    });
    var wrap = buildWrapper({
      prefix: 'cc', name: '普通巧克力', nameSize: 42, kicker: 'CLASSIC · 经典',
      en: 'CLASSIC MILK CHOCOLATE', meta: '醇厚奶香 · 6 块', ink: '#492810', inkSoft: '#5b3519',
      frame: 'rgba(255,244,214,.36)', frameSoft: 'rgba(255,244,214,.28)',
      plaqueStroke: 'rgba(120,74,30,.42)', dotted: 'rgba(150,98,44,.55)', badge: 'classic'
    });
    return '<svg class="choc-bar-svg" viewBox="0 0 560 420" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<filter id="cc-blur" x="-30%" y="-70%" width="160%" height="240%"><feGaussianBlur stdDeviation="7"/></filter>' +
        '<linearGradient id="cc-piece" x1=".1" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#c48653"/><stop offset=".45" stop-color="#965a31"/><stop offset="1" stop-color="#6c3a1c"/></linearGradient>' +
        '<linearGradient id="cc-tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d2613"/><stop offset="1" stop-color="#2c1409"/></linearGradient>' +
        '<linearGradient id="cc-under" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7ecd6"/><stop offset="1" stop-color="#e2cda9"/></linearGradient>' +
        '<linearGradient id="cc-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efc462"/><stop offset=".5" stop-color="#d39c38"/><stop offset="1" stop-color="#dfaa45"/></linearGradient>' +
        '<linearGradient id="cc-label" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f2e2c5"/></linearGradient>' +
        '<linearGradient id="cc-foil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f9e4a4"/><stop offset=".22" stop-color="#d8a94a"/><stop offset=".46" stop-color="#f5d987"/><stop offset=".72" stop-color="#b98532"/><stop offset="1" stop-color="#ecc873"/></linearGradient>' +
        '<radialGradient id="cc-badge" cx=".32" cy=".25" r=".9"><stop offset="0" stop-color="#8a5229"/><stop offset="1" stop-color="#4d2913"/></radialGradient>' +
        '<pattern id="cc-pattern" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">' +
          '<path d="M0 21 H42 M21 0 V42" stroke="rgba(255,241,208,.16)" stroke-width="1.2"/>' +
          '<circle cx="21" cy="21" r="2.2" fill="rgba(255,241,208,.24)"/>' +
          '<circle cx="0" cy="0" r="1.8" fill="rgba(84,45,12,.16)"/>' +
          '<circle cx="42" cy="42" r="1.8" fill="rgba(84,45,12,.16)"/>' +
        '</pattern>' +
      '</defs>' +
      '<ellipse cx="280" cy="372" rx="216" ry="25" fill="rgba(10,5,2,.42)" filter="url(#cc-blur)"/>' +
      '<g class="choc-bar-group" transform="rotate(-2.2 280 210)">' +
        '<rect x="95" y="69" width="370" height="282" rx="22" fill="url(#cc-tray)"/>' +
        '<rect x="97" y="71" width="366" height="278" rx="20" fill="none" stroke="rgba(255,210,160,.16)" stroke-width="1.5"/>' +
        '<g class="choc-cells">' + under + res + '</g>' +
        '<g class="choc-pieces">' + pcs + '</g>' +
      '</g>' +
      wrap +
    '</svg>';
  }

  /* ---------------- strawberry chocolate ---------------- */

  function strawberryPiece(c, i) {
    var x = c.x, y = c.y, w = c.w, h = c.h;
    var cx = x + w / 2, cy = y + h / 2;
    var r = rng(71 + i * 17);
    var bits = '';
    for (var k = 0; k < 4; k++) {
      var bx = x + 20 + r() * (w - 40);
      var by = y + 20 + r() * (h - 40);
      if (Math.abs(bx - cx) < 26 && Math.abs(by - cy) < 22) bx += (bx > cx ? 28 : -28);
      var rot = (r() * 70 - 35).toFixed(0);
      bits += '<g transform="translate(' + fmt(bx) + ' ' + fmt(by) + ') rotate(' + rot + ')">' +
        '<path d="M-6.5 -4.5 L5.5 -5.5 L7.5 3.5 L-2.5 6.5 Z" fill="' + (k % 2 ? '#c93f5b' : '#b93451') + '"/>' +
        '<path d="M-3 -2.5 L2.5 -3.2 L3.2 1 L-1.2 2.6 Z" fill="#e8647f" opacity=".85"/>' +
        '<circle cx="1.5" cy="-1" r=".9" fill="#ffe9d2"/>' +
      '</g>';
    }
    var pearls = '<g fill="#fff7f0" opacity=".92">';
    for (var q = 0; q < 5; q++) {
      pearls += '<circle cx="' + fmt(x + 16 + r() * (w - 32)) + '" cy="' + fmt(y + 18 + r() * (h - 36)) + '" r="' + (1.5 + r() * 1.2).toFixed(1) + '"/>';
    }
    pearls += '</g>';
    return '<g class="choc-piece" data-piece="' + i + '" role="img" aria-label="第 ' + (i + 1) + ' 块草莓味儿巧克力">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="url(#cs-piece)"/>' +
      '<rect x="' + (x + 1.4) + '" y="' + (y + 1.4) + '" width="' + (w - 2.8) + '" height="' + (h - 2.8) + '" rx="12.6" fill="none" stroke="rgba(255,244,244,.42)" stroke-width="1.4"/>' +
      '<rect x="' + (x + 11) + '" y="' + (y + 11) + '" width="' + (w - 22) + '" height="' + (h - 22) + '" rx="9" fill="rgba(140,42,70,.1)" stroke="rgba(133,40,66,.34)" stroke-width="1.8"/>' +
      '<g transform="translate(' + fmt(cx) + ' ' + fmt(cy + 4) + ') rotate(-5)">' +
        '<path d="M1 23 C-6 16 -21 5 -21 -7 C-21 -17 -8 -21 1 -9 C10 -21 23 -17 23 -7 C23 5 8 16 1 23 Z" fill="rgba(125,33,59,.17)" stroke="rgba(125,33,59,.48)" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M2.4 23.6 C-4 16.6 -19 6 -19 -6 C-19 -14 -9 -18 1.8 -7.6" fill="none" stroke="rgba(255,238,240,.45)" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<ellipse cx="1.6" cy="-1" rx="10" ry="13" fill="rgba(255,240,242,.12)"/>' +
      '</g>' +
      '<path d="M' + fmt(x + 12) + ' ' + fmt(y + 31) + ' C' + fmt(x + 23) + ' ' + fmt(y + 21) + ' ' + fmt(x + 32) + ' ' + fmt(y + 37) + ' ' + fmt(x + 45) + ' ' + fmt(y + 28) + ' S' + fmt(x + 67) + ' ' + fmt(y + 23) + ' ' + fmt(x + 79) + ' ' + fmt(y + 33) + ' S' + fmt(x + w - 22) + ' ' + fmt(y + 26) + ' ' + fmt(x + w - 11) + ' ' + fmt(y + 31) + '" fill="none" stroke="#fff5ed" stroke-width="4.2" stroke-linecap="round" opacity=".9"/>' +
      '<g fill="rgba(255,255,255,.22)">' +
        '<circle cx="' + fmt(x + 22 + r() * 6) + '" cy="' + fmt(y + 22 + r() * 5) + '" r="1.3"/>' +
        '<circle cx="' + fmt(x + w - 24 + r() * 6) + '" cy="' + fmt(y + h - 24 + r() * 5) + '" r="1.6"/>' +
        '<circle cx="' + fmt(x + w - 34 + r() * 5) + '" cy="' + fmt(y + 20 + r() * 5) + '" r="1.2"/>' +
      '</g>' +
      pearls + bits +
      '<path d="M' + fmt(x + 16) + ' ' + fmt(y + h - 18) + ' C' + fmt(x + 30) + ' ' + fmt(y + h - 12) + ' ' + fmt(x + w - 30) + ' ' + fmt(y + h - 12) + ' ' + fmt(x + w - 16) + ' ' + fmt(y + h - 18) + '" fill="none" stroke="rgba(115,35,55,.32)" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';
  }

  function strawberryResidue(c, i) {
    var cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    var r = rng(83 + i * 11);
    var ox = (r() - 0.5) * 12, oy = (r() - 0.5) * 10;
    return '<g class="choc-residue" data-residue="' + i + '">' +
      '<path d="M' + fmt(cx - 30 + ox) + ' ' + fmt(cy + 3 + oy) + ' C' + fmt(cx - 26 + ox) + ' ' + fmt(cy - 13 + oy) + ' ' + fmt(cx - 6 + ox) + ' ' + fmt(cy - 17 + oy) + ' ' + fmt(cx + 6 + ox) + ' ' + fmt(cy - 7 + oy) + ' C' + fmt(cx + 20 + ox) + ' ' + fmt(cy - 17 + oy) + ' ' + fmt(cx + 36 + ox) + ' ' + fmt(cy - 7 + oy) + ' ' + fmt(cx + 30 + ox) + ' ' + fmt(cy + 9 + oy) + ' C' + fmt(cx + 24 + ox) + ' ' + fmt(cy + 23 + oy) + ' ' + fmt(cx - 2 + ox) + ' ' + fmt(cy + 27 + oy) + ' ' + fmt(cx - 12 + ox) + ' ' + fmt(cy + 19 + oy) + ' C' + fmt(cx - 24 + ox) + ' ' + fmt(cy + 25 + oy) + ' ' + fmt(cx - 36 + ox) + ' ' + fmt(cy + 15 + oy) + ' ' + fmt(cx - 30 + ox) + ' ' + fmt(cy + 3 + oy) + ' Z" fill="#d64567" opacity=".92"/>' +
      '<ellipse cx="' + fmt(cx - 8 + ox) + '" cy="' + fmt(cy - 3 + oy) + '" rx="10" ry="3.4" fill="rgba(255,255,255,.4)" transform="rotate(-14 ' + fmt(cx - 8 + ox) + ' ' + fmt(cy - 3 + oy) + ')"/>' +
      '<g transform="translate(' + fmt(cx + 20 - ox) + ' ' + fmt(cy - 22 + oy) + ') rotate(24)"><path d="M-8 -6 L7 -7 L9 5 L-3 8 Z" fill="#b93451"/><path d="M-4 -3 L3 -4 L4 1 L-1 3 Z" fill="#e8647f" opacity=".85"/><circle cx="2" cy="-1" r="1.1" fill="#ffe9d2"/></g>' +
      '<path d="M' + fmt(cx - 27 + ox) + ' ' + fmt(cy + 26 + oy) +
        ' C' + fmt(cx - 22 + ox) + ' ' + fmt(cy + 18 + oy) + ' ' + fmt(cx - 12 + ox) + ' ' + fmt(cy + 18 + oy) + ' ' + fmt(cx - 7 + ox) + ' ' + fmt(cy + 27 + oy) +
        ' C' + fmt(cx - 2 + ox) + ' ' + fmt(cy + 34 + oy) + ' ' + fmt(cx + 6 + ox) + ' ' + fmt(cy + 28 + oy) + ' ' + fmt(cx + 10 + ox) + ' ' + fmt(cy + 20 + oy) +
        ' C' + fmt(cx + 14 + ox) + ' ' + fmt(cy + 15 + oy) + ' ' + fmt(cx + 19 + ox) + ' ' + fmt(cy + 17 + oy) + ' ' + fmt(cx + 22 + ox) + ' ' + fmt(cy + 19 + oy) +
        '" fill="none" stroke="#fff4ea" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + fmt(cx - 34 + ox) + '" cy="' + fmt(cy - 18 + oy) + '" r="3" fill="#f39ab0"/>' +
      '<circle cx="' + fmt(cx + 34 + ox) + '" cy="' + fmt(cy + 18 + oy) + '" r="2.4" fill="#e8647f"/>' +
      '<circle cx="' + fmt(cx + 2 + ox) + '" cy="' + fmt(cy + 32 + oy) + '" r="2.2" fill="#fff5ed"/>' +
    '</g>';
  }

  function strawberrySVG() {
    var cs = cells(3, 2, 100, 74, 360, 272, 5);
    var under = '', res = '', pcs = '';
    cs.forEach(function (c) {
      under += '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="13" fill="url(#cs-under)"/>' +
        '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="13" fill="none" stroke="rgba(120,45,65,.2)" stroke-width="2"/>';
      res += strawberryResidue(c, c.i);
      pcs += strawberryPiece(c, c.i);
    });
    var wrap = buildWrapper({
      prefix: 'cs', name: '草莓味儿巧克力', nameSize: 38, kicker: 'STRAWBERRY · 草莓',
      en: 'STRAWBERRY CHOCOLATE', meta: '草莓酱夹心 · 6 块', ink: '#7b2e45', inkSoft: '#863a50',
      frame: 'rgba(255,255,255,.44)', frameSoft: 'rgba(255,255,255,.36)',
      plaqueStroke: 'rgba(170,74,98,.42)', dotted: 'rgba(190,90,115,.6)', badge: 'strawberry'
    });
    return '<svg class="choc-bar-svg" viewBox="0 0 560 420" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<filter id="cs-blur" x="-30%" y="-70%" width="160%" height="240%"><feGaussianBlur stdDeviation="7"/></filter>' +
        '<linearGradient id="cs-piece" x1=".1" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fbc0cb"/><stop offset=".46" stop-color="#eb879c"/><stop offset="1" stop-color="#cc5873"/></linearGradient>' +
        '<linearGradient id="cs-tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b3147"/><stop offset="1" stop-color="#481a29"/></linearGradient>' +
        '<linearGradient id="cs-under" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdeeec"/><stop offset="1" stop-color="#f0d2d5"/></linearGradient>' +
        '<linearGradient id="cs-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9ced6"/><stop offset=".5" stop-color="#eba0b2"/><stop offset="1" stop-color="#f3bcc9"/></linearGradient>' +
        '<linearGradient id="cs-label" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbf7"/><stop offset="1" stop-color="#ffe8e4"/></linearGradient>' +
        '<linearGradient id="cs-foil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffece6"/><stop offset=".22" stop-color="#eab6b5"/><stop offset=".46" stop-color="#fff3ee"/><stop offset=".72" stop-color="#c98c94"/><stop offset="1" stop-color="#f8dcd7"/></linearGradient>' +
        '<radialGradient id="cs-badge" cx=".32" cy=".25" r=".9"><stop offset="0" stop-color="#ee9aae"/><stop offset="1" stop-color="#c05472"/></radialGradient>' +
        '<pattern id="cs-pattern" width="44" height="44" patternUnits="userSpaceOnUse">' +
          '<path d="M22 28 C20.5 26.5 15 22.8 15 19.2 C15 16.2 18.6 15.2 22 18.4 C25.4 15.2 29 16.2 29 19.2 C29 22.8 23.5 26.5 22 28 Z" fill="rgba(255,255,255,.36)"/>' +
          '<circle cx="5" cy="7" r="1.7" fill="rgba(255,255,255,.42)"/>' +
          '<circle cx="38" cy="38" r="1.9" fill="rgba(166,62,86,.2)"/>' +
          '<circle cx="39" cy="5" r="1.4" fill="rgba(255,255,255,.35)"/>' +
          '<circle cx="6" cy="37" r="1.4" fill="rgba(166,62,86,.16)"/>' +
        '</pattern>' +
      '</defs>' +
      '<ellipse cx="280" cy="372" rx="216" ry="25" fill="rgba(10,5,2,.42)" filter="url(#cs-blur)"/>' +
      '<g class="choc-bar-group" transform="rotate(-2.2 280 210)">' +
        '<rect x="95" y="69" width="370" height="282" rx="22" fill="url(#cs-tray)"/>' +
        '<rect x="97" y="71" width="366" height="278" rx="20" fill="none" stroke="rgba(255,220,228,.24)" stroke-width="1.5"/>' +
        '<g class="choc-cells">' + under + res + '</g>' +
        '<g class="choc-pieces">' + pcs + '</g>' +
      '</g>' +
      wrap +
    '</svg>';
  }

  /* ---------------- dubai pistachio chocolate ---------------- */

  function dubaiPiece(c, i) {
    var x = c.x, y = c.y, w = c.w, h = c.h;
    var cx = x + w / 2, cy = y + h / 2;
    var r = rng(131 + i * 23);
    var strands = '', bits = '', flakes = '';
    var colors = ['#f3d382', '#dcaa4f', '#c8943f', '#f8e2a2', '#e6bd66'];
    for (var k = 0; k < 10; k++) {
      var sx = x + 12 + r() * (w - 72);
      var sy = y + 14 + r() * (h - 72);
      var len = 32 + r() * 30;
      var ang = (r() * 50 - 25).toFixed(0);
      strands += '<g transform="rotate(' + ang + ' ' + fmt(sx) + ' ' + fmt(sy) + ')">' +
        '<path d="M' + fmt(sx) + ' ' + fmt(sy) + ' q' + fmt(len * 0.25) + ' ' + fmt(-6 - r() * 4) + ' ' + fmt(len * 0.5) + ' 0 t' + fmt(len * 0.5) + ' ' + fmt(r() * 4 - 2) + '" fill="none" stroke="' + colors[k % colors.length] + '" stroke-width="' + (3.2 + r() * 1.2).toFixed(1) + '" stroke-linecap="round"/>' +
        '<path d="M' + fmt(sx + 4) + ' ' + fmt(sy + 1.8) + ' q' + fmt(len * 0.25) + ' ' + fmt(-4) + ' ' + fmt(len * 0.5) + ' 0" fill="none" stroke="rgba(255,246,214,.4)" stroke-width="1.1" stroke-linecap="round"/>' +
      '</g>';
    }
    for (var b = 0; b < 7; b++) {
      var bx = x + 18 + r() * (w - 42);
      var by = y + 16 + r() * (h - 68);
      var brot = (r() * 80 - 40).toFixed(0);
      bits += '<g transform="translate(' + fmt(bx) + ' ' + fmt(by) + ') rotate(' + brot + ')">' +
        '<path d="M-6 -4 L5 -6 L8 3 L-3 6 Z" fill="' + (b % 2 ? '#b7d266' : '#9bb84e') + '" stroke="#66822f" stroke-width="1.1"/>' +
        '<path d="M-2 -2.4 L2.6 -3 L3.8 1 L-.2 2.6 Z" fill="#d9ec93" opacity=".75"/>' +
      '</g>';
    }
    for (var f = 0; f < 3; f++) {
      flakes += star(x + 26 + r() * (w - 52), y + 20 + r() * 44, 3.6 + r() * 2.2, '#f8e2a2', 0.8);
    }
    return '<g class="choc-piece" data-piece="' + i + '" role="img" aria-label="第 ' + (i + 1) + ' 块迪拜巧克力">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" fill="url(#cd-base)"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h - 26) + '" rx="18" fill="url(#cd-piece)"/>' +
      '<rect x="' + (x + 1.6) + '" y="' + (y + 1.6) + '" width="' + (w - 3.2) + '" height="' + (h - 29.2) + '" rx="16.4" fill="none" stroke="rgba(255,226,186,.32)" stroke-width="1.5"/>' +
      '<path d="M' + fmt(x + 5) + ' ' + fmt(y + h - 34) +
        ' C' + fmt(x + 24) + ' ' + fmt(y + h - 43) + ' ' + fmt(x + 44) + ' ' + fmt(y + h - 29) + ' ' + fmt(x + 68) + ' ' + fmt(y + h - 37) +
        ' C' + fmt(x + 92) + ' ' + fmt(y + h - 44) + ' ' + fmt(x + 112) + ' ' + fmt(y + h - 29) + ' ' + fmt(x + 136) + ' ' + fmt(y + h - 37) +
        ' C' + fmt(x + w - 22) + ' ' + fmt(y + h - 42) + ' ' + fmt(x + w - 8) + ' ' + fmt(y + h - 34) + ' ' + fmt(x + w - 5) + ' ' + fmt(y + h - 28) +
        ' L' + fmt(x + w - 5) + ' ' + fmt(y + h - 13) +
        ' C' + fmt(x + w - 9) + ' ' + fmt(y + h - 9) + ' ' + fmt(x + w - 14) + ' ' + fmt(y + h - 8) + ' ' + fmt(x + w - 22) + ' ' + fmt(y + h - 8) +
        ' L' + fmt(x + 22) + ' ' + fmt(y + h - 8) +
        ' C' + fmt(x + 12) + ' ' + fmt(y + h - 8) + ' ' + fmt(x + 6) + ' ' + fmt(y + h - 12) + ' ' + fmt(x + 5) + ' ' + fmt(y + h - 20) + ' Z" fill="url(#cd-pistachio)"/>' +
      '<path d="M' + fmt(x + 20) + ' ' + fmt(y + h - 27) + ' C' + fmt(x + 30) + ' ' + fmt(y + h - 32) + ' ' + fmt(x + 42) + ' ' + fmt(y + h - 29) + ' ' + fmt(x + 54) + ' ' + fmt(y + h - 28) + '" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M' + fmt(x + w - 65) + ' ' + fmt(y + h - 17) + ' C' + fmt(x + w - 58) + ' ' + fmt(y + h - 11) + ' ' + fmt(x + w - 58) + ' ' + fmt(y + h - 3) + ' ' + fmt(x + w - 65) + ' ' + fmt(y + h - 1) + ' C' + fmt(x + w - 72) + ' ' + fmt(y + h - 3) + ' ' + fmt(x + w - 72) + ' ' + fmt(y + h - 11) + ' ' + fmt(x + w - 65) + ' ' + fmt(y + h - 17) + ' Z" fill="url(#cd-pistachio)"/>' +
      '<path d="M' + fmt(x + 5) + ' ' + fmt(y + h - 12) + ' C' + fmt(x + 5) + ' ' + fmt(y + h - 4) + ' ' + fmt(x + 11) + ' ' + fmt(y + h - 2) + ' ' + fmt(x + 19) + ' ' + fmt(y + h - 2) + ' L' + fmt(x + w - 19) + ' ' + fmt(y + h - 2) + ' C' + fmt(x + w - 11) + ' ' + fmt(y + h - 2) + ' ' + fmt(x + w - 5) + ' ' + fmt(y + h - 4) + ' ' + fmt(x + w - 5) + ' ' + fmt(y + h - 12) + ' Z" fill="#5e3419"/>' +
      '<path d="M' + fmt(x + 20) + ' ' + fmt(y + h - 6) + ' H' + fmt(x + w - 26) + '" stroke="rgba(255,214,170,.22)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<g opacity=".78"><path d="M' + fmt(x + 20) + ' ' + fmt(y + 48) + ' C' + fmt(x + 46) + ' ' + fmt(y + 30) + ' ' + fmt(x + 62) + ' ' + fmt(y + 64) + ' ' + fmt(x + 88) + ' ' + fmt(y + 46) + ' S' + fmt(x + 122) + ' ' + fmt(y + 30) + ' ' + fmt(x + w - 18) + ' ' + fmt(y + 48) + '" fill="none" stroke="#5a3117" stroke-width="4" stroke-linecap="round"/></g>' +
      strands + bits + flakes +
      '<path d="M' + fmt(x + 22) + ' ' + fmt(y + 5.4) + ' C' + fmt(x + 62) + ' ' + fmt(y + 1.4) + ' ' + fmt(x + w - 62) + ' ' + fmt(y + 1.4) + ' ' + fmt(x + w - 22) + ' ' + fmt(y + 5.4) + '" fill="none" stroke="rgba(255,236,206,.3)" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';
  }

  function dubaiResidue(c, i) {
    var cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    var r = rng(151 + i * 9);
    var ox = (r() - 0.5) * 20, oy = (r() - 0.5) * 12;
    return '<g class="choc-residue" data-residue="' + i + '">' +
      '<path d="M' + fmt(cx - 48 + ox) + ' ' + fmt(cy + 4 + oy) + ' C' + fmt(cx - 44 + ox) + ' ' + fmt(cy - 16 + oy) + ' ' + fmt(cx - 22 + ox) + ' ' + fmt(cy - 26 + oy) + ' ' + fmt(cx - 6 + ox) + ' ' + fmt(cy - 12 + oy) + ' C' + fmt(cx + 8 + ox) + ' ' + fmt(cy - 26 + oy) + ' ' + fmt(cx + 34 + ox) + ' ' + fmt(cy - 20 + oy) + ' ' + fmt(cx + 38 + ox) + ' ' + fmt(cy - 2 + oy) + ' C' + fmt(cx + 48 + ox) + ' ' + fmt(cy + 12 + oy) + ' ' + fmt(cx + 30 + ox) + ' ' + fmt(cy + 24 + oy) + ' ' + fmt(cx + 12 + ox) + ' ' + fmt(cy + 18 + oy) + ' C' + fmt(cx - 2 + ox) + ' ' + fmt(cy + 28 + oy) + ' ' + fmt(cx - 28 + ox) + ' ' + fmt(cy + 26 + oy) + ' ' + fmt(cx - 36 + ox) + ' ' + fmt(cy + 16 + oy) + ' C' + fmt(cx - 46 + ox) + ' ' + fmt(cy + 18 + oy) + ' ' + fmt(cx - 52 + ox) + ' ' + fmt(cy + 12 + oy) + ' ' + fmt(cx - 48 + ox) + ' ' + fmt(cy + 4 + oy) + ' Z" fill="url(#cd-pistachio)" opacity=".94"/>' +
      '<ellipse cx="' + fmt(cx - 14 + ox) + '" cy="' + fmt(cy - 8 + oy) + '" rx="15" ry="5" fill="rgba(255,255,255,.4)" transform="rotate(-12 ' + fmt(cx - 14 + ox) + ' ' + fmt(cy - 8 + oy) + ')"/>' +
      '<g fill="none" stroke-linecap="round">' +
        '<path d="M' + fmt(cx - 38 + ox) + ' ' + fmt(cy + 14 + oy) + ' q 12 -10 24 -2 t 24 -2 t 22 0" stroke="#e8bf68" stroke-width="4"/>' +
        '<path d="M' + fmt(cx - 26 + ox) + ' ' + fmt(cy + 20 + oy) + ' q 10 -7 20 -1 t 20 0" stroke="#c99744" stroke-width="3.2"/>' +
        '<path d="M' + fmt(cx + 2 + ox) + ' ' + fmt(cy - 18 + oy) + ' q 10 -8 20 -2 t 18 2" stroke="#f3d78a" stroke-width="3.4"/>' +
      '</g>' +
      '<g transform="translate(' + fmt(cx + 26 - ox) + ' ' + fmt(cy - 16 + oy) + ') rotate(26)"><path d="M-7 -5 L6 -6 L8 4 L-3 7 Z" fill="#b7d266" stroke="#66822f" stroke-width="1.2"/><path d="M-2.4 -2.8 L2.8 -3.4 L4 1 L-.2 2.8 Z" fill="#d9ec93" opacity=".75"/></g>' +
      '<g transform="translate(' + fmt(cx - 4 + ox) + ' ' + fmt(cy + 32 + oy) + ') rotate(-18)"><path d="M-6 -4 L5 -5 L7 3 L-2 6 Z" fill="#9bb84e" stroke="#66822f" stroke-width="1.2"/></g>' +
      '<circle cx="' + fmt(cx + 42 + ox) + '" cy="' + fmt(cy + 12 + oy) + '" r="3.2" fill="#7c983c"/>' +
      '<circle cx="' + fmt(cx - 44 + ox) + '" cy="' + fmt(cy - 18 + oy) + '" r="2.6" fill="#d9a64c"/>' +
      '<circle cx="' + fmt(cx + 8 + ox) + '" cy="' + fmt(cy - 34 + oy) + '" r="2.2" fill="#f2cf7e"/>' +
    '</g>';
  }

  function dubaiSVG() {
    var cs = cells(2, 2, 104, 80, 352, 260, 8);
    var under = '', res = '', pcs = '';
    cs.forEach(function (c) {
      under += '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="18" fill="url(#cd-under)"/>' +
        '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="18" fill="none" stroke="rgba(62,78,30,.22)" stroke-width="2.2"/>';
      res += dubaiResidue(c, c.i);
      pcs += dubaiPiece(c, c.i);
    });
    var wrap = buildWrapper({
      prefix: 'cd', name: '迪拜巧克力', nameSize: 42, kicker: 'DUBAI · 迪拜',
      en: 'DUBAI PISTACHIO BAR', meta: '开心果酱 × 脆脆面丝 · 4 块', ink: '#3d4a1e', inkSoft: '#4a5624',
      frame: 'rgba(250,230,160,.36)', frameSoft: 'rgba(250,230,160,.28)',
      plaqueStroke: 'rgba(130,112,50,.5)', dotted: 'rgba(140,120,50,.6)', badge: 'dubai'
    });
    return '<svg class="choc-bar-svg" viewBox="0 0 560 420" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<filter id="cd-blur" x="-30%" y="-70%" width="160%" height="240%"><feGaussianBlur stdDeviation="7"/></filter>' +
        '<linearGradient id="cd-piece" x1=".1" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#c4864f"/><stop offset=".46" stop-color="#985d30"/><stop offset="1" stop-color="#6d3c1d"/></linearGradient>' +
        '<linearGradient id="cd-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b341a"/><stop offset="1" stop-color="#3a1f0e"/></linearGradient>' +
        '<linearGradient id="cd-tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e2b13"/><stop offset="1" stop-color="#221508"/></linearGradient>' +
        '<linearGradient id="cd-under" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3da"/><stop offset="1" stop-color="#d4dcae"/></linearGradient>' +
        '<linearGradient id="cd-pistachio" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ddec9c"/><stop offset=".5" stop-color="#b1ca62"/><stop offset="1" stop-color="#7e9c3d"/></linearGradient>' +
        '<linearGradient id="cd-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#839b4d"/><stop offset=".5" stop-color="#5d7637"/><stop offset="1" stop-color="#708843"/></linearGradient>' +
        '<linearGradient id="cd-label" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcf6e1"/><stop offset="1" stop-color="#ece5c3"/></linearGradient>' +
        '<linearGradient id="cd-foil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7e5a6"/><stop offset=".22" stop-color="#cbb257"/><stop offset=".46" stop-color="#f1d482"/><stop offset=".72" stop-color="#9d8f3d"/><stop offset="1" stop-color="#e6c873"/></linearGradient>' +
        '<radialGradient id="cd-badge" cx=".32" cy=".25" r=".9"><stop offset="0" stop-color="#99b751"/><stop offset="1" stop-color="#587230"/></radialGradient>' +
        '<pattern id="cd-pattern" width="40" height="40" patternUnits="userSpaceOnUse">' +
          '<path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="rgba(245,220,140,.28)" stroke-width="1.2"/>' +
          '<circle cx="20" cy="20" r="2" fill="rgba(245,220,140,.42)"/>' +
          '<circle cx="0" cy="0" r="1.5" fill="rgba(245,220,140,.28)"/>' +
        '</pattern>' +
      '</defs>' +
      '<ellipse cx="280" cy="372" rx="216" ry="25" fill="rgba(10,5,2,.42)" filter="url(#cd-blur)"/>' +
      '<g class="choc-bar-group" transform="rotate(-2.2 280 210)">' +
        '<rect x="99" y="75" width="362" height="270" rx="24" fill="url(#cd-tray)"/>' +
        '<rect x="101" y="77" width="358" height="266" rx="22" fill="none" stroke="rgba(245,220,150,.2)" stroke-width="1.5"/>' +
        '<g class="choc-cells">' + under + res + '</g>' +
        '<g class="choc-pieces">' + pcs + '</g>' +
      '</g>' +
      wrap +
    '</svg>';
  }

  var cache = {};
  var builders = { classic: classicSVG, strawberry: strawberrySVG, dubai: dubaiSVG };

  window.YYChocArt = {
    scene: scenePartA(),
    getBar: function (flavor) {
      var key = builders[flavor] ? flavor : 'classic';
      if (!cache[key]) cache[key] = builders[key]();
      return cache[key];
    }
  };
})();

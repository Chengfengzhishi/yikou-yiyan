(function () {
  const K = window.YYKit;

  function creatureMarkup(p) {
    return {
      figure:
        '<g id="' + p + '-creep-figure" class="creep-figure">' +
        '<path d="M1456 306 C1482 306 1496 334 1493 376 C1492 400 1484 420 1474 430 C1490 448 1500 472 1504 514 L1512 842 L1400 842 L1408 514 C1412 472 1422 448 1438 430 C1428 420 1420 400 1419 376 C1416 334 1430 306 1456 306 Z" fill="url(#' + p + '-figureGrad)"/>' +
        '<path d="M1436 330 C1422 358 1424 404 1438 430 C1424 448 1414 472 1410 510" fill="none" stroke="rgba(150,140,190,.45)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M1478 330 C1490 356 1490 396 1480 420" fill="none" stroke="rgba(255,225,180,.18)" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M1418 560 C1446 572 1470 572 1498 560 M1414 624 C1442 636 1472 636 1502 624" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2.2"/>' +
        '</g>',
      eyes:
        '<g id="' + p + '-creep-eyes" class="creep-eyes">' +
        '<ellipse cx="1440.6" cy="381" rx="4.6" ry="5.4" fill="#fff7e3"/>' +
        '<ellipse cx="1468.6" cy="379" rx="4.6" ry="5.4" fill="#fff7e3"/>' +
        '<circle cx="1439.6" cy="382" r="2.1" fill="#0c0910"/>' +
        '<circle cx="1467.6" cy="380" r="2.1" fill="#0c0910"/>' +
        '<circle cx="1438.8" cy="380.6" r=".8" fill="#fff"/>' +
        '<circle cx="1466.8" cy="378.6" r=".8" fill="#fff"/>' +
        '</g>',
      face:
        '<g id="' + p + '-creep-face" class="creep-face">' +
        '<g transform="translate(1454 390) rotate(-4)">' + K.creepFace(p) + '</g>' +
        '</g>',
      hand:
        '<g id="' + p + '-creep-hand" class="creep-hand">' +
        '<g class="hand-shadow" transform="translate(1398 710)" filter="url(#' + p + '-blur6)">' +
        '<path d="M18 -44 C-24 -52 -62 -48 -104 -34" fill="none" stroke="#2a140c" stroke-width="20" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M22 -18 C-30 -20 -76 -12 -120 4" fill="none" stroke="#2a140c" stroke-width="20" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M20 8 C-22 10 -62 22 -96 40" fill="none" stroke="#2a140c" stroke-width="19" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M16 30 C-12 34 -42 46 -70 64" fill="none" stroke="#2a140c" stroke-width="18" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M26 46 C4 58 -18 76 -30 98" fill="none" stroke="#2a140c" stroke-width="19" stroke-linecap="round" opacity=".5"/>' +
        '</g>' +
        '<g transform="translate(1406 700)">' +
        '<path d="M34 -40 C20 -52 2 -56 -12 -50 C-18 -30 -18 22 -10 52 C2 62 26 58 38 44 Z" fill="url(#' + p + '-handPalm)"/>' +
        '<g fill="none" stroke-linecap="round">' +
        '<path d="M14 -44 C-24 -54 -64 -50 -102 -34" stroke="#17121c" stroke-width="18.5"/>' +
        '<path d="M14 -44 C-24 -54 -64 -50 -102 -34" stroke="#c7baa4" stroke-width="13.5"/>' +
        '<path d="M12 -48 C-24 -58 -60 -54 -98 -39" stroke="#e9dfcb" stroke-width="4" opacity=".85"/>' +
        '<path d="M18 -18 C-32 -22 -78 -14 -120 4" stroke="#17121c" stroke-width="19"/>' +
        '<path d="M18 -18 C-32 -22 -78 -14 -120 4" stroke="#cfc2ab" stroke-width="14"/>' +
        '<path d="M16 -23 C-32 -27 -74 -19 -116 -1" stroke="#eee4d0" stroke-width="4.2" opacity=".85"/>' +
        '<path d="M16 10 C-24 12 -62 24 -96 42" stroke="#17121c" stroke-width="18"/>' +
        '<path d="M16 10 C-24 12 -62 24 -96 42" stroke="#c3b59f" stroke-width="13"/>' +
        '<path d="M14 5 C-24 7 -60 19 -92 36" stroke="#e7dcc8" stroke-width="3.8" opacity=".8"/>' +
        '<path d="M12 32 C-14 36 -42 48 -68 66" stroke="#17121c" stroke-width="16.5"/>' +
        '<path d="M12 32 C-14 36 -42 48 -68 66" stroke="#b9ab96" stroke-width="11.5"/>' +
        '<path d="M10 27 C-14 31 -40 43 -64 60" stroke="#e0d5c0" stroke-width="3.4" opacity=".8"/>' +
        '<path d="M22 48 C2 60 -18 78 -30 100" stroke="#17121c" stroke-width="18"/>' +
        '<path d="M22 48 C2 60 -18 78 -30 100" stroke="#c9bca6" stroke-width="13"/>' +
        '<path d="M19 44 C0 56 -20 74 -33 94" stroke="#e8deca" stroke-width="3.6" opacity=".8"/>' +
        '</g>' +
        '<g fill="#54444a" opacity=".92">' +
        '<ellipse cx="-100" cy="-34" rx="5.2" ry="8.6" transform="rotate(56 -100 -34)"/>' +
        '<ellipse cx="-118" cy="4" rx="5.2" ry="9" transform="rotate(72 -118 4)"/>' +
        '<ellipse cx="-94" cy="42" rx="4.8" ry="8.2" transform="rotate(112 -94 42)"/>' +
        '<ellipse cx="-66" cy="66" rx="4.2" ry="7.2" transform="rotate(124 -66 66)"/>' +
        '<ellipse cx="-29" cy="99" rx="5" ry="8.4" transform="rotate(130 -29 99)"/>' +
        '</g>' +
        '<g fill="none" stroke="#6f6357" stroke-width="1.8" stroke-linecap="round" opacity=".7">' +
        '<path d="M-50 -44 q3 5 1 10 M-48 -15 q3 5 1 10 M-46 26 q3 5 1 10 M-34 48 q2 4 0 8 M-4 62 q-1 5 -4 8"/>' +
        '<path d="M-74 -40 q2 4 0 8 M-84 -8 q2 4 0 8 M-64 32 q2 4 0 8"/>' +
        '</g>' +
        '</g></g>'
    };
  }

  function buildRoomArt() {
    const c = creatureMarkup('art');
    return `
<svg class="room-svg" id="room-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="午后三点的明亮客厅，右下角有一扇虚掩的暗门">
  <defs>
    <linearGradient id="art-wallGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f9e9c8"/><stop offset=".5" stop-color="#f5dfb7"/><stop offset="1" stop-color="#efd1a4"/>
    </linearGradient>
    <pattern id="art-wallpaper" width="104" height="104" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#c99657" stroke-width="1.5" opacity=".36">
        <path d="M26 26 q7 -12 14 0 q12 7 0 14 q-7 12 -14 0 q-12 -7 0 -14 Z"/>
        <path d="M78 78 q5 -9 10 0 q9 5 0 10 q-5 9 -10 0 q-9 -5 0 -10 Z"/>
        <circle cx="78" cy="26" r="2.2" fill="#c99657" stroke="none"/>
        <circle cx="26" cy="78" r="2.2" fill="#c99657" stroke="none"/>
      </g>
    </pattern>
    <linearGradient id="art-floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9a56a"/><stop offset=".5" stop-color="#cf965b"/><stop offset="1" stop-color="#c1874f"/>
    </linearGradient>
    <linearGradient id="art-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c48a55"/><stop offset="1" stop-color="#a56c3e"/></linearGradient>
    <linearGradient id="art-woodLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e5c3"/><stop offset="1" stop-color="#e6c896"/></linearGradient>
    <linearGradient id="art-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fffdf0"/><stop offset=".38" stop-color="#fff6d8"/><stop offset=".7" stop-color="#ffe8b6"/><stop offset="1" stop-color="#f6d8a2"/>
    </linearGradient>
    <radialGradient id="art-sunGlow" cx=".34" cy=".24" r=".6">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".98"/><stop offset=".35" stop-color="#fff4d0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe4a8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="art-curtainGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff8e9" stop-opacity=".95"/><stop offset=".45" stop-color="#fbeed5" stop-opacity=".9"/><stop offset="1" stop-color="#fff5e1" stop-opacity=".82"/>
    </linearGradient>
    <linearGradient id="art-beamGrad" x1="0" y1="0" x2=".4" y2="1">
      <stop offset="0" stop-color="#fff7dc" stop-opacity=".95"/><stop offset=".55" stop-color="#ffeab5" stop-opacity=".45"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="art-bloom" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff3c9" stop-opacity=".9"/><stop offset=".45" stop-color="#ffd98a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="art-pendantGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f29772"/><stop offset=".55" stop-color="#dd6d4b"/><stop offset="1" stop-color="#bd5236"/>
    </linearGradient>
    <radialGradient id="art-brass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe6a6"/><stop offset=".55" stop-color="#c99345"/><stop offset="1" stop-color="#8d5f2a"/></radialGradient>
    <linearGradient id="art-sofaBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e38a67"/><stop offset=".55" stop-color="#d67251"/><stop offset="1" stop-color="#bf5c3f"/>
    </linearGradient>
    <linearGradient id="art-sofaArm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ea9470"/><stop offset=".55" stop-color="#d57252"/><stop offset="1" stop-color="#b9573b"/>
    </linearGradient>
    <linearGradient id="art-seatGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f09c78"/><stop offset=".55" stop-color="#dd7a58"/><stop offset="1" stop-color="#c66143"/>
    </linearGradient>
    <linearGradient id="art-throwGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4b928c"/><stop offset=".55" stop-color="#337a75"/><stop offset="1" stop-color="#25615e"/>
    </linearGradient>
    <radialGradient id="art-pillowMustard" cx=".4" cy=".32" r=".8">
      <stop offset="0" stop-color="#f8ce6e"/><stop offset=".6" stop-color="#ecb343"/><stop offset="1" stop-color="#cf9228"/>
    </radialGradient>
    <linearGradient id="art-catGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f5b165"/><stop offset=".6" stop-color="#ea9a4f"/><stop offset="1" stop-color="#d9833f"/>
    </linearGradient>
    <radialGradient id="art-rugGrad" cx=".45" cy=".2" r=".9">
      <stop offset="0" stop-color="#f6e2c2"/><stop offset=".6" stop-color="#edd2ab"/><stop offset="1" stop-color="#dfbd90"/>
    </radialGradient>
    <linearGradient id="art-tableTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cb8a52"/><stop offset="1" stop-color="#ac6c3c"/></linearGradient>
    <linearGradient id="art-tableSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#965b31"/><stop offset="1" stop-color="#774524"/></linearGradient>
    <linearGradient id="art-shelfWood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b27644"/><stop offset=".5" stop-color="#9a6036"/><stop offset="1" stop-color="#7e4b29"/>
    </linearGradient>
    <linearGradient id="art-shelfInner" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5e3820"/><stop offset=".5" stop-color="#75482a"/><stop offset="1" stop-color="#5a351e"/>
    </linearGradient>
    <linearGradient id="art-doorCasing" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e8c492"/><stop offset=".5" stop-color="#d3a46e"/><stop offset="1" stop-color="#b68452"/>
    </linearGradient>
    <linearGradient id="art-doorLeaf" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6c3a30"/><stop offset=".5" stop-color="#542a25"/><stop offset="1" stop-color="#3a1c1a"/>
    </linearGradient>
    <linearGradient id="art-doorPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d1e1b"/><stop offset="1" stop-color="#5a2f27"/></linearGradient>
    <linearGradient id="art-voidGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#221a2b"/><stop offset=".3" stop-color="#120e18"/><stop offset=".75" stop-color="#090710"/><stop offset="1" stop-color="#050409"/>
    </linearGradient>
    <radialGradient id="art-voidCold" cx=".55" cy=".38" r=".5">
      <stop offset="0" stop-color="#4a3d61" stop-opacity=".65"/><stop offset=".55" stop-color="#241c34" stop-opacity=".3"/><stop offset="1" stop-color="#0a0710" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="art-faceGrad" cx=".36" cy=".3" r=".85">
      <stop offset="0" stop-color="#eee4cf"/><stop offset=".5" stop-color="#c6bba7"/><stop offset="1" stop-color="#776f68"/>
    </radialGradient>
    <linearGradient id="art-figureGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2c2438"/><stop offset=".5" stop-color="#191521"/><stop offset="1" stop-color="#0d0a12"/>
    </linearGradient>
    <linearGradient id="art-handPalm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#56484f"/><stop offset=".5" stop-color="#2c2431"/><stop offset="1" stop-color="#17121c"/>
    </linearGradient>
    <filter id="art-blur3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="art-blur4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="art-blur6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="art-blur10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="art-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="11" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.34  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.34 0"/>
    </filter>
    <radialGradient id="art-vignette" cx=".46" cy=".44" r=".78">
      <stop offset=".55" stop-color="#9c6229" stop-opacity="0"/><stop offset="1" stop-color="#7a4a1e" stop-opacity=".3"/>
    </radialGradient>
    <clipPath id="art-windowClip"><path d="M124 548 V300 C124 166 232 88 350 88 C468 88 576 166 576 300 V548 Z"/></clipPath>
    <clipPath id="art-rugClip"><path d="M 300 842 Q 780 790 1300 835 L 1438 978 Q 800 1025 196 975 Z"/></clipPath>
    <clipPath id="art-doorClip"><rect x="1398" y="200" width="116" height="640"/></clipPath>
  </defs>

  <rect width="1600" height="1000" fill="url(#art-wallGrad)"/>
  <rect width="1600" height="746" fill="url(#art-wallpaper)"/>
  <path d="M0 0 H640 V740 H0 Z" fill="url(#art-sunGlow)" opacity=".55"/>

  <g class="art-floor">
    <rect y="746" width="1600" height="254" fill="url(#art-floorGrad)"/>
    <g stroke="rgba(112,66,28,.28)" stroke-width="2" fill="none">
      <path d="M520 760 L-120 1000 M680 760 L300 1000 M820 760 L760 1000 M950 760 L1200 1000 M1080 760 L1480 1000 M1200 760 L1720 1000"/>
      <path d="M0 828 H1600 M0 908 H1600 M0 972 H1600" stroke="rgba(112,66,28,.2)"/>
    </g>
    <g fill="rgba(255,236,198,.14)">
      <path d="M640 760 L680 760 L300 1000 L220 1000 Z"/><path d="M900 760 L950 760 L1200 1000 L1120 1000 Z"/>
    </g>
    <rect y="724" width="1600" height="8" fill="rgba(120,76,36,.16)"/>
    <rect y="732" width="1600" height="32" fill="url(#art-woodLight)"/>
    <rect y="732" width="1600" height="4" fill="rgba(255,255,255,.45)"/>
    <rect y="760" width="1600" height="5" fill="rgba(110,66,30,.25)"/>
  </g>

  <g class="art-window">
    <path d="M100 566 V298 C100 148 218 60 350 60 C482 60 600 148 600 298 V566 Z" fill="#f6e4c1" stroke="#c89760" stroke-width="6"/>
    <path d="M112 558 V300 C112 158 226 74 350 74 C474 74 588 158 588 300 V558 Z" fill="#fff7e4" stroke="#e3c18f" stroke-width="3"/>
    <g clip-path="url(#art-windowClip)">
      <rect x="110" y="70" width="490" height="500" fill="url(#art-sky)"/>
      <circle cx="248" cy="196" r="200" fill="url(#art-bloom)" opacity=".95"/>
      <g class="art-clouds" fill="#ffffff" opacity=".72">
        <g class="cloud c1"><ellipse cx="250" cy="238" rx="58" ry="20"/><ellipse cx="292" cy="222" rx="46" ry="22"/><ellipse cx="210" cy="224" rx="34" ry="16"/></g>
        <g class="cloud c2" opacity=".65"><ellipse cx="452" cy="176" rx="52" ry="16"/><ellipse cx="486" cy="164" rx="34" ry="16"/><ellipse cx="424" cy="166" rx="28" ry="12"/></g>
        <g class="cloud c3" opacity=".5"><ellipse cx="514" cy="286" rx="46" ry="13"/><ellipse cx="548" cy="278" rx="28" ry="12"/></g>
      </g>
      <path d="M110 478 C190 442 250 458 318 474 C388 456 462 438 600 470 L600 560 L110 560 Z" fill="#d8cb8e"/>
      <path d="M110 504 C210 476 300 492 372 504 C450 486 532 472 600 492 L600 564 L110 564 Z" fill="#b4bd7e"/>
      <g fill="#7f955c">
        <circle cx="170" cy="492" r="32"/><circle cx="204" cy="480" r="26"/><circle cx="142" cy="510" r="26"/>
        <circle cx="544" cy="498" r="34"/><circle cx="576" cy="486" r="24"/>
      </g>
      <g fill="#93a868"><circle cx="182" cy="482" r="18" opacity=".8"/><circle cx="552" cy="488" r="20" opacity=".8"/></g>
      <g class="art-houses">
        <rect x="424" y="472" width="42" height="34" fill="#f6e7cc"/><path d="M418 474 L445 452 L472 474 Z" fill="#d77955"/>
        <rect x="462" y="482" width="34" height="28" fill="#f1dcb9"/><path d="M456 484 L479 464 L502 484 Z" fill="#c96b4c"/>
        <rect x="378" y="486" width="28" height="24" fill="#f8ead2"/><path d="M373 488 L392 472 L411 488 Z" fill="#d8895e"/>
        <rect x="438" y="482" width="7" height="9" fill="#8a5f40"/><rect x="475" y="490" width="6" height="8" fill="#8a5f40"/>
      </g>
      <g class="art-clothesline">
        <path d="M150 388 Q262 414 372 392" fill="none" stroke="#b08c63" stroke-width="1.6" opacity=".7"/>
        <g class="cloth cloth-a"><rect x="188" y="394" width="36" height="42" rx="3" fill="#fff7e6" stroke="#e2cfae" stroke-width="1.4"/><rect x="188" y="416" width="36" height="6" fill="#e27652" opacity=".7"/></g>
        <g class="cloth cloth-b"><rect x="250" y="398" width="28" height="34" rx="3" fill="#cfe4e0" stroke="#a7c5c0" stroke-width="1.4"/><rect x="250" y="400" width="28" height="5" fill="#e8b450" opacity=".8"/></g>
        <g class="cloth cloth-c"><rect x="300" y="394" width="32" height="38" rx="3" fill="#fff1d6" stroke="#e2cfae" stroke-width="1.4"/><path d="M304 404 H328 M304 414 H328 M304 424 H322" stroke="#e7a27d" stroke-width="2" opacity=".65"/></g>
      </g>
      <rect x="110" y="70" width="490" height="500" fill="url(#art-sunGlow)" opacity=".28"/>
    </g>
    <g fill="#f7e6c4" stroke="#d0a066" stroke-width="1.6">
      <rect x="344" y="88" width="12" height="460"/><rect x="124" y="302" width="452" height="12"/><rect x="124" y="434" width="452" height="10"/>
    </g>
    <path d="M350 88 C468 88 576 166 576 300" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="5" stroke-linecap="round"/>
    <rect x="336" y="292" width="28" height="14" rx="6" fill="url(#art-brass)" stroke="#9a6a32" stroke-width="1.4"/>
    <rect x="70" y="556" width="560" height="24" rx="7" fill="url(#art-woodLight)" stroke="#c5945c" stroke-width="2.4"/>
    <rect x="86" y="580" width="528" height="12" rx="4" fill="#d8b482"/>
    <rect x="70" y="572" width="560" height="5" fill="rgba(120,76,36,.15)"/>
    <ellipse cx="348" cy="590" rx="300" ry="14" fill="rgba(100,60,25,.14)" filter="url(#art-blur6)"/>
  </g>

  <g class="art-sill-plants">
    <g transform="translate(196 540)">
      <path d="M-28 0 L28 0 L22 30 L-22 30 Z" fill="#d87252" stroke="#b25438" stroke-width="2"/>
      <rect x="-31" y="-6" width="62" height="11" rx="5" fill="#e78362" stroke="#b25438" stroke-width="2"/>
      <g fill="#6f9557" stroke="#537844" stroke-width="1.6">
        <path d="M-14 -4 C-44 -36 -50 -64 -38 -76 C-22 -58 -10 -30 -8 -4 Z"/>
        <path d="M0 -4 C-14 -46 -2 -82 14 -88 C22 -62 16 -30 8 -4 Z" fill="#82a563"/>
        <path d="M12 -4 C30 -36 48 -54 62 -52 C54 -30 36 -12 18 -2 Z" fill="#5e8750"/>
        <path d="M-8 -4 C-28 -12 -44 -16 -54 -12 C-42 -2 -24 2 -8 2 Z" fill="#8cab69"/>
      </g>
    </g>
    <g transform="translate(526 558)">
      <path d="M-18 0 L18 0 L14 20 L-14 20 Z" fill="#efe1c8" stroke="#c4a67c" stroke-width="2"/>
      <ellipse cx="0" cy="-4" rx="17" ry="7" fill="#e3b450"/>
      <g fill="#7c9c5e"><circle cx="0" cy="-18" r="13"/><circle cx="-10" cy="-24" r="9" fill="#90ac6d"/><circle cx="10" cy="-26" r="9"/></g>
      <circle cx="3" cy="-34" r="4.5" fill="#f7efe0"/><circle cx="3" cy="-34" r="2" fill="#e6b450"/>
    </g>
  </g>

  <g class="art-curtains">
    <g class="art-curtain-left">
      <path d="M88 48 L226 48 C222 150 214 260 200 350 C194 385 186 405 174 422 C186 442 192 480 198 530 C204 566 208 590 212 608 C160 622 118 610 88 588 C100 440 94 250 88 48 Z" fill="url(#art-curtainGrad)"/>
      <g fill="none" stroke="rgba(196,158,108,.42)" stroke-width="4" stroke-linecap="round">
        <path d="M116 60 C118 190 126 330 142 414 M146 60 C146 180 150 300 162 404 M188 60 C186 150 180 250 172 360 M112 470 C120 520 128 562 134 600 M162 450 C166 500 172 548 178 604"/>
      </g>
      <g class="curtain-tie" transform="rotate(-4 152 416)">
        <rect x="118" y="406" width="70" height="18" rx="9" fill="#e37f5b" stroke="#bf5b3b" stroke-width="2"/>
        <path d="M144 424 C138 438 134 446 136 454 M154 424 C160 438 164 444 166 452" fill="none" stroke="#d06a48" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <g class="art-curtain-right">
      <path d="M614 48 L474 48 C478 150 486 260 500 350 C506 385 514 405 526 422 C514 442 508 480 502 530 C496 566 492 590 488 608 C540 622 582 610 612 588 C600 440 606 250 614 48 Z" fill="url(#art-curtainGrad)"/>
      <g fill="none" stroke="rgba(196,158,108,.42)" stroke-width="4" stroke-linecap="round">
        <path d="M584 60 C582 190 574 330 558 414 M554 60 C554 180 550 300 538 404 M512 60 C514 150 520 250 528 360 M588 470 C580 520 572 562 566 600 M538 450 C534 500 528 548 522 604"/>
      </g>
      <g class="curtain-tie" transform="rotate(4 548 416)">
        <rect x="512" y="406" width="70" height="18" rx="9" fill="#e37f5b" stroke="#bf5b3b" stroke-width="2"/>
        <path d="M538 424 C544 438 548 446 546 454 M556 424 C550 438 546 444 544 452" fill="none" stroke="#d06a48" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <rect x="64" y="40" width="572" height="11" rx="5.5" fill="#9a6a3e"/>
    <circle cx="62" cy="45.5" r="11" fill="#b98048" stroke="#84562d" stroke-width="2"/>
    <circle cx="638" cy="45.5" r="11" fill="#b98048" stroke="#84562d" stroke-width="2"/>
  </g>

  ${K.wallFrameArt()}

  <g class="art-clock" transform="translate(1158 176)">
    <circle r="38" fill="rgba(110,68,30,.2)" transform="translate(3 4)"/>
    <circle r="36" fill="#b27b45" stroke="#8d5b31" stroke-width="3"/>
    <circle r="28" fill="#fff5df" stroke="#dcc09a" stroke-width="1.6"/>
    <g stroke="#5c4b3b" stroke-width="2" stroke-linecap="round"><path d="M0 -23 V-19 M0 23 V19 M-23 0 H-19 M23 0 H19"/></g>
    <path d="M0 0 V-14" stroke="#3a2f28" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M0 0 H13" stroke="#3a2f28" stroke-width="3.4" stroke-linecap="round"/>
    <path class="clock-second" d="M0 4 V-20" stroke="#d15a37" stroke-width="1.5" stroke-linecap="round"/>
    <circle r="3" fill="#d15a37"/>
  </g>

  <g class="art-floor-lamp" transform="translate(884 0)">
    <path d="M0 0 V128" stroke="#7c5a3c" stroke-width="4"/>
    <g transform="translate(0 128)">
      <ellipse cx="0" cy="0" rx="28" ry="7" fill="#9a6a3e"/>
      <path d="M-58 40 C-56 6 -34 -14 0 -14 C34 -14 56 6 58 40 Z" fill="url(#art-pendantGrad)" stroke="#a94a30" stroke-width="2"/>
      <ellipse cx="0" cy="40" rx="58" ry="9" fill="#f3ab68"/>
      <ellipse cx="0" cy="40" rx="46" ry="6" fill="#ffe4a8" opacity=".8"/>
      <circle cx="0" cy="52" r="14" fill="#fff6d6"/>
      <circle class="lamp-glow" cx="0" cy="58" r="170" fill="url(#art-bloom)" opacity=".78"/>
    </g>
  </g>

  <g class="art-rug">
    <ellipse cx="840" cy="965" rx="500" ry="34" fill="rgba(70,38,16,.22)" filter="url(#art-blur10)"/>
    <path d="M 300 842 Q 780 790 1300 835 L 1438 978 Q 800 1025 196 975 Z" fill="url(#art-rugGrad)" stroke="#c99762" stroke-width="4"/>
    <g clip-path="url(#art-rugClip)">
      <path d="M 342 850 Q 780 802 1262 845 L 1382 962 Q 800 1000 250 962 Z" fill="none" stroke="#2f7d78" stroke-width="8" opacity=".8"/>
      <path d="M 360 856 Q 780 810 1244 850 L 1354 954 Q 800 990 274 954 Z" fill="none" stroke="#e17a57" stroke-width="4" stroke-dasharray="14 10" opacity=".85"/>
      ${K.rugDiamonds()}
    </g>
  </g>

  ${SOFA_BLOCK()}

  ${BOOKSHELF_BLOCK()}

  <g class="art-door">
    <rect x="1386" y="176" width="204" height="668" fill="rgba(96,56,24,.22)" filter="url(#art-blur10)"/>
    <rect x="1384" y="180" width="24" height="664" fill="url(#art-doorCasing)" stroke="#9c6c3f" stroke-width="2.4"/>
    <rect x="1380" y="160" width="220" height="42" rx="4" fill="url(#art-doorCasing)" stroke="#9c6c3f" stroke-width="2.4"/>
    <rect x="1388" y="166" width="196" height="10" rx="3" fill="rgba(255,255,255,.25)"/>
    <rect x="1398" y="200" width="116" height="640" fill="url(#art-voidGrad)"/>
    <g clip-path="url(#art-doorClip)">
      <rect x="1398" y="200" width="116" height="640" fill="url(#art-voidCold)"/>
      <path d="M1420 200 V840 M1490 200 V840" stroke="rgba(0,0,0,.55)" stroke-width="3"/>
      <path d="M1398 760 C1430 748 1478 748 1514 760 L1514 840 L1398 840 Z" fill="#0c0910" opacity=".7"/>
      <g class="creep-figure-wrap">${c.figure}</g>
      <g class="creep-face-wrap">${c.eyes}${c.face}</g>
    </g>
    <rect id="door-zone" x="1386" y="186" width="196" height="664" fill="none" pointer-events="none"/>
    <path d="M1514 208 L1584 180 L1584 856 L1514 838 Z" fill="url(#art-doorLeaf)" stroke="#2f1513" stroke-width="3"/>
    <path d="M1514 208 L1584 180" stroke="rgba(255,225,180,.38)" stroke-width="2.4"/>
    <g fill="url(#art-doorPanel)" stroke="#2d1412" stroke-width="2.2">
      <path d="M1528 240 L1572 224 L1572 462 L1528 470 Z"/><path d="M1528 508 L1572 502 L1572 800 L1528 780 Z"/>
    </g>
    <path d="M1533 246 L1567 234 M1533 514 L1567 509" stroke="rgba(255,220,180,.18)" stroke-width="2"/>
    <g class="door-knob" transform="translate(1538 520)">
      <circle r="13" fill="#2e1714"/><circle cx="-2" cy="-2" r="10" fill="url(#art-brass)"/>
      <circle cx="-5" cy="-5" r="3" fill="rgba(255,245,214,.75)"/><ellipse cx="0" cy="4" rx="4" ry="6" fill="#8b5b2a"/>
    </g>
    <rect x="1382" y="836" width="210" height="18" rx="3" fill="url(#art-woodLight)" stroke="#b98a58" stroke-width="2"/>
    ${c.hand}
  </g>

  <g class="art-table">
    <ellipse cx="438" cy="950" rx="256" ry="34" fill="rgba(70,38,16,.32)" filter="url(#art-blur10)"/>
    <g fill="url(#art-wood)" stroke="#74441f" stroke-width="2">
      <path d="M252 892 L280 892 L272 986 L256 986 Z"/><path d="M416 914 L442 914 L436 994 L420 994 Z"/><path d="M574 892 L602 892 L594 980 L578 980 Z"/>
    </g>
    <path d="M182 866 C182 898 292 924 426 924 C560 924 670 898 670 866 L670 888 C670 920 560 946 426 946 C292 946 182 920 182 888 Z" fill="url(#art-tableSide)"/>
    <ellipse cx="426" cy="866" rx="244" ry="56" fill="url(#art-tableTop)" stroke="#8b532b" stroke-width="3"/>
    <ellipse cx="426" cy="862" rx="224" ry="46" fill="none" stroke="rgba(255,223,178,.22)" stroke-width="2"/>
    <path d="M228 856 C310 834 470 830 612 850 M258 884 C360 906 508 904 616 880" fill="none" stroke="rgba(96,54,24,.28)" stroke-width="2" stroke-linecap="round"/>
    ${K.tableItems()}
  </g>

  ${K.floorToys()}

  <g class="art-beams" style="mix-blend-mode:screen">
    <path d="M142 118 L330 98 L1004 1000 L524 1000 Z" fill="url(#art-beamGrad)" opacity=".3" filter="url(#art-blur10)"/>
    <path d="M372 104 L552 146 L1340 1000 L1048 1000 Z" fill="url(#art-beamGrad)" opacity=".2" filter="url(#art-blur10)"/>
    <path d="M244 178 L410 190 L1080 1000 L940 1000 Z" fill="url(#art-beamGrad)" opacity=".12" filter="url(#art-blur10)"/>
  </g>

  <g class="art-dust" pointer-events="none">${K.dustMotes(26)}</g>

  <ellipse class="art-bloom-window" cx="300" cy="200" rx="480" ry="380" fill="url(#art-bloom)" opacity=".3" style="mix-blend-mode:screen" pointer-events="none"/>
  <rect class="art-vignette" width="1600" height="1000" fill="url(#art-vignette)" pointer-events="none"/>
  <rect class="art-grain" width="1600" height="1000" filter="url(#art-grain)" opacity=".5" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
  }

  function SOFA_BLOCK() {
    return `
  <g class="art-sofa">
    <ellipse cx="912" cy="794" rx="300" ry="36" fill="rgba(80,42,18,.34)" filter="url(#art-blur10)"/>
    <rect x="694" y="472" width="460" height="216" rx="60" fill="url(#art-sofaBack)" stroke="#b35438" stroke-width="2.4"/>
    <g fill="none" stroke="rgba(122,46,26,.3)" stroke-width="2.2">
      <path d="M786 492 C780 548 780 602 786 650 M862 486 C858 544 858 600 862 654 M938 486 C942 544 942 600 938 654 M1014 490 C1018 548 1018 602 1014 652"/>
    </g>
    <g fill="#b85a3d"><circle cx="824" cy="574" r="5"/><circle cx="900" cy="570" r="5"/><circle cx="976" cy="574" r="5"/></g>
    <path d="M734 486 C808 472 920 472 1010 480" fill="none" stroke="rgba(255,226,200,.35)" stroke-width="4" stroke-linecap="round"/>
    <rect x="640" y="544" width="106" height="236" rx="46" fill="url(#art-sofaArm)" stroke="#ad4f35" stroke-width="2.4"/>
    <rect x="1098" y="544" width="106" height="236" rx="46" fill="url(#art-sofaArm)" stroke="#ad4f35" stroke-width="2.4"/>
    <path d="M664 576 C658 640 660 710 670 750 M1140 576 C1146 640 1144 710 1134 750" fill="none" stroke="rgba(255,224,198,.28)" stroke-width="5" stroke-linecap="round"/>
    <rect x="702" y="726" width="448" height="56" rx="18" fill="#b65439"/>
    <path d="M706 736 H1146" stroke="rgba(255,214,184,.28)" stroke-width="3"/>
    <g fill="#7d4b2e" stroke="#5f3820" stroke-width="2"><path d="M730 778 L756 778 L750 820 L736 820 Z"/><path d="M1096 778 L1122 778 L1116 820 L1102 820 Z"/></g>
    <g fill="#c99247"><rect x="735" y="814" width="16" height="8" rx="3"/><rect x="1101" y="814" width="16" height="8" rx="3"/></g>
    <g class="seat-cushions">
      <rect x="726" y="654" width="208" height="90" rx="32" fill="url(#art-seatGrad)" stroke="#b5553a" stroke-width="2.2"/>
      <rect x="930" y="654" width="192" height="90" rx="32" fill="url(#art-seatGrad)" stroke="#b5553a" stroke-width="2.2"/>
      <path d="M748 668 C800 658 870 658 910 666 M952 668 C1004 658 1064 660 1098 668" fill="none" stroke="rgba(255,230,208,.42)" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="art-throw">
      <path d="M1148 550 C1176 544 1202 562 1206 604 L1208 700 C1206 738 1170 760 1138 742 L1118 692 C1138 640 1138 590 1148 550 Z" fill="url(#art-throwGrad)" stroke="#235f5b" stroke-width="2"/>
      <path d="M1136 596 C1158 604 1182 604 1206 598 M1128 640 C1154 650 1180 650 1208 646 M1122 682 C1150 692 1178 692 1208 686" fill="none" stroke="rgba(248,232,204,.75)" stroke-width="5" stroke-dasharray="16 9"/>
      <g stroke="#e8d4b2" stroke-width="3" stroke-linecap="round"><path d="M1146 744 L1142 758 M1158 748 L1156 762 M1170 750 L1170 764 M1184 748 L1186 762 M1196 742 L1200 756"/></g>
    </g>
    <g class="art-pillow-mustard" transform="translate(972 596) rotate(-7)">
      <ellipse cx="3" cy="5" rx="44" ry="40" fill="rgba(90,45,15,.25)"/>
      <path d="M-40 0 C-40 -26 -22 -40 0 -40 C22 -40 40 -26 40 0 C40 26 22 40 0 40 C-22 40 -40 26 -40 0 Z" fill="url(#art-pillowMustard)" stroke="#c28d29" stroke-width="2"/>
      <g fill="none" stroke="rgba(255,248,224,.55)" stroke-width="2.2"><path d="M-25 -18 Q0 -4 25 -18 M-28 2 Q0 16 28 2 M-22 20 Q0 32 22 20"/></g>
      <circle r="3.4" fill="#b57d20"/>
    </g>
    <g class="art-pillow-cream" transform="translate(1052 606) rotate(8)">
      <rect x="-50" y="-38" width="100" height="78" rx="24" fill="rgba(90,45,15,.2)" transform="translate(3 5)"/>
      <rect x="-50" y="-38" width="100" height="78" rx="24" fill="#fbecd4" stroke="#d3b489" stroke-width="2.2"/>
      <path d="M-34 -26 V26 M-22 -32 V32 M22 -32 V32 M34 -26 V26" fill="none" stroke="#e58a67" stroke-width="4" opacity=".55" stroke-linecap="round"/>
      <path d="M-32 0 H32" stroke="#5d9a94" stroke-width="5" opacity=".55" stroke-linecap="round"/>
    </g>
    <g class="art-cat" transform="translate(852 678)">
      <ellipse cx="2" cy="36" rx="68" ry="17" fill="rgba(100,48,18,.26)" filter="url(#art-blur4)"/>
      <g class="cat-body">
        <path d="M-46 22 C-50 -14 -22 -38 14 -34 C48 -30 70 -8 66 20 C62 42 30 46 2 42 C-22 42 -42 38 -46 22 Z" fill="url(#art-catGrad)" stroke="#c87535" stroke-width="2"/>
        <g fill="none" stroke="#c46d2c" stroke-width="5" stroke-linecap="round" opacity=".75">
          <path d="M10 -30 C16 -18 16 -10 12 0 M30 -26 C36 -14 36 -6 32 4 M48 -14 C54 -4 54 4 50 14"/>
        </g>
        <path d="M-24 30 C-6 40 30 40 46 26 C36 44 0 50 -24 30 Z" fill="#f7c48d" opacity=".8"/>
        <g transform="translate(-42 -8)">
          <path d="M-26 -18 L-22 -46 L-2 -28 Z" fill="#e89248" stroke="#c87535" stroke-width="2"/>
          <path d="M8 -30 L26 -44 L28 -14 Z" fill="#e89248" stroke="#c87535" stroke-width="2"/>
          <path d="M-20 -22 L-18 -38 L-8 -27 Z" fill="#f8c6ac"/><path d="M14 -29 L24 -36 L24 -20 Z" fill="#f8c6ac"/>
          <ellipse rx="36" ry="32" fill="url(#art-catGrad)" stroke="#c87535" stroke-width="2"/>
          <path d="M-14 -20 C-8 -26 -2 -26 4 -22 M12 -26 C18 -26 22 -24 26 -20" fill="none" stroke="#c46d2c" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="0" cy="14" rx="21" ry="15" fill="#fff0dc"/>
          <path d="M-16 4 C-10 0 -4 0 0 6 C4 0 10 0 16 4 C8 12 -8 12 -16 4 Z" fill="#fff0dc"/>
          <path d="M-12 2 Q-7 8 -2 3 M2 3 Q7 8 12 2" fill="none" stroke="#5c4030" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M-3 10 L0 13 L3 10 Z" fill="#d97a6b"/>
          <path d="M0 13 Q-4 19 -9 17 M0 13 Q4 19 9 17" fill="none" stroke="#7d5a44" stroke-width="1.8" stroke-linecap="round"/>
          <g stroke="#8a6a52" stroke-width="1.5" stroke-linecap="round" opacity=".8"><path d="M-22 14 L-42 10 M-22 19 L-42 21 M22 14 L42 10 M22 19 L42 21"/></g>
          <path d="M-29 -8 q5 3 10 0 M20 -8 q5 3 10 0" fill="none" stroke="#b86932" stroke-width="2" opacity=".5"/>
        </g>
        <g class="cat-tail-tip">
          <path d="M58 18 C84 30 78 44 46 42 C18 40 2 46 -18 42" fill="none" stroke="#e89248" stroke-width="17" stroke-linecap="round"/>
          <path d="M58 18 C84 30 78 44 46 42 C18 40 2 46 -18 42" fill="none" stroke="#c46d2c" stroke-width="17" stroke-linecap="round" stroke-dasharray="3 30" opacity=".55"/>
        </g>
      </g>
    </g>
  </g>`;
  }

  function BOOKSHELF_BLOCK() {
    return `
  <g class="art-bookshelf">
    <rect x="1222" y="176" width="182" height="620" rx="8" fill="rgba(80,44,18,.25)" filter="url(#art-blur10)"/>
    <rect x="1208" y="148" width="176" height="626" rx="6" fill="url(#art-shelfWood)" stroke="#754425" stroke-width="3"/>
    <rect x="1222" y="162" width="148" height="596" fill="url(#art-shelfInner)"/>
    <rect x="1222" y="162" width="148" height="14" fill="rgba(0,0,0,.22)"/>
    <g fill="url(#art-shelfWood)" stroke="#754425" stroke-width="2">
      <rect x="1220" y="286" width="152" height="15"/><rect x="1220" y="414" width="152" height="15"/>
      <rect x="1220" y="542" width="152" height="15"/><rect x="1220" y="670" width="152" height="15"/>
    </g>
    ${K.shelfBooks(1230, 285, [[17, 88, '#d86d50'], [14, 98, '#2f7d78'], [18, 80, '#e7b14a'], [13, 92, '#3d4f5c'], [16, 86, '#f2e3c8'], [12, 72, '#c85a3d'], [17, 98, '#7f9157'], [14, 84, '#6b4f7a'], [15, 76, '#e58e6a']])}
    ${K.shelfBooks(1230, 413, [[18, 86, '#e6b04a'], [14, 96, '#4a6a78'], [19, 78, '#f1dfc1'], [15, 90, '#d56548'], [14, 72, '#7b8f58']])}
    <g transform="translate(1322 374)">
      <rect x="-10" y="-2" width="24" height="40" rx="4" fill="#f5e7cf" stroke="#b89466" stroke-width="1.6"/>
      <path d="M-4 4 H8 V14 H-4 Z" fill="#c6d7d0" stroke="#89a39b" stroke-width="1.2"/>
      <circle cx="2" cy="25" r="6" fill="#3d3a3a"/><circle cx="2" cy="25" r="2.6" fill="#8fa9b8"/>
      <rect x="7" y="-8" width="9" height="7" rx="2" fill="#e0b04a"/>
    </g>
    ${K.shelfBooks(1230, 541, [[16, 92, '#f0ddc0'], [15, 84, '#2f7d78'], [18, 100, '#d56348'], [14, 88, '#e4b04c'], [13, 76, '#52667a'], [17, 94, '#7f9157'], [15, 82, '#f5e9d4']])}
    ${K.shelfBooks(1230, 669, [[18, 80, '#2f7d78'], [15, 94, '#e0a63d'], [20, 86, '#d06448'], [16, 74, '#f2e2c6']])}
    <g transform="translate(1304 642)">
      <rect x="-8" y="-50" width="58" height="50" rx="7" fill="#3d7a76" stroke="#285f5b" stroke-width="2"/>
      <rect x="-2" y="-44" width="26" height="20" rx="2" fill="#f5e4c6"/>
      <path d="M2 -39 H20 M2 -34 H20 M2 -29 H20" stroke="#9a7a55" stroke-width="1.4"/>
      <circle cx="36" cy="-35" r="6.5" fill="#f1cf94" stroke="#b4874b" stroke-width="1.4"/>
      <path d="M-2 -18 H46 M-2 -13 H46 M-2 -8 H46 M-2 -3 H46" stroke="rgba(255,244,219,.55)" stroke-width="2" stroke-linecap="round"/>
      <path d="M-4 -50 L-18 -70" stroke="#a8b9b6" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g transform="translate(1228 737)">
      <path d="M0 0 L26 -64 L56 -50 L70 0 Z" fill="#d9b27c" stroke="#a47b4c" stroke-width="2"/>
      <path d="M14 0 L34 -52 L58 0 Z" fill="#c69a63" opacity=".7"/>
      <path d="M6 0 H68 M12 -14 H64" stroke="#9a7248" stroke-width="2" fill="none" opacity=".7"/>
    </g>
    <g transform="translate(1304 754)">
      <rect x="0" y="-50" width="58" height="50" rx="4" fill="#e7d2af" stroke="#b89466" stroke-width="2"/>
      <path d="M7 -44 V-6 M14 -44 V-6 M25 -44 V-6 M33 -44 V-6 M44 -44 V-6 M51 -44 V-6" stroke="rgba(150,110,66,.4)" stroke-width="2"/>
      <rect x="4" y="-26" width="50" height="10" rx="2" fill="#e27652"/>
    </g>
  </g>
  ${K.pothos()}`;
  }

  window.YYRoomArt = buildRoomArt();
})();

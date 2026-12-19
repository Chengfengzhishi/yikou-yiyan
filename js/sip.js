(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const FULL_Y = 222;
  const EMPTY_Y = 604;
  const SPAN = EMPTY_Y - FULL_Y;
  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reduceMq.matches;
  reduceMq.addEventListener('change', function (e) { reduceMotion = e.matches; });

  const DRINKS = {
    warm: {
      name: '温白开', total: 6,
      desc: '温白开 · 暖暖的，不烫嘴，像被人轻轻拍了拍背。',
      finishHand: '空杯啦。',
      finishText: '喝完了。杯子空了，心里也轻了一点。',
      finishCaption: '空杯了，心里也轻了一点。',
      captions: [
        '今天这杯，只属于你。',
        '咕嘟——',
        '暖暖的，顺着喉咙滑下去了。',
        '杯子轻了一点，肩膀也是。',
        '不着急，慢慢咽。',
        '还剩两口，慢慢来。',
        '最后一口，真乖。'
      ]
    },
    sparkling: {
      name: '冰气泡', total: 8,
      desc: '冰气泡 · 凉凉的，气泡在舌尖噼里啪啦地开派对。',
      finishHand: '嗝——',
      finishText: '喝完了。气泡替你叹了一口气，脑子清醒了一点。',
      finishCaption: '嗝——这一杯，值了。',
      captions: [
        '冰气泡，正在杯子里开派对。',
        '嘶——咕嘟！',
        '气泡在舌尖噼里啪啦。',
        '凉凉的，脑子清醒了一点。',
        '叮，冰块碰到了杯壁。',
        '嗝——是气泡的错。',
        '别急，让气泡歇一会儿。',
        '杯壁上的水珠，滑下去了。',
        '最后一口，最凉快。'
      ]
    },
    lemon: {
      name: '柠檬蜂蜜', total: 7,
      desc: '柠檬蜂蜜 · 酸酸的，又有一点点甜，像把下午三点的阳光喝掉了。',
      finishHand: '见底啦。',
      finishText: '喝完了。嘴里还留着一点酸甜，像含着一小片下午。',
      finishCaption: '喝完了，嘴里还留着一点甜。',
      captions: [
        '柠檬片在杯子里转了一圈。',
        '咕嘟——',
        '酸酸的，又有一点点甜。',
        '像把下午三点的阳光喝掉了。',
        '喉咙里甜甜的。',
        '杯子里还剩一小半下午。',
        '还剩两口，慢慢来。',
        '最后一口，是蜂蜜味的。'
      ]
    }
  };

  const FX_COLORS = {
    warm: { drop: '#fff1d0', star: '#ffe2a0', star2: '#fff8ea' },
    sparkling: { drop: '#e8fcff', star: '#c7f2fb', star2: '#ffffff' },
    lemon: { drop: '#ffe284', star: '#ffd666', star2: '#fff8e1' }
  };

  const ICE = [
    { x: 292, dy: 50, rot: -14, wob: -1.05, sc: 0.96 },
    { x: 351, dy: 86, rot: 16, wob: 1.0, sc: 0.9 },
    { x: 318, dy: 138, rot: -4, wob: 0.85, sc: 0.86 }
  ];
  const LEMON = [
    { x: 348, dy: 44, r: 37, rot: 12, sc: 1, dir: 1 },
    { x: 290, dy: 116, r: 29, rot: -18, sc: 1, dir: -1 }
  ];
  const GULP_BUBBLES = [0.16, 0.34, 0.52, 0.7];

  let els = {};
  let state = null;
  let bubbles = [];
  let fx = [];
  let opts = {};
  let started = false;
  let lastT = 0;
  let lastStatic = 0;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function isActive() { return !!els.room && !els.room.hidden; }

  function innerHalf(y) {
    if (y <= 584) return 112 - (y - 152) * 0.0826;
    const t = clamp((y - 584) / 32, 0, 1);
    return 76 - 44 * t * t;
  }

  function init(o) {
    opts = o || {};
    els = {
      room: document.getElementById('room-sip'),
      stage: document.getElementById('sip-stage'),
      glassWrap: document.getElementById('glass-wrap'),
      counterNow: document.getElementById('counter-now'),
      counterTotal: document.getElementById('counter-total'),
      stageChipText: document.getElementById('stage-chip-text'),
      captionText: document.getElementById('caption-text'),
      emptyStamp: document.getElementById('empty-stamp'),
      sipPanel: document.getElementById('sip-panel'),
      sipNormal: document.getElementById('sip-normal'),
      sipFinish: document.getElementById('sip-finish'),
      finishHand: document.getElementById('finish-hand'),
      finishText: document.getElementById('finish-text'),
      sipDots: document.getElementById('sip-dots'),
      sipProgressText: document.getElementById('sip-progress-text'),
      sipBtn: document.getElementById('sip-btn'),
      refillBtn: document.getElementById('refill-btn'),
      gotoGaze: document.getElementById('goto-gaze'),
      drinkDesc: document.getElementById('drink-desc'),
      opts: Array.from(document.querySelectorAll('.drink-opt'))
    };
    if (!els.room) return;

    els.glassWrap.innerHTML = window.YYGlassArt || '';
    els.glassWrap.querySelectorAll('svg').forEach(function (svg) { svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); });

    els.svg = els.glassWrap.querySelector('svg');
    els.glassTilt = document.getElementById('glassTilt');
    els.waterRect = document.getElementById('waterRect');
    els.waterRectGlow = document.getElementById('waterRectGlow');
    els.waterSurface = document.getElementById('waterSurface');
    els.waterSurfaceBack = document.getElementById('waterSurfaceBack');
    els.waterWave = document.getElementById('waterWave');
    els.lemonLayer = document.getElementById('lemonLayer');
    els.iceLayer = document.getElementById('iceLayer');
    els.iceCubes = Array.from(document.querySelectorAll('.ice-cube'));
    els.bubblesLayer = document.getElementById('bubblesLayer');
    els.strawSlugs = document.getElementById('strawSlugs');
    els.fxLayer = document.getElementById('fxLayer');
    els.residualDrops = document.getElementById('residualDrops');
    els.condensation = document.getElementById('condensation');

    buildLayers();
    bindEvents();

    state = {
      drink: 'warm', taken: 0, busy: false, done: false, doneShown: false,
      levelY: FULL_Y, slosh: 1, sloshAt: -9999, tilt: 0, sipT: 0,
      waterAnim: null, runId: 0, captionToken: 0, captionTimer: null, descToken: 0, descTimer: null,
      sipBubbleAcc: 0, fizzAcc: 0, tiltAnim: null, finishTimer: null
    };
    started = true;

    applyDrink('warm', { instant: true });
    renderWater(performance.now(), 0.016, true);
    requestAnimationFrame(frame);
  }

  function buildLayers() {
    els.strawSlugs.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '4.4');
      c.setAttribute('fill', 'rgba(255,255,255,.86)');
      c.setAttribute('opacity', '0');
      els.strawSlugs.appendChild(c);
    }
    els.strawSlugEls = Array.from(els.strawSlugs.children);

    if (els.lemonLayer) {
      const pal = { rind: '#e8bd32', edge: '#c6951c', pith: '#fff8e4', flesh: '#ffe27c', seg: '#e3b238' };
      let html = '';
      LEMON.forEach(function (l, i) {
        html += '<g class="lemon-slice" data-i="' + i + '">' + window.YYKit.citrusSlice(l.r, pal) + '</g>';
      });
      els.lemonLayer.innerHTML = html;
      els.lemonEls = Array.from(els.lemonLayer.children);
    }
    els.bubblesLayer.innerHTML = '';
    els.fxLayer.innerHTML = '';
  }

  function bindEvents() {
    els.glassWrap.addEventListener('click', sipNow);
    els.glassWrap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        if (!e.repeat) sipNow();
      }
    });
    els.sipBtn.addEventListener('click', sipNow);
    els.refillBtn.addEventListener('click', function () { refillNow(true); });
    els.gotoGaze.addEventListener('click', function () {
      if (typeof opts.onGoGaze === 'function') opts.onGoGaze();
    });
    els.opts.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        const id = btn.dataset.drink;
        if (!DRINKS[id] || id === state.drink) return;
        applyDrink(id, { sound: true, pulse: true, swapDesc: true });
      });
      btn.addEventListener('keydown', function (e) {
        if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
        e.preventDefault();
        const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
        const next = els.opts[(i + dir + els.opts.length) % els.opts.length];
        next.focus();
        if (next.dataset.drink !== state.drink) applyDrink(next.dataset.drink, { sound: true, pulse: true, swapDesc: true });
      });
    });
  }

  /* ---------------- drink & progress ---------------- */

  function applyDrink(id, o) {
    o = o || {};
    const d = DRINKS[id];
    if (!d) return;
    const now = performance.now();
    state.runId++;
    clearTimeout(state.finishTimer);
    if (state.tiltAnim) { try { state.tiltAnim.cancel(); } catch (e) {} state.tiltAnim = null; }
    state.drink = id;
    state.taken = 0;
    state.busy = false;
    state.done = false;
    state.doneShown = false;
    state.waterAnim = null;
    state.levelY = FULL_Y;
    state.slosh = 0;
    state.tilt = 0;
    state.sipT = 0;
    state.sipBubbleAcc = 0;
    state.fizzAcc = 0;

    els.room.dataset.drink = id;
    els.stage.dataset.drink = id;
    els.opts.forEach(function (b) {
      const on = b.dataset.drink === id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });

    els.sipPanel.classList.remove('is-done');
    els.sipNormal.hidden = false;
    els.sipFinish.hidden = true;
    els.emptyStamp.classList.remove('is-on');
    if (els.residualDrops) els.residualDrops.style.opacity = '0';
    if (els.glassTilt) els.glassTilt.style.opacity = '';

    els.stageChipText.textContent = d.name + ' · ' + d.total + ' 口';
    els.counterTotal.textContent = '/ ' + d.total + ' 口';
    if (o.swapDesc) swapDesc(d.desc); else els.drinkDesc.textContent = d.desc;
    buildDots(d.total);
    updateProgress(false);
    setCaption(d.captions[0], true);
    els.glassWrap.setAttribute('aria-label', '点一下，喝一口' + d.name + '，这一杯共 ' + d.total + ' 口');

    clearFx();
    if (o.sound) {
      if (window.YYAudio && window.YYAudio.ensure) window.YYAudio.ensure();
      if (window.YYAudio && window.YYAudio.switchDrink) window.YYAudio.switchDrink();
    }
    if (o.pulse && !reduceMotion && els.glassTilt && els.glassTilt.animate) {
      els.glassTilt.animate([
        { opacity: 0.4, transform: 'translateY(-8px) scale(0.98)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 440, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    }
    renderWater(now, 0.016, true);
  }

  function buildDots(total) {
    els.sipDots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const s = document.createElement('span');
      s.className = 'pdot';
      els.sipDots.appendChild(s);
    }
  }

  function updateProgress(bump) {
    const d = DRINKS[state.drink];
    els.counterNow.textContent = String(state.taken);
    els.counterTotal.textContent = '/ ' + d.total + ' 口';
    const dots = els.sipDots.children;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('is-done', i < state.taken);
      dots[i].classList.toggle('is-next', i === state.taken && !state.done);
    }
    let txt;
    if (state.done) txt = '喝完了 · 这一杯 ' + d.total + ' 口，一口不剩';
    else if (state.taken === 0) txt = '还没喝 · 这一杯共 ' + d.total + ' 口';
    else if (state.taken === d.total - 1) txt = '还剩最后 1 口 · 马上就空杯了';
    else txt = '还剩 ' + (d.total - state.taken) + ' 口 · 已经喝了 ' + state.taken + ' 口';
    els.sipProgressText.textContent = txt;
    els.glassWrap.dataset.taken = String(state.taken);
    els.glassWrap.dataset.done = state.done ? '1' : '0';
    if (bump && !reduceMotion) {
      els.counterNow.classList.remove('is-bump');
      void els.counterNow.offsetWidth;
      els.counterNow.classList.add('is-bump');
    }
  }

  function setCaption(text, instant) {
    state.captionToken++;
    const token = state.captionToken;
    clearTimeout(state.captionTimer);
    if (instant || reduceMotion) {
      els.captionText.textContent = text;
      els.captionText.classList.remove('is-swapping');
      return;
    }
    els.captionText.classList.add('is-swapping');
    state.captionTimer = setTimeout(function () {
      if (token !== state.captionToken) return;
      els.captionText.textContent = text;
      els.captionText.classList.remove('is-swapping');
    }, 140);
  }

  function swapDesc(text) {
    state.descToken++;
    const token = state.descToken;
    clearTimeout(state.descTimer);
    if (reduceMotion) { els.drinkDesc.textContent = text; return; }
    els.drinkDesc.classList.add('is-swapping');
    state.descTimer = setTimeout(function () {
      if (token !== state.descToken) return;
      els.drinkDesc.textContent = text;
      els.drinkDesc.classList.remove('is-swapping');
    }, 160);
  }

  /* ---------------- actions ---------------- */

  function sipNow() {
    if (!started || !isActive()) return;
    if (window.YYAudio && window.YYAudio.ensure) window.YYAudio.ensure();
    if (state.done) { refillNow(true); return; }
    if (state.busy) return;
    const d = DRINKS[state.drink];
    const idx = state.taken + 1;
    const target = FULL_Y + SPAN * (idx / d.total);
    const now = performance.now();

    state.taken = idx;
    state.busy = true;
    state.slosh = 1;
    state.sloshAt = now;
    state.sipBubbleAcc = 0;
    state.waterAnim = {
      from: state.levelY, to: target, start: now + 28,
      dur: reduceMotion ? 430 : 790, phase: 'sip', onDone: onSipDone
    };

    updateProgress(true);
    setCaption(d.captions[Math.min(idx, d.captions.length - 1)], false);
    els.glassWrap.setAttribute('aria-label', state.taken >= d.total ? '最后一口，点一下喝掉' : '点一下，再喝一口，还剩 ' + (d.total - idx) + ' 口');

    playTilt(idx);
    spawnSipFx();
    spawnSipBubbles(now, 5);
    if (els.sipBtn) {
      els.sipBtn.classList.remove('is-sipping');
      void els.sipBtn.offsetWidth;
      els.sipBtn.classList.add('is-sipping');
    }
    if (window.YYAudio && window.YYAudio.playSip) window.YYAudio.playSip(state.drink, idx, d.total);
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
  }

  function onSipDone() {
    const d = DRINKS[state.drink];
    state.busy = false;
    state.sipT = 0;
    if (state.taken >= d.total) {
      state.done = true;
      state.doneShown = false;
      updateProgress(false);
      if (els.residualDrops) els.residualDrops.style.opacity = '1';
      spawnFinishFx();
      const rid = state.runId;
      clearTimeout(state.finishTimer);
      state.finishTimer = setTimeout(function () {
        if (rid === state.runId && state.done && !state.doneShown) showFinishUI();
      }, reduceMotion ? 60 : 230);
    } else {
      updateProgress(false);
    }
  }

  function showFinishUI() {
    if (state.doneShown) return;
    state.doneShown = true;
    const d = DRINKS[state.drink];
    els.sipPanel.classList.add('is-done');
    els.sipNormal.hidden = true;
    els.sipFinish.hidden = false;
    els.finishHand.textContent = d.finishHand;
    els.finishText.textContent = d.finishText;
    els.emptyStamp.classList.add('is-on');
    setCaption(d.finishCaption, true);
    els.glassWrap.setAttribute('aria-label', '杯子空了，点一下再倒一杯');
    els.glassWrap.dataset.finished = '1';
    if (window.YYAudio && window.YYAudio.finishSip) window.YYAudio.finishSip(state.drink);
    if (typeof opts.onFinished === 'function') opts.onFinished(state.drink);
  }

  function refillNow(fromUser) {
    if (!started) return;
    const d = DRINKS[state.drink];
    const now = performance.now();
    state.runId++;
    clearTimeout(state.finishTimer);
    if (state.tiltAnim) { try { state.tiltAnim.cancel(); } catch (e) {} state.tiltAnim = null; }
    state.taken = 0;
    state.busy = false;
    state.done = false;
    state.doneShown = false;
    state.slosh = 0;
    state.sipT = 0;
    state.sloshAt = now;
    els.glassWrap.dataset.finished = '0';
    els.sipPanel.classList.remove('is-done');
    els.sipNormal.hidden = false;
    els.sipFinish.hidden = true;
    els.emptyStamp.classList.remove('is-on');
    if (els.residualDrops) els.residualDrops.style.opacity = '0';
    updateProgress(false);
    setCaption(d.captions[0], true);
    els.glassWrap.setAttribute('aria-label', '点一下，喝一口' + d.name + '，这一杯共 ' + d.total + ' 口');
    clearFx();
    bubbles.forEach(removeBubble);
    bubbles = [];

    state.levelY = fromUser ? EMPTY_Y : FULL_Y;
    state.waterAnim = {
      from: state.levelY, to: FULL_Y, start: now + (fromUser ? 40 : 0),
      dur: reduceMotion ? 320 : 980, phase: 'fill', onDone: onFillDone
    };
    if (fromUser) {
      if (window.YYAudio && window.YYAudio.ensure) window.YYAudio.ensure();
      if (window.YYAudio && window.YYAudio.refill) window.YYAudio.refill(state.drink);
      playRefillTilt();
    }
    renderWater(now, 0.016, true);
  }

  function onFillDone() {
    state.busy = false;
    state.slosh = 0.55;
    state.sloshAt = performance.now();
    spawnFinishFx(0.6);
  }

  /* ---------------- visual effects ---------------- */

  function playTilt(idx) {
    if (reduceMotion || !els.glassTilt || !els.glassTilt.animate) return;
    if (state.tiltAnim) { try { state.tiltAnim.cancel(); } catch (e) {} }
    const dir = idx % 2 === 1 ? 1 : -1;
    state.tiltAnim = els.glassTilt.animate([
      { transform: 'rotate(0deg) translate(0px, 0px)' },
      { transform: 'rotate(' + (dir * 1.15) + 'deg) translate(' + (dir * 3.2) + 'px, -3px)', offset: 0.34 },
      { transform: 'rotate(' + (dir * 0.7) + 'deg) translate(' + (dir * 1.4) + 'px, -1px)', offset: 0.62 },
      { transform: 'rotate(0deg) translate(0px, 0px)' }
    ], { duration: 820, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }

  function playRefillTilt() {
    if (reduceMotion || !els.glassTilt || !els.glassTilt.animate) return;
    if (state.tiltAnim) { try { state.tiltAnim.cancel(); } catch (e) {} }
    state.tiltAnim = els.glassTilt.animate([
      { transform: 'translateY(0px)' },
      { transform: 'translateY(-6px)', offset: 0.3 },
      { transform: 'translateY(0px)', offset: 0.62 },
      { transform: 'translateY(-2px)', offset: 0.82 },
      { transform: 'translateY(0px)' }
    ], { duration: 900, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }

  function clearFx() {
    fx.forEach(function (p) { if (p.el && p.el.parentNode) p.el.parentNode.removeChild(p.el); });
    fx = [];
  }

  function addDrop(x, y, vx, vy, r, color, life) {
    const el = document.createElementNS(NS, 'circle');
    el.setAttribute('r', r.toFixed(1));
    el.setAttribute('fill', color);
    el.setAttribute('stroke', 'rgba(255,255,255,.6)');
    el.setAttribute('stroke-width', '0.8');
    els.fxLayer.appendChild(el);
    fx.push({ el: el, type: 'drop', x: x, y: y, vx: vx, vy: vy, r: r, life: life, age: 0, rot: 0, vr: 0 });
  }

  function addStar(x, y, vx, vy, size, color, life) {
    const el = document.createElementNS(NS, 'path');
    const s = size;
    el.setAttribute('d', 'M0 ' + (-s) + ' Q' + (s * 0.2) + ' ' + (-s * 0.2) + ' ' + s + ' 0 Q' + (s * 0.2) + ' ' + (s * 0.2) + ' 0 ' + s + ' Q' + (-s * 0.2) + ' ' + (s * 0.2) + ' ' + (-s) + ' 0 Q' + (-s * 0.2) + ' ' + (-s * 0.2) + ' 0 ' + (-s) + ' Z');
    el.setAttribute('fill', color);
    els.fxLayer.appendChild(el);
    fx.push({ el: el, type: 'star', x: x, y: y, vx: vx, vy: vy, size: s, life: life, age: 0, rot: Math.random() * 6.28, vr: rand(-2.2, 2.2) });
  }

  function spawnSipFx() {
    const c = FX_COLORS[state.drink];
    for (let i = 0; i < 5; i++) {
      addDrop(rand(378, 396), rand(60, 88), rand(12, 44), rand(-34, 6), rand(2.1, 4.2), c.drop, rand(0.5, 0.78));
    }
    for (let i = 0; i < 3; i++) {
      addDrop(rand(426, 438), rand(148, 172), rand(16, 38), rand(-24, 12), rand(1.8, 3.4), c.drop, rand(0.45, 0.65));
    }
    for (let i = 0; i < 5; i++) {
      const a = rand(-0.5, 0.5) * Math.PI;
      addStar(rand(200, 440), rand(120, 178), rand(-8, 14), rand(-30, -12), rand(5, 8.5), i % 2 ? c.star : c.star2, rand(0.8, 1.2));
    }
  }

  function spawnFinishFx(mult) {
    mult = mult || 1;
    const c = FX_COLORS[state.drink];
    const n = Math.round(8 * mult);
    for (let i = 0; i < n; i++) {
      addStar(rand(190, 450), rand(100, 190), rand(-22, 22), rand(-54, -24), rand(6, 11), i % 3 === 0 ? c.star2 : c.star, rand(1.0, 1.55));
    }
    for (let i = 0; i < 4; i++) {
      addDrop(rand(210, 430), rand(138, 160), rand(-26, 26), rand(-46, -18), rand(2.2, 3.8), c.drop, rand(0.7, 1.0));
    }
  }

  function spawnSipBubbles(now, n) {
    const y0 = Math.min(state.levelY, 560);
    const half = Math.max(26, innerHalf(Math.min(state.levelY + 120, 585)) - 20);
    for (let i = 0; i < n; i++) {
      addBubble({
        baseX: 320 + rand(-half, half),
        y: rand(y0 + 36, 600),
        vy: -rand(46, 92),
        r: rand(2.2, 5.2),
        wob: rand(2, 8),
        wobSpeed: rand(3, 6),
        phase: rand(0, 6.28),
        ttl: rand(1.0, 1.7)
      });
    }
  }

  function addBubble(o) {
    if (bubbles.length >= 48) return;
    const el = document.createElementNS(NS, 'circle');
    el.setAttribute('fill', 'rgba(255,255,255,.14)');
    el.setAttribute('stroke', 'rgba(255,255,255,.7)');
    el.setAttribute('stroke-width', '1.1');
    els.bubblesLayer.appendChild(el);
    bubbles.push({
      el: el, baseX: o.baseX, y: o.y, vy: o.vy, r: o.r, wob: o.wob,
      wobSpeed: o.wobSpeed, phase: o.phase, ttl: o.ttl, age: 0
    });
  }

  function removeBubble(b) {
    if (b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el);
  }

  /* ---------------- per-frame rendering ---------------- */

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.004, (now - (lastT || now)) / 1000));
    lastT = now;
    if (started && isActive()) {
      renderWater(now, dt, false);
      updateFx(dt);
      // ambient fizz for sparkling
      if (state.drink === 'sparkling' && !state.done && !reduceMotion && state.levelY < 588) {
        state.fizzAcc += dt;
        if (state.fizzAcc > 0.17) {
          state.fizzAcc = 0;
          const half = Math.max(20, innerHalf(Math.min(state.levelY + 110, 585)) - 22);
          addBubble({
            baseX: 320 + rand(-half, half), y: rand(590, 604), vy: -rand(30, 64),
            r: rand(1.1, 2.4), wob: rand(1, 4), wobSpeed: rand(3, 6), phase: rand(0, 6.28), ttl: rand(1.4, 2.4)
          });
        }
      }
    }
    requestAnimationFrame(frame);
  }

  function renderWater(now, dt, force) {
    let y = state.levelY;
    let inSip = false;
    let sipT = 0;
    if (state.waterAnim) {
      const a = state.waterAnim;
      const t = clamp((now - a.start) / a.dur, 0, 1);
      const e = easeInOutCubic(t);
      y = lerp(a.from, a.to, e);
      state.levelY = y;
      if (a.phase === 'sip') { inSip = true; sipT = t; state.sipT = t; }
      if (t >= 1) {
        state.levelY = a.to;
        y = a.to;
        state.waterAnim = null;
        state.sipT = 0;
        inSip = false;
        if (a.onDone) a.onDone();
      }
    }
    if (!force && now - lastStatic < 12) {
      // still update DOM at most ~60fps; nothing extra needed
    }

    const surfaceOp = clamp((EMPTY_Y - y - 3) / 44, 0, 1);
    const rx = Math.max(20, innerHalf(Math.min(y, 606)) - 3);
    const since = (now - state.sloshAt) / 1000;
    const env = Math.max(0, state.slosh) * Math.exp(-3.4 * Math.max(0, since));
    const amp = (inSip ? 3.4 * Math.sin(Math.PI * clamp(sipT, 0, 1)) : 1.2) + env * 7.5;
    const dir = state.taken % 2 === 1 ? 1 : -1;
    state.tilt = inSip ? Math.sin(Math.PI * clamp(sipT, 0, 1)) * dir : Math.sin(Math.min(1, Math.max(0, since)) * Math.PI) * env * 0.6 * dir;

    const rectH = Math.max(0, 624 - y);
    const showWater = surfaceOp > 0.02;
    els.waterRect.setAttribute('y', y.toFixed(1));
    els.waterRect.setAttribute('height', rectH.toFixed(1));
    els.waterRect.setAttribute('opacity', showWater ? '1' : '0');
    els.waterRectGlow.setAttribute('y', y.toFixed(1));
    els.waterRectGlow.setAttribute('height', rectH.toFixed(1));
    els.waterRectGlow.setAttribute('opacity', showWater ? '1' : '0');

    const ryS = 10.5 * (0.6 + 0.4 * surfaceOp);
    els.waterSurface.setAttribute('cy', y.toFixed(1));
    els.waterSurface.setAttribute('rx', rx.toFixed(1));
    els.waterSurface.setAttribute('ry', ryS.toFixed(1));
    els.waterSurface.setAttribute('opacity', (0.94 * surfaceOp).toFixed(2));
    els.waterSurfaceBack.setAttribute('cy', y.toFixed(1));
    els.waterSurfaceBack.setAttribute('rx', rx.toFixed(1));
    els.waterSurfaceBack.setAttribute('ry', ryS.toFixed(1));
    els.waterSurfaceBack.setAttribute('opacity', (0.9 * surfaceOp).toFixed(2));

    if (showWater) {
      const N = 22;
      const w = rx * 0.94;
      let d = '';
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const x = 320 - w + 2 * w * u;
        const taper = Math.pow(Math.sin(Math.PI * u), 0.75);
        const wave = Math.sin(u * Math.PI * 3 + now * 0.003 + sipT * 5) * amp * 0.62
          + Math.sin(u * Math.PI * 5.2 - now * 0.0043) * amp * 0.28 + Math.sin(now * 0.0017) * 0.8;
        const edge = state.tilt * (u - 0.5) * 2 * 8;
        const py = y + (wave + edge) * taper;
        d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + py.toFixed(1);
      }
      els.waterWave.setAttribute('d', d);
      els.waterWave.setAttribute('opacity', (0.85 * surfaceOp).toFixed(2));
    } else {
      els.waterWave.setAttribute('d', '');
      els.waterWave.setAttribute('opacity', '0');
    }

    // ice cubes
    const showIce = state.drink === 'sparkling' && showWater;
    els.iceLayer.style.display = showIce ? '' : 'none';
    if (showIce) {
      els.iceCubes.forEach(function (el, i) {
        const cfg = ICE[i];
        const bob = Math.sin(now * 0.0021 + i * 1.9) * 2.2 + env * Math.sin(now * 0.016 + i) * 5;
        const cy = clamp(y + cfg.dy + bob, 330, 590);
        const rot = cfg.rot + cfg.wob * Math.sin(now * 0.0011 + i * 1.3) * 6 + state.tilt * 6;
        el.setAttribute('transform', 'translate(' + cfg.x + ' ' + cy.toFixed(1) + ') rotate(' + rot.toFixed(1) + ') scale(' + cfg.sc + ')');
        el.setAttribute('opacity', clamp(surfaceOp * 1.4, 0, 1).toFixed(2));
      });
    }

    // lemon slices
    const showLemon = state.drink === 'lemon' && showWater;
    els.lemonLayer.style.display = showLemon ? '' : 'none';
    if (showLemon && els.lemonEls) {
      els.lemonEls.forEach(function (el, i) {
        const cfg = LEMON[i];
        const bob = Math.sin(now * 0.0017 + i * 2.1) * 2.6 + env * Math.sin(now * 0.014 + i) * 4;
        const cy = clamp(y + cfg.dy + bob, 320, 590);
        const rot = cfg.rot + now * 0.007 * cfg.dir + Math.sin(now * 0.0012 + i) * 9 + state.tilt * 7;
        el.setAttribute('transform', 'translate(' + cfg.x + ' ' + cy.toFixed(1) + ') rotate(' + rot.toFixed(1) + ')');
        el.setAttribute('opacity', clamp(surfaceOp * 1.5, 0, 1).toFixed(2));
      });
    }

    // straw markers
    els.strawSlugEls.forEach(function (el, i) {
      let op = 0, s = 0;
      if (inSip) {
        const u = sipT * 1.5 - i * 0.14;
        if (u > 0 && u < 1) {
          s = 0.92 - u * 0.86;
          op = Math.sin(Math.PI * u) * 0.95;
        }
      }
      el.setAttribute('cx', (337 + 49 * s).toFixed(1));
      el.setAttribute('cy', (558 - 492 * s).toFixed(1));
      el.setAttribute('opacity', op.toFixed(2));
    });

    // bubbles spawned during the sip animation
    if (inSip && sipT > 0.1 && sipT < 0.86 && dt > 0) {
      state.sipBubbleAcc += dt * 22;
      while (state.sipBubbleAcc >= 1) {
        state.sipBubbleAcc -= 1;
        if (bubbles.length < 44) {
          const half = Math.max(22, innerHalf(Math.min(y + 100, 585)) - 18);
          addBubble({
            baseX: 320 + rand(-half, half), y: rand(Math.min(y + 40, 598), 600),
            vy: -rand(52, 105), r: rand(1.8, 5), wob: rand(1.5, 6), wobSpeed: rand(3, 6.5),
            phase: rand(0, 6.28), ttl: rand(1.0, 1.8)
          });
        }
      }
    }

    // update bubbles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.age += dt;
      b.y += b.vy * dt;
      const x = b.baseX + Math.sin(b.phase + b.age * b.wobSpeed) * b.wob;
      const alive = b.age < b.ttl && b.y > Math.min(state.levelY, 600) + 6 && b.y < 616;
      if (!alive) {
        removeBubble(b);
        bubbles.splice(i, 1);
        continue;
      }
      const edgeFade = clamp((b.y - state.levelY - 6) / 16, 0, 1);
      const ageFade = clamp((b.ttl - b.age) / 0.35, 0, 1);
      b.el.setAttribute('cx', x.toFixed(1));
      b.el.setAttribute('cy', b.y.toFixed(1));
      b.el.setAttribute('r', b.r.toFixed(2));
      b.el.setAttribute('opacity', (edgeFade * ageFade * 0.95).toFixed(2));
    }
  }

  function updateFx(dt) {
    for (let i = fx.length - 1; i >= 0; i--) {
      const p = fx[i];
      p.age += dt;
      if (p.age >= p.life) {
        if (p.el && p.el.parentNode) p.el.parentNode.removeChild(p.el);
        fx.splice(i, 1);
        continue;
      }
      const q = p.age / p.life;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.type === 'drop') {
        p.vy += 235 * dt;
        p.vx *= (1 - 0.5 * dt);
        const s = 1 - Math.pow(q, 2.4);
        p.el.setAttribute('cx', p.x.toFixed(1));
        p.el.setAttribute('cy', p.y.toFixed(1));
        p.el.setAttribute('r', (p.r * (0.45 + 0.55 * s)).toFixed(2));
        p.el.setAttribute('opacity', (Math.min(1, q * 12) * (1 - Math.pow(q, 3))).toFixed(2));
      } else {
        p.rot += p.vr * dt;
        p.vx *= (1 - 0.4 * dt);
        const sc = q < 0.28 ? (0.35 + (q / 0.28) * 0.8) : (1.15 - ((q - 0.28) / 0.72) * 0.65);
        p.el.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + (p.rot * 57.2958).toFixed(1) + ') scale(' + sc.toFixed(2) + ')');
        p.el.setAttribute('opacity', Math.sin(Math.PI * Math.min(1, q * 1.03)).toFixed(2));
      }
    }
  }

  window.YYSip = {
    init: init,
    enter: function () { if (started) renderWater(performance.now(), 0.016, true); },
    leave: function () { if (state && state.tiltAnim) { try { state.tiltAnim.cancel(); } catch (e) {} state.tiltAnim = null; } if (els.glassTilt) els.glassTilt.style.transform = ''; },
    sip: sipNow,
    refill: function () { refillNow(true); },
    setDrink: function (id) { if (DRINKS[id]) applyDrink(id, { sound: true, pulse: true, swapDesc: true }); },
    getState: function () {
      if (!state) return null;
      return { drink: state.drink, taken: state.taken, done: state.done, busy: state.busy, levelY: state.levelY, total: DRINKS[state.drink].total };
    }
  };
})();

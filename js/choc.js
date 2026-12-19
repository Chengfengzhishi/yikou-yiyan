(function () {
  'use strict';

  const FLAVORS = {
    classic: {
      id: 'classic',
      name: '普通巧克力',
      total: 6,
      chip: '经典牛奶 · 6 块',
      desc: '普通巧克力 · 牛奶巧克力，顺滑、奶香足，最经典的那一块。',
      readyCaption: '拆开了。挑一块最顺眼的，咬下去。',
      finishHand: '吃光啦。',
      finishText: '普普通通的一块巧克力，也能让人开心好一会儿。',
      finishCaption: '最后一口，奶香还在嘴里。',
      captions: [
        '先拆开包装，听听那一声脆响。',
        '咔嚓——是牛奶巧克力化开的声音。',
        '这一块边缘有点圆，像被谁偷偷舔过。',
        '别急着咽，让它在舌尖多待一会儿。',
        '可可的香气，慢慢漫上来了。',
        '还剩两块。要不要留一块给待会儿的自己？',
        '最后一口，奶香还在嘴里。'
      ],
      sfxWords: ['咔嚓', '咔滋', '嗯——', '化开了', '好香', '最后一口'],
      crumbs: ['#8a532c', '#b3723c', '#f0d6a8', '#5f3518'],
      confetti: ['#f4d27a', '#e8b06a', '#f6e3c4', '#b06a2c', '#d9562f']
    },
    strawberry: {
      id: 'strawberry',
      name: '草莓味儿巧克力',
      total: 6,
      chip: '草莓奶油 · 6 块',
      desc: '草莓味儿巧克力 · 粉色草莓巧克力裹着草莓酱和冻干草莓粒，酸酸甜甜。',
      readyCaption: '拆开了。粉粉的一块，连空气都变甜了。',
      finishHand: '吃完啦。',
      finishText: '草莓味的小甜，连心情都变成粉色了。',
      finishCaption: '最后一口，连心情都变成粉色了。',
      captions: [
        '粉色的包装，像一颗熟透的草莓。',
        '咔嚓——草莓酱在嘴里轻轻爆开。',
        '酸酸甜甜的，像咬到了春天的尖儿。',
        '白色的奶油纹，在舌尖上慢慢化了。',
        '冻干草莓粒，咯吱咯吱的。',
        '还剩两块。粉色果然会让人心情变好。',
        '最后一口，连心情都变成粉色了。'
      ],
      sfxWords: ['咔嚓', '啵', '酸酸甜甜', '咯吱', '化开了', '最后一口'],
      crumbs: ['#e0607c', '#f4a6b4', '#fff0e4', '#c53d5c'],
      confetti: ['#ffc2cf', '#f08aa0', '#fff0e4', '#d85c78', '#b83a5c']
    },
    dubai: {
      id: 'dubai',
      name: '迪拜巧克力',
      total: 4,
      chip: '开心果酱 · 4 块',
      desc: '迪拜巧克力 · 厚厚的牛奶巧克力里，塞满开心果酱和脆脆的面丝，一口就“咔滋”。',
      readyCaption: '拆开了。厚厚的巧克力里，塞满了开心果酱。',
      finishHand: '一点没剩。',
      finishText: '开心果酱和脆脆面丝，原来真的会让人上头。',
      finishCaption: '一点没剩。开心果酱的香气还赖在嘴里不走。',
      captions: [
        '绿色的包装，里面藏着很厚的心意。',
        '咔滋——开心果酱和脆脆面丝一起断开了。',
        '面丝脆脆的，酱又香又浓，像把迪拜装进了嘴里。',
        '还剩最后一块。上面沾了好多开心果碎。',
        '一点没剩。开心果酱的香气还赖在嘴里不走。'
      ],
      sfxWords: ['咔滋', '拉丝了', '开心果酱!', '最后一口'],
      crumbs: ['#8fa64a', '#6f873a', '#e8efc0', '#9c6a32', '#f0d78a'],
      confetti: ['#c3d67c', '#8fa64a', '#f0d78a', '#e8efc0', '#b06a2c']
    }
  };

  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reduceMq.matches;
  reduceMq.addEventListener('change', function (e) { reduceMotion = e.matches; });

  const S = {
    flavor: 'classic',
    phase: 'wrapped',
    busy: false,
    eaten: 0,
    bites: 0,
    entered: false,
    runId: 0
  };

  const timers = new Set();
  let els = {};
  let options = [];
  let dots = [];
  let opts = {};
  let inited = false;

  function cfg() { return FLAVORS[S.flavor]; }

  function later(fn, ms) {
    const id = setTimeout(function () {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers.clear();
  }

  function sfx(name) {
    if (!window.YYAudio) return;
    if (window.YYAudio.ensure) window.YYAudio.ensure();
    const fn = window.YYAudio[name];
    if (typeof fn === 'function') {
      fn.apply(window.YYAudio, Array.prototype.slice.call(arguments, 1));
    }
  }

  function setSwappedText(el, text, cls, instant, delay) {
    if (!el) return;
    const token = (el._swapToken || 0) + 1;
    el._swapToken = token;
    if (instant) {
      el.classList.remove(cls);
      el.textContent = text;
      return;
    }
    el.classList.add(cls);
    later(function () {
      if (el._swapToken !== token) return;
      el.textContent = text;
      el.classList.remove(cls);
    }, delay || 180);
  }

  function setCaption(text, instant) {
    setSwappedText(els.captionText, text, 'is-swapping', instant, 170);
  }

  function setDesc(text, instant) {
    setSwappedText(els.desc, text, 'is-swapping', instant, 180);
  }

  /* ---------------- state -> UI ---------------- */

  function renderDots() {
    const total = cfg().total;
    dots.forEach(function (d, i) {
      d.classList.toggle('is-done', i < S.eaten);
      d.classList.toggle('is-next', S.eaten < total && i === S.eaten && (S.phase === 'ready' || S.phase === 'chewing'));
    });
  }

  function buildDots() {
    const total = cfg().total;
    els.dots.innerHTML = '';
    dots = [];
    for (let i = 0; i < total; i++) {
      const d = document.createElement('span');
      d.className = 'pdot';
      els.dots.appendChild(d);
      dots.push(d);
    }
  }

  function renderProgress() {
    const total = cfg().total;
    let text;
    if (S.phase === 'wrapped') text = '还没拆 · 这一块共 ' + total + ' 块';
    else if (S.phase === 'unwrapping') text = '正在拆开……';
    else if (S.phase === 'finished') text = '吃完了 · 这一块共 ' + total + ' 块';
    else text = '已吃 ' + S.eaten + ' / ' + total + ' 块 · 还剩 ' + (total - S.eaten) + ' 块';
    els.progressText.textContent = text;
  }

  function updateAria() {
    const c = cfg();
    let label;
    if (S.phase === 'wrapped') label = '拆开' + c.name + '的包装';
    else if (S.phase === 'unwrapping') label = '正在拆开包装';
    else if (S.phase === 'finished') label = c.name + '，吃完了';
    else label = c.name + '，已吃 ' + S.eaten + ' 块，共 ' + c.total + ' 块';
    els.barWrap.setAttribute('aria-label', label);
  }

  function bumpCounter() {
    els.counterNow.textContent = String(S.eaten);
    els.counterNow.classList.remove('is-bump');
    void els.counterNow.offsetWidth;
    els.counterNow.classList.add('is-bump');
  }

  function clearFX() {
    if (els.fx) els.fx.innerHTML = '';
  }

  function pulsePrimary() {
    els.primary.classList.remove('is-sipping');
    void els.primary.offsetWidth;
    els.primary.classList.add('is-sipping');
  }

  function buildBar() {
    clearFX();
    if (els.barWrap._anim) { try { els.barWrap._anim.cancel(); } catch (e) {} els.barWrap._anim = null; }
    const c = cfg();
    S.phase = 'wrapped';
    S.busy = false;
    S.eaten = 0;
    S.bites = 0;
    els.stage.dataset.phase = 'wrapped';
    els.stage.dataset.hint = 'off';
    els.barWrap.innerHTML = window.YYChocArt.getBar(c.id);
    els.stamp.classList.remove('is-on');
    els.panel.classList.remove('is-done');
    els.finish.hidden = true;
    els.normal.hidden = false;
    els.primaryLabel.textContent = '拆开包装';
    els.primary.classList.remove('is-sipping');
    els.counterNow.textContent = '0';
    els.counterNow.classList.remove('is-bump');
    buildDots();
    setCaption(c.captions[0], true);
    renderDots();
    renderProgress();
    updateAria();
  }

  function applyFlavor(instant) {
    const c = cfg();
    els.room.dataset.flavor = c.id;
    els.stage.dataset.flavor = c.id;
    options.forEach(function (o) {
      const active = o.dataset.flavor === c.id;
      o.classList.toggle('is-active', active);
      o.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    els.chipText.textContent = c.chip;
    els.counterTotal.textContent = '/ ' + c.total + ' 块';
    els.finishHand.textContent = c.finishHand;
    els.finishText.textContent = c.finishText;
    setDesc(c.desc, instant);
    buildBar();
  }

  /* ---------------- effects ---------------- */

  function spawnSfx(text, x, y) {
    const stageRect = els.stage.getBoundingClientRect();
    const el = document.createElement('span');
    el.className = 'choc-sfx';
    el.textContent = text;
    const jx = (Math.random() * 26 - 13);
    el.style.left = Math.min(Math.max(x + jx, 64), Math.max(64, stageRect.width - 64)) + 'px';
    el.style.top = Math.max(70, y) + 'px';
    els.fx.appendChild(el);
    later(function () { el.remove(); }, 1250);
  }

  function spawnCrumbs(x, y, palette, count) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('i');
      el.className = 'choc-crumb';
      const ang = Math.random() * Math.PI * 2;
      const dist = 38 + Math.random() * 78;
      el.style.left = (x - 4) + 'px';
      el.style.top = (y - 4) + 'px';
      el.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      el.style.setProperty('--dy', (Math.sin(ang) * dist * 0.72 + 42).toFixed(1) + 'px');
      el.style.setProperty('--rot', (Math.random() * 540 - 270).toFixed(0) + 'deg');
      el.style.setProperty('--sz', (4 + Math.random() * 6).toFixed(1) + 'px');
      el.style.setProperty('--dur', (0.62 + Math.random() * 0.3).toFixed(2) + 's');
      el.style.setProperty('--delay', (Math.random() * 0.05).toFixed(2) + 's');
      el.style.setProperty('--col', palette[Math.floor(Math.random() * palette.length)]);
      els.fx.appendChild(el);
      later(function () { el.remove(); }, 1150);
    }
  }

  function spawnConfetti(palette) {
    const w = els.stage.clientWidth;
    const h = els.stage.clientHeight;
    for (let i = 0; i < 30; i++) {
      const el = document.createElement('i');
      el.className = 'choc-confetti';
      const round = i % 4 === 0;
      const dur = 1.15 + Math.random() * 0.65;
      const delay = Math.random() * 0.18;
      el.style.setProperty('--w', (round ? 7 : 6 + Math.random() * 6).toFixed(1) + 'px');
      el.style.setProperty('--h', (round ? 7 : 10 + Math.random() * 9).toFixed(1) + 'px');
      el.style.borderRadius = round ? '50%' : '2px';
      el.style.setProperty('--dx', (Math.random() * 2 - 1) * w * 0.4 + 'px');
      el.style.setProperty('--dy', (h * (0.16 + Math.random() * 0.42)) + 'px');
      el.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      el.style.setProperty('--dur', dur.toFixed(2) + 's');
      el.style.setProperty('--delay', delay.toFixed(2) + 's');
      el.style.setProperty('--col', palette[i % palette.length]);
      els.fx.appendChild(el);
      later(function () { el.remove(); }, (dur + delay + 0.25) * 1000);
    }
  }

  /* ---------------- game flow ---------------- */

  function nextIndex() {
    const total = cfg().total;
    for (let i = 0; i < total; i++) {
      const piece = els.barWrap.querySelector('.choc-piece[data-piece="' + i + '"]');
      if (piece && !piece.classList.contains('is-eaten') && !piece.classList.contains('is-leaving')) return i;
    }
    return null;
  }

  function unwrap() {
    if (S.phase !== 'wrapped' || S.busy) return;
    const rid = S.runId;
    S.busy = true;
    S.phase = 'unwrapping';
    els.stage.dataset.phase = 'unwrapping';
    els.stage.dataset.hint = 'off';
    els.primaryLabel.textContent = '拆开中…';
    pulsePrimary();
    renderDots();
    renderProgress();
    updateAria();
    sfx('chocUnwrap', S.flavor);
    const wait = reduceMotion ? 160 : 680;
    later(function () {
      if (rid !== S.runId || S.phase !== 'unwrapping') return;
      els.primary.classList.remove('is-sipping');
      S.busy = false;
      S.phase = 'ready';
      els.stage.dataset.phase = 'ready';
      els.stage.dataset.hint = S.bites === 0 ? 'on' : 'off';
      els.primaryLabel.textContent = '咬一口';
      setCaption(cfg().readyCaption, false);
      renderDots();
      renderProgress();
      updateAria();
    }, wait);
  }

  function bite(idx) {
    if (S.phase !== 'ready' || S.busy) return;
    const c = cfg();
    const total = c.total;
    if (idx == null) {
      idx = nextIndex();
      if (idx == null) return;
    }
    const piece = els.barWrap.querySelector('.choc-piece[data-piece="' + idx + '"]');
    if (!piece || piece.classList.contains('is-eaten') || piece.classList.contains('is-leaving')) return;

    const rid = S.runId;
    const sr = els.stage.getBoundingClientRect();
    const pr = piece.getBoundingClientRect();
    let px = pr.left + pr.width / 2 - sr.left;
    let py = pr.top + pr.height / 2 - sr.top;
    px = Math.min(Math.max(px, 54), Math.max(54, sr.width - 54));
    py = Math.max(py, 80);

    S.busy = true;
    S.phase = 'chewing';
    els.stage.dataset.phase = 'chewing';
    els.stage.dataset.hint = 'off';
    S.eaten += 1;
    S.bites += 1;
    const step = S.eaten;

    piece.classList.add('is-leaving');
    if (!reduceMotion && piece.animate) {
      try {
        const anim = piece.animate([
          { transform: 'translate(0px, 0px) rotate(0deg) scale(1)', opacity: 1 },
          { transform: 'translate(0px, -14px) rotate(-2deg) scale(1.035)', opacity: 1, offset: 0.38 },
          { transform: 'translate(0px, -54px) rotate(-8deg) scale(0.56)', opacity: 0 }
        ], { duration: 620, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' });
        els.barWrap._anim = anim;
        later(function () {
          if (els.barWrap._anim === anim) els.barWrap._anim = null;
          try { anim.cancel(); } catch (e) {}
        }, 650);
      } catch (e) {}
    }
    later(function () {
      if (rid !== S.runId) return;
      piece.classList.add('is-eaten');
      piece.classList.remove('is-leaving');
    }, reduceMotion ? 130 : 560);

    const residue = els.barWrap.querySelector('.choc-residue[data-residue="' + idx + '"]');
    if (residue) {
      later(function () {
        if (rid === S.runId) residue.classList.add('is-shown');
      }, reduceMotion ? 80 : 260);
    }

    bumpCounter();
    setCaption(step >= total ? c.finishCaption : c.captions[step], false);
    renderDots();
    renderProgress();
    updateAria();
    sfx('chocBite', S.flavor, step, total);
    if (!reduceMotion) {
      spawnCrumbs(px, py, c.crumbs, 10);
      spawnSfx(c.sfxWords[(step - 1) % c.sfxWords.length], px, py - 8);
    }
    pulsePrimary();

    const settle = reduceMotion ? 280 : 780;
    later(function () {
      if (rid !== S.runId) return;
      if (step >= total) showFinish();
      else finishBite();
    }, settle);
  }

  function finishBite() {
    S.busy = false;
    S.phase = 'ready';
    els.stage.dataset.phase = 'ready';
    els.primary.classList.remove('is-sipping');
    renderDots();
    renderProgress();
    updateAria();
  }

  function showFinish() {
    const c = cfg();
    S.busy = false;
    S.phase = 'finished';
    els.stage.dataset.phase = 'finished';
    els.stage.dataset.hint = 'off';
    els.primary.classList.remove('is-sipping');
    els.stamp.classList.add('is-on');
    els.panel.classList.add('is-done');
    els.normal.hidden = true;
    els.finish.hidden = false;
    renderDots();
    renderProgress();
    updateAria();
    sfx('chocFinish', S.flavor);
    if (!reduceMotion) spawnConfetti(c.confetti);
    if (opts.onFinished) opts.onFinished(S.flavor);
    try { els.refill.focus({ preventScroll: true }); } catch (e) { els.refill.focus(); }
  }

  function primary() {
    if (S.busy) return;
    if (S.phase === 'wrapped') unwrap();
    else if (S.phase === 'ready') {
      const i = nextIndex();
      if (i != null) bite(i);
    }
  }

  function refillNow() {
    clearTimers();
    S.runId += 1;
    sfx('chocRewrap', S.flavor);
    buildBar();
    try { els.primary.focus({ preventScroll: true }); } catch (e) { els.primary.focus(); }
  }

  function setFlavor(id) {
    if (!FLAVORS[id] || id === S.flavor) return;
    clearTimers();
    S.runId += 1;
    S.flavor = id;
    applyFlavor(false);
    sfx('chocSwitch', id);
  }

  /* ---------------- init ---------------- */

  function init(o) {
    if (inited) return;
    inited = true;
    opts = o || {};
    els = {
      room: document.getElementById('room-choc'),
      stage: document.getElementById('choc-stage'),
      scene: document.getElementById('choc-scene'),
      barWrap: document.getElementById('choc-bar-wrap'),
      fx: document.getElementById('choc-fx'),
      chipText: document.getElementById('choc-chip-text'),
      counterNow: document.getElementById('choc-counter-now'),
      counterTotal: document.getElementById('choc-counter-total'),
      captionText: document.getElementById('choc-caption-text'),
      stamp: document.getElementById('choc-stamp'),
      hint: document.getElementById('choc-tap-hint'),
      dots: document.getElementById('choc-dots'),
      progressText: document.getElementById('choc-progress-text'),
      primary: document.getElementById('choc-primary'),
      primaryLabel: document.getElementById('choc-primary-label'),
      normal: document.getElementById('choc-normal'),
      panel: document.getElementById('choc-panel'),
      finish: document.getElementById('choc-finish'),
      finishHand: document.getElementById('choc-finish-hand'),
      finishText: document.getElementById('choc-finish-text'),
      refill: document.getElementById('choc-refill'),
      gotoSip: document.getElementById('choc-goto-sip'),
      desc: document.getElementById('choc-desc')
    };
    if (!els.room || !els.stage || !window.YYChocArt) return;
    els.optionsWrap = els.room.querySelector('.choc-options');
    options = Array.prototype.slice.call(els.room.querySelectorAll('.choc-opt'));

    els.scene.innerHTML = window.YYChocArt.scene;

    els.primary.addEventListener('click', function () { primary(); });

    els.barWrap.addEventListener('click', function (e) {
      if (S.busy) return;
      if (S.phase === 'wrapped') { unwrap(); return; }
      if (S.phase !== 'ready') return;
      const piece = e.target && e.target.closest ? e.target.closest('.choc-piece') : null;
      if (!piece) return;
      if (piece.classList.contains('is-eaten') || piece.classList.contains('is-leaving')) return;
      bite(Number(piece.dataset.piece));
    });

    els.barWrap.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ' && e.code !== 'Space') return;
      e.preventDefault();
      if (e.repeat) return;
      if (S.phase === 'ready') {
        const i = nextIndex();
        if (i != null) bite(i);
      } else {
        primary();
      }
    });

    options.forEach(function (o) {
      o.addEventListener('click', function () {
        if (window.YYAudio && window.YYAudio.ensure) window.YYAudio.ensure();
        setFlavor(o.dataset.flavor);
      });
    });
    if (els.optionsWrap) {
      els.optionsWrap.addEventListener('keydown', function (e) {
        const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        if (keys.indexOf(e.key) < 0) return;
        e.preventDefault();
        const cur = options.indexOf(document.activeElement);
        let next;
        if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = options.length - 1;
        else {
          const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
          next = cur < 0 ? 0 : (cur + dir + options.length) % options.length;
        }
        const target = options[next];
        if (!target) return;
        target.focus();
        setFlavor(target.dataset.flavor);
      });
    }

    els.refill.addEventListener('click', function () { refillNow(); });
    els.gotoSip.addEventListener('click', function () {
      if (opts.onGoSip) opts.onGoSip();
    });

    applyFlavor(true);
  }

  function enter() { S.entered = true; }
  function leave() { S.entered = false; }

  window.YYChoc = {
    init: init,
    enter: enter,
    leave: leave,
    primary: primary,
    setFlavor: setFlavor,
    refill: refillNow,
    getState: function () {
      return {
        flavor: S.flavor,
        phase: S.phase,
        eaten: S.eaten,
        total: cfg().total,
        busy: S.busy,
        entered: S.entered
      };
    }
  };
})();

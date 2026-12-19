(function () {
  const CFG = {
    T: 10.2,
    DECAY: 0.16,
    LINGER: 0.75,
    STAGE_T: [0, 0.12, 0.34, 0.56, 0.78],
    STAGE_DROP: 0.035,
    RING_C: 150.796
  };
  const CAPTIONS = [
    '午后的光，好得让人想多待一会儿。',
    '窗边的灰尘，在光里慢慢飘。',
    '沙发上的猫，尾巴尖动了一下。',
    '光线，好像暗了一点点……是错觉吧。',
    '……刚刚，是不是有什么东西动了一下？'
  ];

  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reduceMq.matches;
  reduceMq.addEventListener('change', function (e) { reduceMotion = e.matches; });

  let els = {}, opts = {}, started = false, isEntered = false;
  const S = {
    mode: 'idle', p: 0, stage: 0, timeLight: 0, finalTime: 0,
    hover: false, pointerInFrame: false, holding: false, holdId: null, holdWarm: false,
    kbd: false, lastMouse: null, modalOpen: false,
    linger: 0, runId: 0, capToken: 0, capTimer: 0, finaleTimer: 0, cleanupTimer: 0,
    lastPct: -1, lastStagePct: -1, tensionAt: 0, lastTensionP: -1, lastT: 0, gentleAtTrigger: false
  };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function getGentle() { return typeof opts.getGentle === 'function' ? !!opts.getGentle() : false; }

  function init(o) {
    opts = o || {};
    els = {
      wrap: document.getElementById('gaze-wrap'),
      frame: document.getElementById('art-frame'),
      canvas: document.getElementById('art-canvas'),
      intro: document.getElementById('art-intro'),
      startBtn: document.getElementById('gaze-start'),
      live: document.getElementById('art-live'),
      caption: document.getElementById('gaze-caption'),
      hint: document.getElementById('gaze-hint'),
      endingCard: document.getElementById('ending-card'),
      endingStat: document.getElementById('ending-stat'),
      endingSip: document.getElementById('ending-sip'),
      endingAgain: document.getElementById('ending-again'),
      endingSave: document.getElementById('ending-save'),
      pct: document.getElementById('gaze-pct'),
      meterTrack: document.getElementById('gaze-meter-track'),
      meter: document.getElementById('gaze-meter'),
      gentleToggle: document.getElementById('gentle-toggle'),
      resetBtn: document.getElementById('gaze-reset'),
      ring: document.getElementById('gaze-ring'),
      ringFill: document.getElementById('ring-fill'),
      reveal: document.getElementById('reveal'),
      revealArt: document.getElementById('reveal-art')
    };
    if (!els.frame) return;

    els.canvas.innerHTML = window.YYRoomArt || '';
    els.revealArt.innerHTML = window.YYFinaleArt || '';

    const touchLike = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (els.hint) els.hint.textContent = touchLike ? '按住画面里的亮处 · 松手就会慢下来' : '鼠标停在亮处 · 也可以按住空格';

    bindEvents();
    started = true;
    updateHud(true);
    requestAnimationFrame(loop);
  }

  function bindEvents() {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('blur', clearInput);
    document.documentElement.addEventListener('mouseleave', function () {
      S.hover = false; S.pointerInFrame = false;
      if (S.mode === 'running' && !S.holding) setRingOn(false);
    });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    els.frame.addEventListener('pointerdown', onFramePointerDown);

    els.startBtn.addEventListener('click', function () {
      if (!isEntered) return;
      startRun(false);
    });
    els.endingAgain.addEventListener('click', function () { startRun(true); });
    els.endingSip.addEventListener('click', function () {
      if (typeof opts.onGoSip === 'function') opts.onGoSip();
    });
    els.endingSave.addEventListener('click', function () {
      if (typeof opts.onSaveOriginal === 'function') opts.onSaveOriginal();
    });
    els.resetBtn.addEventListener('click', function () {
      resetToReady(true);
    });
  }

  /* ---------------- geometry ---------------- */

  function getRect() { return els.frame.getBoundingClientRect(); }

  function toViewBox(clientX, clientY, rect) {
    const s = Math.max(rect.width / 1600, rect.height / 1000);
    const visW = rect.width / s, visH = rect.height / s;
    return {
      x: (clientX - rect.left) / s + (1600 - visW) / 2,
      y: (clientY - rect.top) / s + (1000 - visH) / 2
    };
  }

  function inDoorZone(vx, vy) {
    return vx > 1342 && vx < 1600 && vy > 124 && vy < 878;
  }

  function insideRect(clientX, clientY, rect) {
    return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
  }

  function inLight(clientX, clientY, rect) {
    if (!insideRect(clientX, clientY, rect)) return false;
    const v = toViewBox(clientX, clientY, rect);
    return !inDoorZone(v.x, v.y);
  }

  /* ---------------- input ---------------- */

  function clearInput() {
    S.hover = false;
    S.holding = false;
    S.holdId = null;
    S.holdWarm = false;
    S.kbd = false;
    S.pointerInFrame = false;
    setRingOn(false);
    setRingPeek(false);
  }

  function onKeyDown(e) {
    if (!isEntered || S.mode !== 'running') return;
    if (e.code !== 'Space' && e.key !== ' ') return;
    const t = e.target;
    if (t && t.closest && t.closest('button, a, input, textarea, select, [role="button"], [contenteditable="true"]')) return;
    e.preventDefault();
    if (!e.repeat) S.kbd = true;
  }

  function onKeyUp(e) {
    if (e.code === 'Space' || e.key === ' ') S.kbd = false;
  }

  function onPointerMove(e) {
    S.lastMouse = { x: e.clientX, y: e.clientY, type: e.pointerType || 'mouse', t: performance.now() };
    if (!isEntered || S.mode !== 'running') return;
    if (e.pointerType === 'touch') {
      if (S.holding && e.pointerId === S.holdId) updateHold(e.clientX, e.clientY);
      return;
    }
    updateMouse(e.clientX, e.clientY);
  }

  function updateMouse(clientX, clientY) {
    const rect = getRect();
    if (!insideRect(clientX, clientY, rect)) {
      S.pointerInFrame = false;
      S.hover = false;
      if (!S.holding) { setRingOn(false); setRingPeek(false); }
      return;
    }
    const light = inLight(clientX, clientY, rect);
    S.pointerInFrame = true;
    S.hover = light;
    if (!S.holding || S.holdId === null) {
      setRingPos(clientX, clientY);
      setRingOn(true);
      setRingPeek(!light);
    }
  }

  function onFramePointerDown(e) {
    if (!isEntered || S.mode !== 'running') return;
    const t = e.target;
    if (t && t.closest && t.closest('button, a, input, label, select, textarea')) return;
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      updateMouse(e.clientX, e.clientY);
      return;
    }
    if (S.holding) return;
    S.holding = true;
    S.holdId = e.pointerId;
    try { els.frame.setPointerCapture(e.pointerId); } catch (err) {}
    updateHold(e.clientX, e.clientY);
  }

  function updateHold(clientX, clientY) {
    const rect = getRect();
    if (!insideRect(clientX, clientY, rect)) {
      S.holdWarm = false;
      setRingOn(false);
      setRingPeek(false);
      return;
    }
    const light = inLight(clientX, clientY, rect);
    S.holdWarm = light;
    setRingPos(clientX, clientY);
    setRingOn(true);
    setRingPeek(!light);
  }

  function onPointerUp(e) {
    if (e.pointerId === S.holdId) {
      S.holding = false;
      S.holdId = null;
      S.holdWarm = false;
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        setRingOn(false);
        setRingPeek(false);
      }
    }
  }

  function setRingOn(on) { els.ring.classList.toggle('is-on', !!on); }
  function setRingPeek(on) { els.ring.classList.toggle('is-peeking', !!on); }
  function setRingPos(x, y) {
    els.ring.style.transform = 'translate3d(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px, 0)';
  }

  function isWarm() {
    return S.hover || S.kbd || (S.holding && S.holdWarm);
  }

  /* ---------------- state & HUD ---------------- */

  function setStage(st, instant) {
    if (S.stage === st) return;
    S.stage = st;
    els.frame.dataset.stage = String(st);
    setLiveCaption(CAPTIONS[st], instant);
  }

  function setLiveCaption(text, instant) {
    if (!els.caption) return;
    if (els.caption.textContent === text && !els.caption.classList.contains('is-swap')) return;
    S.capToken++;
    const token = S.capToken;
    clearTimeout(S.capTimer);
    if (instant || reduceMotion) {
      els.caption.textContent = text;
      els.caption.classList.remove('is-swap');
      return;
    }
    els.caption.classList.add('is-swap');
    S.capTimer = setTimeout(function () {
      if (token !== S.capToken) return;
      els.caption.textContent = text;
      els.caption.classList.remove('is-swap');
    }, 170);
  }

  function updateHud(force) {
    const pct = Math.round(S.p * 100);
    if (force || pct !== S.lastPct) {
      S.lastPct = pct;
      els.pct.textContent = pct + '%';
      els.meter.style.transform = 'scaleX(' + S.p.toFixed(4) + ')';
      els.meterTrack.setAttribute('aria-valuenow', String(pct));
      els.ringFill.style.strokeDashoffset = (CFG.RING_C * (1 - S.p)).toFixed(2);
    }
  }

  /* ---------------- run lifecycle ---------------- */

  function startRun(fromAgain) {
    if (!started || !isEntered) return;
    if (window.YYAudio && window.YYAudio.ensure) window.YYAudio.ensure();
    if (window.YYAudio && window.YYAudio.enterGaze) window.YYAudio.enterGaze(getGentle());
    if (window.YYAudio && window.YYAudio.gazeStart) window.YYAudio.gazeStart();

    S.runId++;
    clearTimeout(S.capTimer); clearTimeout(S.finaleTimer); clearTimeout(S.cleanupTimer);
    S.mode = 'running';
    S.p = 0; S.stage = 0; S.timeLight = 0; S.finalTime = 0;
    S.linger = 0; S.hover = false; S.holding = false; S.holdId = null; S.holdWarm = false;
    S.kbd = false; S.pointerInFrame = false; S.gentleAtTrigger = false;
    S.lastPct = -1; S.lastTensionP = -1; S.tensionAt = 0; S.capToken++;
    S.lastT = 0;

    els.endingCard.hidden = true;
    els.frame.classList.remove('is-ended');
    els.frame.classList.add('is-running');
    els.intro.classList.add('is-hidden');
    els.intro.setAttribute('inert', '');
    els.resetBtn.hidden = false;
    els.reveal.classList.remove('is-on', 'is-jolt', 'is-gentle', 'is-leaving');
    els.reveal.setAttribute('aria-hidden', 'true');
    els.caption.classList.remove('is-swap');
    els.caption.textContent = CAPTIONS[0];
    els.live.hidden = false;
    els.live.classList.remove('is-on');
    void els.live.offsetWidth;
    els.live.classList.add('is-on');
    els.frame.dataset.stage = '0';
    els.frame.dataset.active = 'true';

    updateHud(true);
    setRingPeek(false);
    setRingOn(false);

    const lm = S.lastMouse;
    if (lm && lm.type !== 'touch' && performance.now() - lm.t < 5000 && isEntered) {
      updateMouse(lm.x, lm.y);
    }

    try { els.frame.focus({ preventScroll: true }); } catch (e) { els.frame.focus(); }
    if (fromAgain && navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} }
  }

  function triggerFinale() {
    if (S.mode !== 'running') return;
    const gentle = getGentle();
    const useJolt = !gentle && !reduceMotion;
    const soft = gentle || reduceMotion;
    S.mode = 'finale';
    S.gentleAtTrigger = gentle;
    S.finalTime = S.timeLight;
    clearInput();
    els.live.classList.remove('is-on');
    els.resetBtn.hidden = true;
    setRingPeek(false);
    setRingOn(false);

    const rid = ++S.runId;
    els.reveal.classList.remove('is-on', 'is-jolt', 'is-gentle', 'is-leaving');
    els.reveal.setAttribute('aria-hidden', 'false');
    void els.reveal.offsetWidth;
    els.reveal.classList.add('is-on');
    els.reveal.classList.add(soft ? 'is-gentle' : 'is-jolt');

    if (window.YYAudio && window.YYAudio.finale) window.YYAudio.finale(soft);
    if (useJolt && navigator.vibrate) { try { navigator.vibrate([26, 46, 34]); } catch (e) {} }

    const holdMs = gentle ? 1700 : (reduceMotion ? 1500 : 1950);
    S.finaleTimer = setTimeout(function () {
      if (rid !== S.runId || S.mode !== 'finale') return;
      beginEnding(rid);
    }, holdMs);
  }

  function beginEnding(rid) {
    S.mode = 'ending';
    S.p = 0;
    S.stage = 0;
    S.hover = false; S.holding = false; S.kbd = false;
    S.linger = 0;
    S.lastPct = 0;

    els.frame.dataset.stage = '0';
    els.frame.dataset.active = 'false';
    els.frame.classList.remove('is-running');
    els.frame.classList.add('is-ended');
    els.live.hidden = true;
    els.live.classList.remove('is-on');
    els.resetBtn.hidden = true;
    setRingOn(false); setRingPeek(false);
    updateHud(true);

    const steps = Math.max(1, Math.round(S.finalTime * 96));
    els.endingStat.textContent = '你在光里停了 ' + S.finalTime.toFixed(1) + ' 秒，它在暗处走了 ' + steps + ' 步。';
    els.endingCard.hidden = false;

    els.reveal.classList.add('is-leaving');
    S.cleanupTimer = setTimeout(function () {
      if (rid !== S.runId || S.mode !== 'ending') return;
      els.reveal.classList.remove('is-on', 'is-jolt', 'is-gentle', 'is-leaving');
      els.reveal.setAttribute('aria-hidden', 'true');
    }, 580);

    if (window.YYAudio && window.YYAudio.resetGaze) window.YYAudio.resetGaze();
    if (window.YYAudio && window.YYAudio.endingChime) window.YYAudio.endingChime();
    if (typeof opts.onFinished === 'function') opts.onFinished();

    try { els.endingCard.focus({ preventScroll: true }); } catch (e) { els.endingCard.focus(); }
  }

  function resetToReady(focusStart) {
    S.runId++;
    clearTimeout(S.capTimer); clearTimeout(S.finaleTimer); clearTimeout(S.cleanupTimer);
    S.mode = 'idle';
    S.p = 0; S.stage = 0; S.timeLight = 0; S.linger = 0;
    S.lastPct = -1;
    clearInput();

    els.reveal.classList.remove('is-on', 'is-jolt', 'is-gentle', 'is-leaving');
    els.reveal.setAttribute('aria-hidden', 'true');
    els.endingCard.hidden = true;
    els.live.hidden = true;
    els.live.classList.remove('is-on');
    els.caption.classList.remove('is-swap');
    els.caption.textContent = CAPTIONS[0];
    els.resetBtn.hidden = true;
    els.frame.classList.remove('is-running', 'is-ended');
    els.frame.dataset.stage = '0';
    els.frame.dataset.active = 'false';
    els.intro.classList.remove('is-hidden');
    els.intro.removeAttribute('inert');
    updateHud(true);

    if (window.YYAudio && window.YYAudio.resetGaze) window.YYAudio.resetGaze();
    if (focusStart) {
      const rid = S.runId;
      setTimeout(function () {
        if (rid !== S.runId || S.mode !== 'idle') return;
        try { els.startBtn.focus({ preventScroll: true }); } catch (e) { els.startBtn.focus(); }
      }, 60);
    }
  }

  /* ---------------- main loop ---------------- */

  function loop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - (S.lastT || now)) / 1000));
    S.lastT = now;
    if (started && isEntered && S.mode === 'running' && !document.hidden && !S.modalOpen) {
      step(dt, now);
    }
    requestAnimationFrame(loop);
  }

  function step(dt, now) {
    const warm = isWarm();
    if (warm) {
      S.linger = 0;
      S.timeLight += dt;
      const mult = S.p < 0.5 ? 1 : (S.p < 0.85 ? 1.15 : 1.35);
      S.p = Math.min(1, S.p + (dt / CFG.T) * mult);
    } else {
      S.linger += dt;
      if (S.linger > CFG.LINGER) S.p = Math.max(0, S.p - CFG.DECAY * dt);
    }

    const prev = S.stage;
    while (S.stage > 0 && S.p < CFG.STAGE_T[S.stage] - CFG.STAGE_DROP) S.stage--;
    while (S.stage < 4 && S.p >= CFG.STAGE_T[S.stage + 1]) S.stage++;
    if (S.stage !== prev) {
      els.frame.dataset.stage = String(S.stage);
      setLiveCaption(CAPTIONS[S.stage], false);
      if (S.stage > prev) {
        if (window.YYAudio && window.YYAudio.playCreak) window.YYAudio.playCreak(S.stage);
        if (S.stage === 4 && navigator.vibrate) { try { navigator.vibrate(14); } catch (e) {} }
      }
    }

    updateHud(false);

    if (window.YYAudio && window.YYAudio.setTension) {
      if (now - S.tensionAt > 120 || Math.abs(S.p - S.lastTensionP) > 0.03) {
        S.tensionAt = now;
        S.lastTensionP = S.p;
        window.YYAudio.setTension(S.p, getGentle());
      }
    }

    if (S.p >= 1) triggerFinale();
  }

  /* ---------------- public API ---------------- */

  window.YYGaze = {
    init: init,
    enter: function () {
      isEntered = true;
      if (S.mode === 'running') {
        els.frame.classList.add('is-running');
        if (window.YYAudio && window.YYAudio.gazeStart) window.YYAudio.gazeStart();
      }
    },
    leave: function () {
      isEntered = false;
      clearInput();
      els.ring.classList.remove('is-on', 'is-peeking');
    },
    pauseForModal: function (open) { S.modalOpen = !!open; if (open) clearInput(); },
    reset: function () { if (isEntered) resetToReady(false); },
    restart: function () { startRun(true); },
    start: function () { startRun(false); },
    getState: function () {
      return {
        mode: S.mode, p: S.p, stage: S.stage, timeLight: S.timeLight,
        entered: isEntered, hover: S.hover, holding: S.holding, holdWarm: S.holdWarm,
        kbd: S.kbd, pct: Math.round(S.p * 100)
      };
    }
  };
})();

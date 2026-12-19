(function () {
  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reduceMq.matches;
  reduceMq.addEventListener('change', function (e) { reduceMotion = e.matches; });

  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) {}
  }

  const els = {
    tabs: document.getElementById('chapter-tabs'),
    tabSlider: document.getElementById('tab-slider'),
    tabSip: document.getElementById('tab-sip'),
    tabGaze: document.getElementById('tab-gaze'),
    tabChoc: document.getElementById('tab-choc'),
    sipRoom: document.getElementById('room-sip'),
    gazeRoom: document.getElementById('room-gaze'),
    chocRoom: document.getElementById('room-choc'),
    soundBtn: document.getElementById('sound-toggle'),
    soundState: document.getElementById('sound-state'),
    brand: document.getElementById('brand-link'),
    frame: document.getElementById('art-frame'),
    intro: document.getElementById('art-intro'),
    live: document.getElementById('art-live'),
    gazeWrap: document.getElementById('gaze-wrap'),
    gazeBar: document.getElementById('gaze-bar'),
    openOriginal: document.getElementById('open-original'),
    gentleToggle: document.getElementById('gentle-toggle'),
    sipBtn: document.getElementById('sip-btn'),
    modal: document.getElementById('art-modal'),
    modalClose: document.querySelector('#art-modal .modal-close')
  };
  const tabs = { sip: els.tabSip, gaze: els.tabGaze, choc: els.tabChoc };
  const rooms = { sip: els.sipRoom, gaze: els.gazeRoom, choc: els.chocRoom };
  const order = ['sip', 'gaze', 'choc'];

  let soundOn = storeGet('yy:sound') !== '0';
  let gentle = storeGet('yy:gentle') === '1';
  const done = {
    sip: storeGet('yy:done:sip') === '1',
    gaze: storeGet('yy:done:gaze') === '1',
    choc: storeGet('yy:done:choc') === '1'
  };
  let activeRoom = 'sip';
  let audioArmed = false;
  let modalOpen = false;
  let lastFocusBeforeModal = null;

  /* ---------------- sound ---------------- */

  function applySoundUI() {
    els.soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    els.soundBtn.setAttribute('aria-label', soundOn ? '声音：开，点击关闭' : '声音：关，点击打开');
    els.soundState.textContent = soundOn ? '开' : '关';
  }

  function armAudio() {
    if (audioArmed) return;
    audioArmed = true;
    if (!window.YYAudio) return;
    window.YYAudio.setEnabled(soundOn);
    if (!soundOn) return;
    if (window.YYAudio.ensure) window.YYAudio.ensure();
    if (activeRoom === 'sip') {
      if (window.YYAudio.enterSip) window.YYAudio.enterSip();
    } else if (activeRoom === 'gaze') {
      if (window.YYAudio.enterGaze) window.YYAudio.enterGaze(gentle);
    } else if (activeRoom === 'choc') {
      if (window.YYAudio.enterChoc) window.YYAudio.enterChoc();
    }
  }

  els.soundBtn.addEventListener('click', function () {
    soundOn = !soundOn;
    storeSet('yy:sound', soundOn ? '1' : '0');
    if (window.YYAudio) {
      window.YYAudio.setEnabled(soundOn);
      if (soundOn) {
        window.YYAudio.ensure();
        if (activeRoom === 'sip' && window.YYAudio.enterSip) window.YYAudio.enterSip();
        else if (activeRoom === 'gaze' && window.YYAudio.enterGaze) window.YYAudio.enterGaze(gentle);
        else if (activeRoom === 'choc' && window.YYAudio.enterChoc) window.YYAudio.enterChoc();
        window.YYAudio.click();
      }
    }
    applySoundUI();
  });

  /* ---------------- done marks ---------------- */

  function applyDoneUI() {
    els.tabSip.classList.toggle('is-done', done.sip);
    els.tabGaze.classList.toggle('is-done', done.gaze);
    if (els.tabChoc) els.tabChoc.classList.toggle('is-done', done.choc);
  }

  function markDone(room) {
    if (!room || done[room]) return;
    done[room] = true;
    storeSet('yy:done:' + room, '1');
    applyDoneUI();
  }

  /* ---------------- tabs & rooms ---------------- */

  function positionSlider() {
    const tab = tabs[activeRoom];
    if (!tab) return;
    els.tabSlider.style.width = tab.offsetWidth + 'px';
    els.tabSlider.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
  }

  function switchRoom(name) {
    if (!tabs[name] || !rooms[name]) return;
    if (name === activeRoom) {
      positionSlider();
      return;
    }
    audioArmed = true;
    activeRoom = name;

    order.forEach(function (r) {
      const on = r === name;
      const t = tabs[r];
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      rooms[r].hidden = !on;
      rooms[r].classList.toggle('is-active', on);
    });
    positionSlider();
    window.scrollTo(0, 0);

    if (name === 'gaze') {
      if (window.YYSip && window.YYSip.leave) window.YYSip.leave();
      if (window.YYChoc && window.YYChoc.leave) window.YYChoc.leave();
      if (window.YYGaze && window.YYGaze.enter) window.YYGaze.enter();
      if (window.YYAudio) {
        if (window.YYAudio.ensure) window.YYAudio.ensure();
        if (window.YYAudio.enterGaze) window.YYAudio.enterGaze(gentle);
      }
    } else if (name === 'choc') {
      if (window.YYSip && window.YYSip.leave) window.YYSip.leave();
      if (window.YYGaze && window.YYGaze.leave) window.YYGaze.leave();
      if (window.YYChoc && window.YYChoc.enter) window.YYChoc.enter();
      if (window.YYAudio) {
        if (window.YYAudio.ensure) window.YYAudio.ensure();
        if (window.YYAudio.enterChoc) window.YYAudio.enterChoc();
      }
    } else {
      if (window.YYGaze && window.YYGaze.leave) window.YYGaze.leave();
      if (window.YYChoc && window.YYChoc.leave) window.YYChoc.leave();
      if (window.YYSip && window.YYSip.enter) window.YYSip.enter();
      if (window.YYAudio) {
        if (window.YYAudio.ensure) window.YYAudio.ensure();
        if (window.YYAudio.enterSip) window.YYAudio.enterSip();
      }
    }
  }

  function bindTabs() {
    order.forEach(function (r) {
      tabs[r].addEventListener('click', function () {
        switchRoom(r);
      });
    });
    els.tabs.addEventListener('keydown', function (e) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const tabList = order.map(function (r) { return tabs[r]; });
      const cur = tabList.indexOf(document.activeElement);
      let next;
      if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabList.length - 1;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') next = cur < 0 ? 0 : (cur + (e.key === 'ArrowRight' ? 1 : -1) + tabList.length) % tabList.length;
      if (next == null) return;
      const target = tabList[next];
      target.focus();
      switchRoom(target.dataset.room);
    });
    els.brand.addEventListener('click', function (e) {
      e.preventDefault();
      switchRoom('sip');
      window.scrollTo(0, 0);
    });
  }

  /* ---------------- gentle mode ---------------- */

  function applyGentleUI() {
    if (els.gentleToggle) els.gentleToggle.checked = gentle;
  }

  if (els.gentleToggle) {
    els.gentleToggle.addEventListener('change', function () {
      gentle = els.gentleToggle.checked;
      storeSet('yy:gentle', gentle ? '1' : '0');
    });
  }

  /* ---------------- mobile intro placement ---------------- */

  const mqMobile = window.matchMedia('(max-width: 720px)');
  function placeIntro() {
    if (!els.intro) return;
    if (mqMobile.matches) {
      if (els.intro.parentNode !== els.gazeWrap) {
        els.gazeWrap.insertBefore(els.intro, els.gazeBar);
      }
      els.intro.classList.add('is-mobile');
    } else {
      if (els.intro.parentNode !== els.frame) {
        els.frame.insertBefore(els.intro, els.live);
      }
      els.intro.classList.remove('is-mobile');
    }
  }
  mqMobile.addEventListener('change', placeIntro);

  /* ---------------- modal & original ---------------- */

  function openModal(trigger) {
    if (!els.modal || modalOpen) return;
    modalOpen = true;
    lastFocusBeforeModal = trigger || document.activeElement;
    els.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (window.YYGaze && window.YYGaze.pauseForModal) window.YYGaze.pauseForModal(true);
    if (window.YYAudio && window.YYAudio.click) window.YYAudio.click();
    try { els.modalClose.focus({ preventScroll: true }); } catch (e) { els.modalClose.focus(); }
  }

  function closeModal() {
    if (!els.modal || !modalOpen) return;
    modalOpen = false;
    els.modal.hidden = true;
    document.body.style.overflow = '';
    if (window.YYGaze && window.YYGaze.pauseForModal) window.YYGaze.pauseForModal(false);
    const back = lastFocusBeforeModal;
    lastFocusBeforeModal = null;
    if (back && document.contains(back) && typeof back.focus === 'function') {
      try { back.focus({ preventScroll: true }); } catch (e) { back.focus(); }
    }
  }

  function saveOriginal() {
    if (window.YYAudio && window.YYAudio.click) window.YYAudio.click();
    const a = document.createElement('a');
    a.href = 'assets/the-bright-room.png';
    a.download = '借光的东西.png';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function bindModal() {
    if (!els.modal) return;
    els.openOriginal.addEventListener('click', function () { openModal(els.openOriginal); });
    els.modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (e) {
      if (!modalOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const items = Array.from(els.modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'))
          .filter(function (el) { return !el.hidden && el.offsetParent !== null; });
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !els.modal.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !els.modal.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------------- global keyboard ---------------- */

  function isTypingTarget(t) {
    if (!t || !t.closest) return false;
    return !!t.closest('button, a, input, textarea, select, [role="button"], [contenteditable="true"]');
  }

  window.addEventListener('keydown', function (e) {
    if (modalOpen) return;
    if (e.code !== 'Space' && e.key !== ' ') return;
    if (activeRoom !== 'sip' && activeRoom !== 'choc') return;
    if (isTypingTarget(e.target)) return;
    e.preventDefault();
    if (e.repeat) return;
    if (activeRoom === 'sip' && window.YYSip && window.YYSip.sip) window.YYSip.sip();
    else if (activeRoom === 'choc' && window.YYChoc && window.YYChoc.primary) window.YYChoc.primary();
  });

  /* ---------------- boot ---------------- */

  function boot() {
    applySoundUI();
    applyGentleUI();
    applyDoneUI();
    placeIntro();

    if (window.YYAudio && window.YYAudio.setEnabled) window.YYAudio.setEnabled(soundOn);

    if (window.YYSip) {
      window.YYSip.init({
        onGoGaze: function () { switchRoom('gaze'); },
        onFinished: function () { markDone('sip'); }
      });
    }
    if (window.YYGaze) {
      window.YYGaze.init({
        getGentle: function () { return gentle; },
        onFinished: function () { markDone('gaze'); },
        onGoSip: function () { switchRoom('sip'); },
        onSaveOriginal: saveOriginal
      });
    }
    if (window.YYChoc) {
      window.YYChoc.init({
        onGoSip: function () { switchRoom('sip'); },
        onFinished: function () { markDone('choc'); }
      });
    }
    bindTabs();
    bindModal();

    window.addEventListener('pointerdown', armAudio, { capture: true, passive: true });
    window.addEventListener('keydown', armAudio, { capture: true });

    els.tabSlider.style.width = els.tabSip.offsetWidth + 'px';
    els.tabSlider.style.transform = 'translateX(' + els.tabSip.offsetLeft + 'px)';
    window.addEventListener('resize', positionSlider);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionSlider);

    requestAnimationFrame(function () {
      els.tabs.classList.add('is-ready');
      positionSlider();
    });
    // re-run once layout settles
    setTimeout(function () { positionSlider(); placeIntro(); }, 120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.YYApp = {
    switchRoom: switchRoom,
    openModal: openModal,
    closeModal: closeModal,
    saveOriginal: saveOriginal,
    getState: function () {
      return { activeRoom: activeRoom, soundOn: soundOn, gentle: gentle, done: { sip: done.sip, gaze: done.gaze, choc: done.choc }, modalOpen: modalOpen };
    }
  };
})();

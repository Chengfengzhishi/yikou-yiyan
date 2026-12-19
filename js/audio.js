(function () {
  const A = {
    ctx: null,
    enabled: true,
    room: null,
    gentle: false,
    tension: 0,
    nodes: {},
    timers: { heart: null, chime: null, tick: null }
  };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function init() {
    if (A.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      const ctx = new AC();
      A.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = A.enabled ? 0.9 : 0.0001;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.22;
      master.connect(comp); comp.connect(ctx.destination);
      A.nodes.master = master;

      const sfx = ctx.createGain(); sfx.gain.value = 0.92; sfx.connect(master);
      A.nodes.sfx = sfx;

      const ambSip = ctx.createGain(); ambSip.gain.value = 0.0001; ambSip.connect(master);
      A.nodes.ambSip = ambSip;
      const ambGaze = ctx.createGain(); ambGaze.gain.value = 0.0001; ambGaze.connect(master);
      A.nodes.ambGaze = ambGaze;
      const ambChoc = ctx.createGain(); ambChoc.gain.value = 0.0001; ambChoc.connect(master);
      A.nodes.ambChoc = ambChoc;
      const tensionGain = ctx.createGain(); tensionGain.gain.value = 0.0001; tensionGain.connect(master);
      A.nodes.tensionGain = tensionGain;

      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      A.nodes.noise = buf;

      const delay = ctx.createDelay(1.2); delay.delayTime.value = 0.34;
      const fb = ctx.createGain(); fb.gain.value = 0.3;
      const damp = ctx.createBiquadFilter(); damp.type = 'lowpass'; damp.frequency.value = 2100;
      const wet = ctx.createGain(); wet.gain.value = 0.32; wet.connect(master);
      delay.connect(damp); damp.connect(fb); fb.connect(delay); damp.connect(wet);
      const rev = ctx.createGain(); rev.gain.value = 0.5; rev.connect(delay);
      A.nodes.reverb = rev;

      buildAmbient();
      startTick();
      return true;
    } catch (err) {
      console.warn('Audio init failed', err);
      A.ctx = null;
      return false;
    }
  }

  function ensure() {
    if (!init()) return false;
    if (A.ctx.state === 'suspended') A.ctx.resume().catch(function () {});
    return true;
  }

  function now() { return A.ctx.currentTime; }

  function fadeGain(node, target, tau) {
    if (!node || !A.ctx) return;
    const t = now();
    const g = node.gain;
    const v = Math.max(0.0001, target);
    g.cancelScheduledValues(t);
    g.setTargetAtTime(v, t, Math.max(0.02, (tau || 0.6) / 3));
  }

  function setEnabled(on) {
    A.enabled = !!on;
    if (!A.ctx) return;
    fadeGain(A.nodes.master, A.enabled ? 0.9 : 0.0001, 0.18);
  }

  function makeGain(v, dest) {
    const g = A.ctx.createGain(); g.gain.value = v;
    if (dest) g.connect(dest);
    return g;
  }

  function envGain(t0, attack, peak, dur, curve) {
    const g = A.ctx.createGain();
    const p = Math.max(0.0002, peak);
    g.gain.setValueAtTime(0.0001, t0);
    if (curve === 'lin') {
      g.gain.linearRampToValueAtTime(p, t0 + Math.max(0.005, attack));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(dur, attack + 0.02));
    } else {
      g.gain.exponentialRampToValueAtTime(p, t0 + Math.max(0.005, attack));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(dur, attack + 0.02));
    }
    return g;
  }

  function panned(val, dest) {
    if (!A.ctx.createStereoPanner) return dest;
    const p = A.ctx.createStereoPanner(); p.pan.value = clamp(val || 0, -1, 1); p.connect(dest);
    return p;
  }

  function route(node, dest, revAmt) {
    node.connect(dest);
    if (revAmt) {
      const g = makeGain(revAmt, A.nodes.reverb);
      node.connect(g);
    }
  }

  function routeTone(o) {
    if (!A.ctx) return;
    const t0 = now() + (o.at || 0);
    const osc = A.ctx.createOscillator();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, o.f), t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t0 + (o.dur || 0.2));
    if (o.detune) osc.detune.value = o.detune;
    const g = envGain(t0, o.attack == null ? 0.008 : o.attack, o.gain == null ? 0.1 : o.gain, o.dur || 0.2, o.curve);
    osc.connect(g);
    const dest = o.dest || A.nodes.sfx;
    let out = g;
    if (o.pan != null) { out = panned(o.pan, dest); g.connect(out); route(g, A.nodes.reverb, (o.rev || 0) * 0.9); if (o.rev) out.connect(makeGain(o.rev, A.nodes.reverb)); }
    else { g.connect(dest); if (o.rev) g.connect(makeGain(o.rev, A.nodes.reverb)); }
    osc.start(t0); osc.stop(t0 + (o.dur || 0.2) + 0.08);
  }

  function noise(o) {
    if (!A.ctx) return;
    const t0 = now() + (o.at || 0);
    const src = A.ctx.createBufferSource(); src.buffer = A.nodes.noise; src.loop = true;
    const flt = A.ctx.createBiquadFilter();
    flt.type = o.type || 'bandpass';
    flt.frequency.setValueAtTime(Math.max(30, o.f || 800), t0);
    if (o.f2) flt.frequency.exponentialRampToValueAtTime(Math.max(30, o.f2), t0 + (o.dur || 0.2));
    flt.Q.value = o.q == null ? 1 : o.q;
    const g = envGain(t0, o.attack == null ? 0.01 : o.attack, o.gain == null ? 0.1 : o.gain, o.dur || 0.2, o.curve);
    src.connect(flt); flt.connect(g);
    const dest = o.dest || A.nodes.sfx;
    let out = g;
    if (o.pan != null) { out = panned(o.pan, dest); g.connect(out); } else { g.connect(dest); }
    if (o.rev) out.connect(makeGain(o.rev, A.nodes.reverb));
    src.start(t0, Math.random() * 1.2); src.stop(t0 + (o.dur || 0.2) + 0.08);
  }

  function pad(notes, dest, each, filterF, lfoRate) {
    const ctx = A.ctx;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = filterF; lp.Q.value = 0.4;
    const bus = makeGain(1, dest);
    lp.connect(bus);
    notes.forEach(function (n, i) {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? 'sine' : 'triangle';
      o.frequency.value = n.f;
      const g = makeGain(each * n.g, lp);
      o.connect(g);
      const lfo = ctx.createOscillator(); lfo.frequency.value = lfoRate + i * 0.017;
      const lg = makeGain(each * n.g * 0.45, g.gain); lfo.connect(lg);
      o.start(); lfo.start();
    });
    return lp;
  }

  function buildAmbient() {
    const ctx = A.ctx;
    const sipNotes = [
      { f: 174.61, g: 0.85 }, { f: 220.0, g: 0.7 }, { f: 261.63, g: 0.62 }, { f: 329.63, g: 0.46 }, { f: 392.0, g: 0.2 }
    ];
    pad(sipNotes, A.nodes.ambSip, 0.02, 820, 0.058);
    // breeze for sip
    const breeze = ctx.createBufferSource(); breeze.buffer = A.nodes.noise; breeze.loop = true;
    const bf = ctx.createBiquadFilter(); bf.type = 'lowpass'; bf.frequency.value = 380; bf.Q.value = 0.5;
    const bg = makeGain(0.035, A.nodes.ambSip); breeze.connect(bf); bf.connect(bg); breeze.start();

    const gazeNotes = [
      { f: 130.81, g: 0.8 }, { f: 164.81, g: 0.66 }, { f: 196.0, g: 0.6 }, { f: 246.94, g: 0.42 }, { f: 329.63, g: 0.2 }
    ];
    pad(gazeNotes, A.nodes.ambGaze, 0.019, 760, 0.047);
    const breeze2 = ctx.createBufferSource(); breeze2.buffer = A.nodes.noise; breeze2.loop = true;
    const bf2 = ctx.createBiquadFilter(); bf2.type = 'bandpass'; bf2.frequency.value = 520; bf2.Q.value = 0.45;
    const bg2 = makeGain(0.045, A.nodes.ambGaze); breeze2.connect(bf2); bf2.connect(bg2); breeze2.start();

    // chocolate: cozy, rounded, a little sweeter
    const chocNotes = [
      { f: 196.0, g: 0.82 }, { f: 246.94, g: 0.7 }, { f: 293.66, g: 0.6 }, { f: 369.99, g: 0.42 }, { f: 440.0, g: 0.22 }, { f: 587.33, g: 0.1 }
    ];
    pad(chocNotes, A.nodes.ambChoc, 0.02, 940, 0.052);
    const breeze3 = ctx.createBufferSource(); breeze3.buffer = A.nodes.noise; breeze3.loop = true;
    const bf3 = ctx.createBiquadFilter(); bf3.type = 'lowpass'; bf3.frequency.value = 460; bf3.Q.value = 0.45;
    const bg3 = makeGain(0.032, A.nodes.ambChoc); breeze3.connect(bf3); bf3.connect(bg3); breeze3.start();

    // tension layer
    const tn = A.nodes.tensionGain;
    const droneLp = ctx.createBiquadFilter(); droneLp.type = 'lowpass'; droneLp.frequency.value = 170; droneLp.Q.value = 1.6; droneLp.connect(tn);
    const d1 = ctx.createOscillator(); d1.type = 'sine'; d1.frequency.value = 55;
    const d2 = ctx.createOscillator(); d2.type = 'triangle'; d2.frequency.value = 58.4;
    const d3 = ctx.createOscillator(); d3.type = 'sine'; d3.frequency.value = 82.6;
    const dg1 = makeGain(0.5, droneLp), dg2 = makeGain(0.34, droneLp), dg3 = makeGain(0.14, droneLp);
    d1.connect(dg1); d2.connect(dg2); d3.connect(dg3); d1.start(); d2.start(); d3.start();
    A.nodes.drones = [d1, d2, d3];
    // whisper noise
    const ws = ctx.createBufferSource(); ws.buffer = A.nodes.noise; ws.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 1650; wf.Q.value = 5.5;
    const wg = makeGain(0.055, tn);
    const wl = ctx.createOscillator(); wl.frequency.value = 0.27; const wlg = makeGain(0.04, wg.gain); wl.connect(wlg);
    ws.connect(wf); wf.connect(wg); ws.start(); wl.start();
    A.nodes.heart = makeGain(1, tn);
    A.nodes.ambSipChain = null; A.nodes.gazePad = null;
  }

  function scheduleChime() {
    clearTimeout(A.timers.chime);
    if (!A.ctx || !A.room) return;
    const isSip = A.room === 'sip';
    const delay = isSip ? 4600 + Math.random() * 4600 : A.room === 'choc' ? 5000 + Math.random() * 3600 : 6200 + Math.random() * 5000;
    A.timers.chime = setTimeout(function () {
      if (!A.ctx || !A.room) return;
      if (A.room === 'sip') playLuckyChime();
      else if (A.room === 'gaze' && A.tension < 0.55 && !A.finalePlaying) playGazeChime();
      else if (A.room === 'choc') playChocChime();
      scheduleChime();
    }, delay);
  }

  function playChocChime() {
    if (!A.ctx) return;
    const notes = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99];
    const n = 2 + Math.floor(Math.random() * 2);
    const dest = A.nodes.ambChoc;
    for (let i = 0; i < n; i++) {
      const f = notes[Math.floor(Math.random() * notes.length)];
      const at = 0.02 + i * (0.2 + Math.random() * 0.12);
      const pan = Math.random() * 0.7 - 0.35;
      routeTone({ f: f, type: 'triangle', at: at, dur: 1.5, gain: 0.042, attack: 0.014, pan: pan, dest: dest, rev: 0.55 });
      routeTone({ f: f * 2, type: 'sine', at: at, dur: 0.9, gain: 0.013, attack: 0.01, pan: pan, dest: dest, rev: 0.5 });
    }
  }

  function playLuckyChime() {
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const n = 2 + Math.floor(Math.random() * 2);
    const dest = A.nodes.ambSip;
    for (let i = 0; i < n; i++) {
      const f = notes[Math.floor(Math.random() * notes.length)];
      const at = 0.02 + i * (0.22 + Math.random() * 0.12);
      const pan = Math.random() * 0.8 - 0.4;
      routeTone({ f: f, type: 'sine', at: at, dur: 1.9, gain: 0.055, attack: 0.012, pan: pan, dest: dest, rev: 0.6 });
      routeTone({ f: f * 2.01, type: 'sine', at: at, dur: 1.2, gain: 0.015, attack: 0.008, pan: pan, dest: dest, rev: 0.5 });
    }
  }

  function playGazeChime() {
    const notes = [293.66, 369.99, 440.0, 493.88, 587.33];
    const f = notes[Math.floor(Math.random() * notes.length)];
    const dest = A.nodes.ambGaze;
    routeTone({ f: f, type: 'sine', at: 0.02, dur: 2.6, gain: 0.05, attack: 0.03, pan: Math.random() * 0.7 - 0.35, dest: dest, rev: 0.7 });
    routeTone({ f: f * 2, type: 'sine', at: 0.04, dur: 1.6, gain: 0.012, attack: 0.03, dest: dest, rev: 0.5 });
  }

  function startTick() {
    clearInterval(A.timers.tick);
    let flip = false;
    A.timers.tick = setInterval(function () {
      if (!A.ctx || A.room !== 'gaze' || !A.enabled || A.finalePlaying) return;
      const silent = A.tension > 0.82;
      if (silent) return;
      flip = !flip;
      noise({ type: 'bandpass', f: flip ? 1450 : 1100, q: 4, dur: 0.035, gain: 0.02, attack: 0.002, dest: A.nodes.ambGaze, pan: flip ? 0.25 : 0.16 });
    }, 1000);
  }

  function enterSip() {
    if (!ensure()) return;
    A.room = 'sip'; A.tension = 0; A.finalePlaying = false;
    fadeGain(A.nodes.ambSip, 0.9, 1.2);
    fadeGain(A.nodes.ambGaze, 0.0001, 0.5);
    fadeGain(A.nodes.ambChoc, 0.0001, 0.5);
    fadeGain(A.nodes.tensionGain, 0.0001, 0.4);
    stopHeart();
    scheduleChime();
  }

  function enterGaze(gentle) {
    if (!ensure()) return;
    A.room = 'gaze'; A.gentle = !!gentle; A.finalePlaying = false;
    fadeGain(A.nodes.ambSip, 0.0001, 0.5);
    fadeGain(A.nodes.ambGaze, 0.92, 1.4);
    fadeGain(A.nodes.ambChoc, 0.0001, 0.5);
    fadeGain(A.nodes.tensionGain, 0.0001, 0.6);
    A.tension = 0;
    scheduleChime();
  }

  function enterChoc() {
    if (!ensure()) return;
    A.room = 'choc'; A.tension = 0; A.finalePlaying = false;
    fadeGain(A.nodes.ambSip, 0.0001, 0.5);
    fadeGain(A.nodes.ambGaze, 0.0001, 0.5);
    fadeGain(A.nodes.ambChoc, 0.92, 1.3);
    fadeGain(A.nodes.tensionGain, 0.0001, 0.4);
    stopHeart();
    scheduleChime();
  }

  function leave() {
    A.room = null;
    A.finalePlaying = false;
    clearTimeout(A.timers.chime);
    stopHeart();
    if (!A.ctx) return;
    fadeGain(A.nodes.ambSip, 0.0001, 0.45);
    fadeGain(A.nodes.ambGaze, 0.0001, 0.45);
    fadeGain(A.nodes.ambChoc, 0.0001, 0.45);
    fadeGain(A.nodes.tensionGain, 0.0001, 0.4);
  }

  function stopHeart() {
    clearTimeout(A.timers.heart);
    A.timers.heart = null;
    A.timers.heartOn = false;
  }

  function scheduleHeart() {
    clearTimeout(A.timers.heart);
    if (!A.ctx || A.room !== 'gaze' || A.tension < 0.04) { A.timers.heart = null; return; }
    const interval = lerp(980, 560, clamp(A.tension, 0, 1));
    A.timers.heart = setTimeout(function () {
      if (!A.ctx || A.room !== 'gaze') { A.timers.heart = null; return; }
      if (A.tension > 0.04) {
        playHeartbeat(A.tension);
        if (A.tension >= 0.8 && Math.random() < 0.35) playTickCreak();
        scheduleHeart();
      } else {
        A.timers.heart = null;
      }
    }, interval);
  }

  function playHeartbeat(p) {
    if (!A.ctx) return;
    const dest = A.nodes.heart;
    const base = lerp(0.55, 0.95, p);
    routeTone({ f: 74, f2: 42, type: 'sine', at: 0.01, dur: 0.17, gain: 0.35 * base, attack: 0.012, dest: dest });
    routeTone({ f: 64, f2: 38, type: 'sine', at: 0.2, dur: 0.15, gain: 0.24 * base, attack: 0.012, dest: dest });
  }

  function playTickCreak() {
    noise({ type: 'bandpass', f: 240, f2: 310, q: 7, dur: 0.28, gain: 0.05, attack: 0.06, dest: A.nodes.tensionGain });
  }

  function setTension(p, gentle) {
    A.tension = clamp(p, 0, 1);
    A.gentle = !!gentle;
    if (!A.ctx) return;
    const k = A.gentle ? 0.45 : 0.8;
    const target = A.tension <= 0.015 ? 0.0001 : Math.max(0.0001, Math.pow(A.tension, 1.25) * 0.52 * k);
    fadeGain(A.nodes.tensionGain, target, 0.55);
    if (A.nodes.drones) {
      const t = now();
      A.nodes.drones[0].frequency.setTargetAtTime(55 + A.tension * 2.5, t, 0.4);
      A.nodes.drones[1].frequency.setTargetAtTime(58.4 + A.tension * 3.1, t, 0.4);
      A.nodes.drones[2].frequency.setTargetAtTime(82.6 - A.tension * 3.5, t, 0.4);
    }
    if (A.tension > 0.04 && A.room === 'gaze' && !A.timers.heart) scheduleHeart();
  }

  function playCreak(level) {
    if (!A.ctx) return;
    const dest = A.nodes.sfx;
    if (level === 1) {
      routeTone({ f: 108, f2: 82, type: 'sawtooth', dur: 0.75, gain: 0.05, attack: 0.14, lp: 420, dest: dest, rev: 0.25, pan: 0.35 });
      noise({ type: 'bandpass', f: 420, f2: 280, q: 6, dur: 0.5, gain: 0.045, attack: 0.12, dest: dest, pan: 0.35 });
    } else if (level === 2) {
      routeTone({ f: 132, f2: 98, type: 'sawtooth', dur: 0.9, gain: 0.06, attack: 0.2, lp: 460, dest: dest, rev: 0.3, pan: 0.4 });
      routeTone({ f: 520, f2: 430, type: 'sine', dur: 0.35, gain: 0.035, attack: 0.02, dest: dest, rev: 0.4, pan: 0.45 });
    } else if (level === 3) {
      routeTone({ f: 92, f2: 64, type: 'sawtooth', dur: 1.0, gain: 0.075, attack: 0.22, lp: 380, dest: dest, rev: 0.35, pan: 0.4 });
      routeTone({ f: 68, f2: 40, type: 'sine', dur: 0.5, gain: 0.3, attack: 0.01, dest: dest, pan: 0.2 });
    } else if (level === 4) {
      routeTone({ f: 80, f2: 48, type: 'sine', dur: 0.6, gain: 0.42, attack: 0.01, dest: dest, pan: 0.25 });
      routeTone({ f: 311.1, type: 'sine', dur: 2.2, gain: 0.022, attack: 0.5, dest: A.nodes.ambGaze, rev: 0.5 });
      routeTone({ f: 329.6, type: 'sine', dur: 2.2, gain: 0.02, attack: 0.5, dest: A.nodes.ambGaze, rev: 0.5 });
      noise({ type: 'bandpass', f: 2400, f2: 900, q: 4, dur: 1.1, gain: 0.03, attack: 0.4, dest: dest, pan: 0.4 });
    }
  }

  function gazeStart() {
    if (!ensure()) return;
    A.finalePlaying = false;
    A.tension = 0;
    fadeGain(A.nodes.tensionGain, 0.0001, 0.3);
    stopHeart();
    scheduleChime();
  }

  function finale(gentle) {
    if (!ensure()) return;
    A.gentle = !!gentle;
    A.finalePlaying = true;
    clearTimeout(A.timers.heart); A.timers.heart = null;
    const k = gentle ? 0.42 : 1;
    const dest = A.nodes.sfx;
    // sub boom
    routeTone({ f: 92, f2: 28, type: 'sine', at: 0.02, dur: 1.25, gain: 0.85 * k, attack: 0.008, dest: dest });
    routeTone({ f: 140, f2: 36, type: 'triangle', at: 0.02, dur: 0.7, gain: 0.32 * k, attack: 0.006, dest: dest });
    // whoosh
    noise({ type: 'bandpass', f: 2800, f2: 220, q: 0.9, dur: 0.85, gain: 0.34 * k, attack: 0.08, dest: dest, rev: 0.3 });
    // cluster sting
    if (!gentle) {
      routeTone({ f: 311.13, type: 'sawtooth', at: 0.03, dur: 1.05, gain: 0.065, attack: 0.008, lp: 1300, dest: dest, rev: 0.4, pan: -0.2 });
      routeTone({ f: 329.63, type: 'sawtooth', at: 0.03, dur: 1.05, gain: 0.06, attack: 0.008, lp: 1300, dest: dest, rev: 0.4, pan: 0.2 });
      routeTone({ f: 622.25, type: 'triangle', at: 0.05, dur: 0.7, gain: 0.045, attack: 0.005, dest: dest, rev: 0.5, pan: 0.35 });
      noise({ type: 'bandpass', f: 3600, f2: 1300, q: 5, dur: 0.6, gain: 0.1, attack: 0.02, dest: dest, rev: 0.25, pan: -0.3 });
    } else {
      routeTone({ f: 293.66, type: 'sine', at: 0.03, dur: 0.9, gain: 0.05, attack: 0.12, dest: dest, rev: 0.4 });
    }
    // abrupt ducking of tension bed
    fadeGain(A.nodes.tensionGain, 0.0001, 0.12);
  }

  function resetGaze() {
    A.finalePlaying = false;
    A.tension = 0;
    stopHeart();
    if (!A.ctx) return;
    fadeGain(A.nodes.tensionGain, 0.0001, 0.3);
    if (A.room === 'gaze') scheduleChime();
  }

  function endingChime() {
    if (!A.ctx) return;
    const dest = A.nodes.sfx;
    const seq = [392.0, 329.63, 261.63, 392.0];
    seq.forEach(function (f, i) {
      routeTone({ f: f, type: 'sine', at: 0.05 + i * 0.26, dur: 2.3, gain: 0.075, attack: 0.015, dest: dest, rev: 0.65, pan: (i - 1.5) * 0.16 });
      routeTone({ f: f * 2, type: 'sine', at: 0.05 + i * 0.26, dur: 1.3, gain: 0.014, attack: 0.015, dest: dest, rev: 0.5 });
    });
  }

  function playSip(profile, index, total) {
    if (!ensure()) return;
    const dest = A.nodes.sfx;
    const cfg = {
      warm: { p: 0.9, bright: 0.8, fizz: 0, soft: 0.72, gulpGap: 0.215 },
      sparkling: { p: 1.13, bright: 1.25, fizz: 1, soft: 0.5, gulpGap: 0.19 },
      lemon: { p: 1.0, bright: 1.05, fizz: 0.25, soft: 0.6, gulpGap: 0.205 }
    }[profile] || { p: 1, bright: 1, fizz: 0, soft: 0.6, gulpGap: 0.2 };
    const rim = 0.03;
    // suction through straw
    noise({ type: 'bandpass', f: 720, f2: 1850 * cfg.bright, q: 1.4, dur: 0.34, gain: 0.13 + cfg.soft * 0.1, attack: 0.06, dest: dest, pan: 0.08 });
    noise({ type: 'lowpass', f: 520, f2: 900, q: 0.7, dur: 0.36, gain: 0.06, attack: 0.07, dest: dest, pan: 0.05 });
    routeTone({ f: 250, f2: 500 * cfg.p, type: 'sine', at: 0.0, dur: 0.28, gain: 0.04, attack: 0.05, dest: dest });
    const last = index >= total;
    const gulps = last ? 2 : (index % 2 === 0 ? 3 : 2);
    const startG = 0.2;
    for (let g = 0; g < gulps; g++) {
      const at = rim + startG + g * cfg.gulpGap + (Math.random() * 0.012 - 0.006);
      const f1 = (158 + g * 12 + Math.random() * 10) * cfg.p;
      const f2 = (66 + g * 5) * cfg.p;
      routeTone({ f: f1, f2: f2, type: 'sine', at: at, dur: 0.16 + Math.random() * 0.02, gain: 0.46 * (g === 0 ? 1 : 0.82), attack: 0.012, dest: dest, pan: -0.04 + g * 0.04 });
      routeTone({ f: f1 * 2.02, f2: f1 * 1.15, type: 'sine', at: at, dur: 0.09, gain: 0.09, attack: 0.008, dest: dest, pan: -0.02 });
      routeTone({ f: 96, f2: 52, type: 'sine', at: at + 0.01, dur: 0.24, gain: 0.22, attack: 0.014, dest: dest });
      noise({ type: 'bandpass', f: 760 * cfg.bright, f2: 240, q: 2.2, dur: 0.085, gain: 0.1, attack: 0.006, dest: dest, pan: 0.02 });
      // tiny micro bubble after each gulp
      routeTone({ f: 420 + g * 90, f2: 660 + g * 80, type: 'sine', at: at + 0.14, dur: 0.055, gain: 0.045, attack: 0.006, dest: dest, pan: 0.12 });
    }
    // tail slosh
    const tail = rim + startG + gulps * cfg.gulpGap - 0.02;
    noise({ type: 'bandpass', f: 860, f2: 380, q: 1.1, dur: 0.52, gain: 0.055, attack: 0.05, dest: dest, pan: 0.06 });
    for (let b = 0; b < 4; b++) {
      routeTone({ f: 360 + Math.random() * 380, f2: 620 + Math.random() * 480, type: 'sine', at: tail + 0.1 + Math.random() * 0.35, dur: 0.045, gain: 0.03, attack: 0.005, dest: dest, pan: Math.random() * 0.3 - 0.1 });
    }
    // fizz for sparkling / tiny hint for lemon
    const fizzN = Math.round(cfg.fizz * 18);
    for (let i = 0; i < fizzN; i++) {
      const at = rim + 0.05 + Math.random() * 0.95;
      noise({ type: 'highpass', f: 3600 + Math.random() * 2200, q: 0.7, dur: 0.02 + Math.random() * 0.035, gain: 0.018 + Math.random() * 0.03, attack: 0.003, dest: dest, pan: Math.random() * 0.7 - 0.35 });
      if (i % 4 === 0) routeTone({ f: 1450 + Math.random() * 600, f2: 2100 + Math.random() * 600, type: 'sine', at: at, dur: 0.04, gain: 0.016, attack: 0.004, dest: dest, pan: Math.random() * 0.5 - 0.25 });
    }
  }

  function finishSip(profile) {
    if (!A.ctx) return;
    const dest = A.nodes.sfx;
    const base = profile === 'warm' ? 1 : profile === 'lemon' ? 1.0 : 1.12;
    const chords = profile === 'sparkling' ? [523.25, 659.25, 783.99, 1046.5] : profile === 'lemon' ? [440.0, 554.37, 659.25, 880.0] : [392.0, 493.88, 587.33, 783.99];
    chords.forEach(function (f, i) {
      routeTone({ f: f, type: 'sine', at: 0.06 + i * 0.14, dur: 2.1, gain: 0.075, attack: 0.015, dest: dest, rev: 0.6, pan: (i - 1.5) * 0.18 });
      routeTone({ f: f * 2, type: 'sine', at: 0.06 + i * 0.14, dur: 1.2, gain: 0.016, attack: 0.012, dest: dest, rev: 0.5 });
    });
    routeTone({ f: 174.61 * base, type: 'sine', at: 0.02, dur: 0.9, gain: 0.06, attack: 0.03, dest: dest });
  }

  function refill(profile) {
    if (!ensure()) return;
    const dest = A.nodes.sfx;
    noise({ type: 'bandpass', f: 420, f2: 1500, q: 0.9, dur: 0.65, gain: 0.12, attack: 0.12, dest: dest, pan: -0.05 });
    noise({ type: 'bandpass', f: 1400, f2: 720, q: 1.2, dur: 0.6, gain: 0.09, attack: 0.18, at: 0.42, dest: dest, pan: 0.06 });
    for (let i = 0; i < 9; i++) {
      const f = 380 + Math.random() * 560;
      routeTone({ f: f, f2: f * 1.7, type: 'sine', at: 0.08 + Math.random() * 0.85, dur: 0.06, gain: 0.035, attack: 0.006, dest: dest, pan: Math.random() * 0.5 - 0.25 });
    }
    const notes = profile === 'sparkling' ? [523.25, 783.99] : profile === 'lemon' ? [493.88, 659.25] : [440.0, 587.33];
    notes.forEach(function (f, i) {
      routeTone({ f: f, type: 'sine', at: 1.0 + i * 0.13, dur: 1.6, gain: 0.055, attack: 0.012, dest: dest, rev: 0.55 });
    });
  }

  function switchDrink() {
    if (!A.ctx) return;
    const dest = A.nodes.sfx;
    routeTone({ f: 420, f2: 680, type: 'sine', at: 0.01, dur: 0.12, gain: 0.075, attack: 0.008, dest: dest, rev: 0.2 });
    noise({ type: 'bandpass', f: 900, f2: 500, q: 1.2, dur: 0.22, gain: 0.06, attack: 0.02, dest: dest });
  }

  /* ---------------- 03 一嚼：巧克力音效 ---------------- */

  function chocSwitch(flavor) {
    if (!ensure()) return;
    const dest = A.nodes.sfx;
    const note = flavor === 'strawberry' ? 659.25 : flavor === 'dubai' ? 440.0 : 523.25;
    routeTone({ f: 360, f2: 560, type: 'sine', at: 0.01, dur: 0.13, gain: 0.06, attack: 0.008, dest: dest, rev: 0.2 });
    noise({ type: 'bandpass', f: 2000, f2: 900, q: 1.4, dur: 0.16, gain: 0.045, attack: 0.008, dest: dest, pan: 0.1 });
    routeTone({ f: note, type: 'triangle', at: 0.07, dur: 0.45, gain: 0.045, attack: 0.01, dest: dest, rev: 0.4 });
    routeTone({ f: note * 1.5, type: 'sine', at: 0.11, dur: 0.34, gain: 0.022, attack: 0.01, dest: dest, rev: 0.35 });
  }

  function chocUnwrap(flavor) {
    if (!ensure()) return;
    const dest = A.nodes.sfx;
    for (let i = 0; i < 8; i++) {
      const at = 0.015 + i * 0.062 + Math.random() * 0.03;
      noise({ type: 'bandpass', f: 2000 + Math.random() * 2600, f2: 1500 + Math.random() * 1800, q: 1.8 + Math.random(), dur: 0.035 + Math.random() * 0.06, gain: 0.04 + Math.random() * 0.05, attack: 0.004, at: at, dest: dest, pan: Math.random() * 0.5 - 0.25, rev: 0.12 });
    }
    noise({ type: 'highpass', f: 1100, f2: 2600, q: 0.6, dur: 0.42, gain: 0.035, attack: 0.12, at: 0.05, dest: dest, pan: 0.06 });
    routeTone({ f: 240, f2: 420, type: 'sine', at: 0.06, dur: 0.32, gain: 0.04, attack: 0.05, dest: dest });
    noise({ type: 'bandpass', f: 3200, f2: 1400, q: 1.1, dur: 0.07, gain: 0.1, attack: 0.004, at: 0.46, dest: dest, pan: -0.05 });
    routeTone({ f: 880, f2: 440, type: 'triangle', at: 0.46, dur: 0.09, gain: 0.05, attack: 0.005, dest: dest, rev: 0.25 });
    const notes = flavor === 'strawberry' ? [659.25, 880.0] : flavor === 'dubai' ? [440.0, 587.33] : [523.25, 783.99];
    notes.forEach(function (f, i) {
      routeTone({ f: f, type: 'sine', at: 0.55 + i * 0.1, dur: 1.25, gain: 0.05, attack: 0.012, dest: dest, rev: 0.55, pan: (i - 0.5) * 0.3 });
      routeTone({ f: f * 2, type: 'triangle', at: 0.55 + i * 0.1, dur: 0.7, gain: 0.012, attack: 0.01, dest: dest, rev: 0.45 });
    });
  }

  function chocRewrap(flavor) {
    if (!ensure()) return;
    const dest = A.nodes.sfx;
    for (let i = 0; i < 6; i++) {
      const at = 0.02 + i * 0.07 + Math.random() * 0.03;
      noise({ type: 'bandpass', f: 1800 + Math.random() * 2600, q: 2.2, dur: 0.045, gain: 0.04 + Math.random() * 0.035, attack: 0.005, at: at, dest: dest, pan: Math.random() * 0.5 - 0.25, rev: 0.1 });
    }
    noise({ type: 'bandpass', f: 520, f2: 1500, q: 0.9, dur: 0.34, gain: 0.045, attack: 0.1, at: 0.22, dest: dest });
    const notes = flavor === 'strawberry' ? [440.0, 659.25] : flavor === 'dubai' ? [392.0, 587.33] : [392.0, 523.25];
    notes.forEach(function (f, i) {
      routeTone({ f: f, type: 'triangle', at: 0.42 + i * 0.11, dur: 1.0, gain: 0.045, attack: 0.012, dest: dest, rev: 0.5 });
    });
  }

  function chocBite(flavor, index, total) {
    if (!ensure()) return;
    const dest = A.nodes.sfx;
    const cfg = {
      classic: { p: 1.0, crunch: 0.9, f1: 1700, f2: 3000, cream: 1.0 },
      strawberry: { p: 1.14, crunch: 0.72, f1: 1900, f2: 3400, cream: 0.6 },
      dubai: { p: 0.94, crunch: 1.32, f1: 1350, f2: 2600, cream: 0.5 }
    }[flavor] || { p: 1, crunch: 1, f1: 1700, f2: 3000, cream: 0.8 };
    const k = cfg.p;
    noise({ type: 'highpass', f: 2600 * cfg.p, f2: 1500 * cfg.p, q: 0.7, dur: 0.05, gain: 0.14 * cfg.crunch, attack: 0.002, at: 0.004, dest: dest, pan: 0.04, rev: 0.14 });
    routeTone({ f: 980 * k, f2: 320 * k, type: 'triangle', at: 0.006, dur: 0.055, gain: 0.07, attack: 0.003, dest: dest, rev: 0.12 });
    routeTone({ f: 128 * k, f2: 62 * k, type: 'sine', at: 0.012, dur: 0.14, gain: 0.26, attack: 0.01, dest: dest });
    const n = flavor === 'dubai' ? 8 : 5;
    for (let i = 0; i < n; i++) {
      const at = 0.03 + i * (0.036 + Math.random() * 0.018);
      const f = cfg.f1 + Math.random() * (cfg.f2 - cfg.f1);
      noise({ type: 'bandpass', f: f, f2: f * 0.55, q: 1.0 + Math.random() * 1.3, dur: 0.03 + Math.random() * 0.045, gain: (0.075 + Math.random() * 0.07) * cfg.crunch, attack: 0.003, at: at, dest: dest, pan: Math.random() * 0.4 - 0.2 });
    }
    noise({ type: 'lowpass', f: 520 * cfg.p, f2: 240, q: 0.8, dur: 0.36, gain: 0.055 * cfg.cream, attack: 0.05, at: 0.1, dest: dest });
    routeTone({ f: 190 * cfg.p, f2: 118 * cfg.p, type: 'sine', at: 0.2, dur: 0.22, gain: 0.11 * cfg.cream, attack: 0.035, dest: dest });
    routeTone({ f: 150 * cfg.p, f2: 96 * cfg.p, type: 'sine', at: 0.42, dur: 0.2, gain: 0.075 * cfg.cream, attack: 0.03, dest: dest });

    if (flavor === 'strawberry') {
      routeTone({ f: 330, f2: 170, type: 'sine', at: 0.09, dur: 0.15, gain: 0.1, attack: 0.01, dest: dest });
      noise({ type: 'bandpass', f: 760, f2: 320, q: 1.3, dur: 0.2, gain: 0.07, attack: 0.012, at: 0.1, dest: dest, pan: -0.05 });
      routeTone({ f: 1318.51, type: 'sine', at: 0.26, dur: 0.42, gain: 0.028, attack: 0.01, dest: dest, rev: 0.45, pan: 0.2 });
      routeTone({ f: 1567.98, type: 'sine', at: 0.34, dur: 0.36, gain: 0.022, attack: 0.01, dest: dest, rev: 0.45, pan: -0.16 });
      noise({ type: 'highpass', f: 4200, q: 0.8, dur: 0.025, gain: 0.03, attack: 0.003, at: 0.31, dest: dest, pan: 0.1 });
    } else if (flavor === 'dubai') {
      for (let i = 0; i < 6; i++) {
        const at = 0.08 + i * 0.052 + Math.random() * 0.02;
        noise({ type: 'bandpass', f: 2600 + Math.random() * 2200, f2: 1200 + Math.random() * 900, q: 2.4, dur: 0.03, gain: 0.06 + Math.random() * 0.04, attack: 0.002, at: at, dest: dest, pan: Math.random() * 0.46 - 0.23 });
      }
      routeTone({ f: 220, f2: 168, type: 'triangle', at: 0.16, dur: 0.38, gain: 0.06, attack: 0.05, dest: dest, rev: 0.15 });
      routeTone({ f: 268, f2: 330, type: 'sine', at: 0.38, dur: 0.26, gain: 0.03, attack: 0.06, dest: dest, rev: 0.2 });
      noise({ type: 'bandpass', f: 520, f2: 820, q: 3.5, dur: 0.24, gain: 0.03, attack: 0.05, at: 0.44, dest: dest });
    } else {
      routeTone({ f: 196, f2: 174.61, type: 'sine', at: 0.18, dur: 0.55, gain: 0.065, attack: 0.1, dest: dest, rev: 0.2 });
      routeTone({ f: 349.23, f2: 329.63, type: 'sine', at: 0.2, dur: 0.42, gain: 0.022, attack: 0.09, dest: dest, rev: 0.2 });
      noise({ type: 'bandpass', f: 480, f2: 300, q: 1.8, dur: 0.26, gain: 0.024, attack: 0.07, at: 0.22, dest: dest });
    }
    if (index >= total) {
      routeTone({ f: 293.66 * k, type: 'sine', at: 0.56, dur: 0.34, gain: 0.03, attack: 0.03, dest: dest, rev: 0.4 });
    }
  }

  function chocFinish(flavor) {
    if (!A.ctx) return;
    const dest = A.nodes.sfx;
    const seq = flavor === 'strawberry' ? [329.63, 415.3, 493.88, 659.25, 783.99]
      : flavor === 'dubai' ? [293.66, 369.99, 440.0, 587.33, 739.99]
      : [261.63, 329.63, 392.0, 523.25, 659.25];
    const timbre = flavor === 'classic'
      ? { f: 'triangle', f2: 'sine', gain: 0.072, oct: 1 }
      : flavor === 'strawberry'
        ? { f: 'sine', f2: 'triangle', gain: 0.068, oct: 2 }
        : { f: 'triangle', f2: 'sawtooth', gain: 0.052, oct: 1 };
    seq.forEach(function (f, i) {
      const at = 0.05 + i * 0.135;
      const pan = (i - 2) * 0.13;
      routeTone({ f: f, type: timbre.f, at: at, dur: 2.0, gain: timbre.gain, attack: 0.014, dest: dest, rev: 0.6, pan: pan });
      routeTone({ f: f * 2, type: timbre.f2, at: at, dur: 1.25, gain: timbre.gain * 0.26, attack: 0.01, dest: dest, rev: 0.5, pan: pan });
      if (flavor === 'dubai') {
        noise({ type: 'bandpass', f: 2900, q: 2.6, dur: 0.03, gain: 0.022, attack: 0.003, at: at, dest: dest, pan: pan });
      }
    });
    routeTone({ f: seq[0] / 2, type: 'sine', at: 0.03, dur: 1.1, gain: 0.075, attack: 0.03, dest: dest, rev: 0.2 });
    if (flavor === 'strawberry') {
      [1318.51, 1567.98, 1975.53].forEach(function (f, i) {
        routeTone({ f: f, type: 'sine', at: 0.7 + i * 0.11, dur: 0.65, gain: 0.024, attack: 0.008, dest: dest, rev: 0.55, pan: i === 1 ? -0.2 : 0.2 });
      });
    } else if (flavor === 'dubai') {
      for (let i = 0; i < 6; i++) {
        noise({ type: 'bandpass', f: 2800 + Math.random() * 1600, q: 2.2, dur: 0.03, gain: 0.03, attack: 0.003, at: 0.72 + i * 0.05, dest: dest, pan: Math.random() * 0.5 - 0.25 });
      }
    } else {
      routeTone({ f: 1046.5, type: 'sine', at: 0.74, dur: 0.9, gain: 0.026, attack: 0.01, dest: dest, rev: 0.55, pan: 0.14 });
    }
  }

  function click() {
    if (!A.ctx) return;
    routeTone({ f: 880, f2: 700, type: 'sine', at: 0.005, dur: 0.06, gain: 0.035, attack: 0.004, dest: A.nodes.sfx });
  }

  window.YYAudio = {
    ensure: ensure,
    setEnabled: setEnabled,
    isEnabled: function () { return A.enabled; },
    enterSip: enterSip,
    enterGaze: enterGaze,
    enterChoc: enterChoc,
    leave: leave,
    gazeStart: gazeStart,
    setTension: setTension,
    playCreak: playCreak,
    finale: finale,
    resetGaze: resetGaze,
    endingChime: endingChime,
    playSip: playSip,
    finishSip: finishSip,
    refill: refill,
    switchDrink: switchDrink,
    chocUnwrap: chocUnwrap,
    chocBite: chocBite,
    chocFinish: chocFinish,
    chocRewrap: chocRewrap,
    chocSwitch: chocSwitch,
    click: click
  };
})();

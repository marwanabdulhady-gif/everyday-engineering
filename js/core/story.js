// Everyday Engineering — story mode controller (v2)
// A guided, beat-by-beat reading of a lecture's history. v2 adds cinematic
// camera choreography, a real timed autoplay with a progress bar and speed
// control, optional narration, a chapter rail, persistent scores, an end-of-
// story recap, and quizzes that remember their answers when you step back.
import { SceneMount } from './scene.js';
import { ModelHUD } from './hud.js';
import { getModelFactory } from '../models/index.js';
import { markStory, getStory } from './progress.js';
import { tr, currentLang } from './i18n.js';

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const isTyping = (e) => {
  const t = e.target;
  return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
};

/* Which beats (0-based) ask a question, per lecture. Not every beat: a story
   that quizzes you throughout is a test, not a story. These are the beats
   where the part is the point. */
const QUIZ_BEATS = {
  1: [2], 2: [1], 4: [1, 3], 5: [2], 6: [1], 7: [2, 4], 8: [3], 9: [2],
  10: [3], 11: [2], 12: [2], 13: [1], 14: [2], 15: [3],
  16: [1, 3], 17: [2, 4], 18: [2], 19: [2],
  20: [2], 21: [2], 22: [2], 23: [1],
  24: [1], 25: [1, 2], 26: [2], 27: [1],
  28: [2], 29: [1], 30: [2], 31: [2],
  32: [2], 33: [3], 34: [3], 35: [2], 36: [3]
};

/* Which part each beat points at, per lecture. Written by hand: the story
   text and the model's part names are written by different people. Entries
   are matched against part id first, then against part title. */
const BEAT_PARTS = {
  1: ['Six systems', 'STRUCTURE', 'ENVELOPE', 'WATER', 'POWER', 'AIR', 'The specimen'],
  2: ['Foundation', 'Structure', 'Envelope', 'Water', 'Power', 'Air'],
  3: ['Bearing wall', 'Light frame', 'Skeleton frame'],
  4: ['Top plate', 'Stud', 'Structural sheathing', 'Cavity insulation', 'The platform'],
  5: ['Cladding', 'Sheathing + WRB', 'Insulation', 'Vapour control', 'Interior finish'],
  6: ['Impervious surface', 'The swale', 'Storm inlet', 'Pervious surface', 'The storm'],
  7: ['The gorge', 'Gravity dam', 'Reservoir', 'Penstock', 'Turbine', 'Spillway', 'Aqueduct'],
  8: ['Coagulation', 'Flocculation', 'Sedimentation', 'Filtration', 'Clear well', 'The plant operator'],
  9: ['Gravity sewer', 'Primary settling', 'Aeration tank', 'Receiving water', 'Digester gas'],
  10: ['Coal seam', 'Oil-bearing rock', 'Gas reservoir', 'Mine', 'Pipeline', 'Turbine hall', 'Emission control'],
  11: ['Fuel', 'Boiler', 'Turbine', 'Generator', 'Condenser', 'To the grid'],
  12: ['Containment', 'Gas turbine', 'Heat recovery boiler', 'Steam turbine'],
  13: ['Wind turbine', 'Photovoltaics', 'Storage', 'Grid connection'],
  14: ['Generator', 'Step-up transformer', 'Transmission tower', 'Step-down transformer', 'The last kilometre'],
  15: ['Substation', 'Distribution pole', 'Pole transformer', 'Fuse and recloser', 'Service drop and panel'],
  16: ['Evaporator', 'Compressor', 'Condenser', 'Expansion valve', 'The load', 'The loop'],
  17: ['Return air', 'Filtration', 'Cooling coil', 'Heating coil', 'Supply duct', 'The occupied room', 'Heat recovery ventilator'],
  18: ['The envelope', 'Insulation', 'The heated space', 'The air leaks'],
  19: ['The building as collector', 'South glazing', 'The overhang', 'Thermal mass'],
  20: ['The instrument', 'The exchange', 'The switch', 'The voice band', 'Loop power'],
  21: ['A link', 'Network node', 'Backbone router', 'Access network'],
  22: ['Cell 1', 'Cell 2', 'Cell 3', 'Handover'],
  23: ['The ground segment', 'The spacecraft', 'Low orbit', 'Geostationary', 'Ground station'],
  24: ['The lever', 'The fulcrum', 'The effort', 'The load'],
  25: ['The handle', 'Ribs for grip', 'Wrist torque'],
  26: ['Cylinder block', 'The cylinder', 'Crankshaft', 'Intake valve', 'Exhaust valve'],
  27: ['Driving gear', 'Driven gear', 'Torque', 'Speed'],
  28: ['Engine', 'Gearbox', 'Universal joint', 'Differential', 'Road wheel'],
  29: ['The vehicle', 'The friction budget', 'Stopping distance'],
  30: ['Subgrade', 'Sub-base', 'Base course', 'Surface course', 'Load spreading', 'Drainage'],
  31: ['A car in the flow', 'The fundamental diagram', 'Flow vs density', 'The operating point'],
  32: ['Abutment', 'Deck', 'Diagonal', 'Top chord', 'Live load'],
  33: ['Overburden', 'The surface', 'Cutterhead', 'Shield', 'Segmental lining', 'Portal'],
  34: ['Ballast', 'Sleeper', 'Rail', 'Bogie', 'The vehicle'],
  35: ['The sorting line', 'Recycling', 'Organics', 'Landfill', 'The mound', 'Back into manufacturing'],
  36: ['Whole-life carbon', 'The building you have', 'Deep retrofit', 'Demolish and rebuild', 'The building you could have']
};

export class StoryController {
  /* v3: beatParts / quizBeats / next are optional per-collection overrides.
     The 36 original lectures keep using the two hand-written maps below;
     the Heritage Collection supplies its own data, so a new collection no
     longer needs an edit to this controller. */
  constructor({ n, lecture, controls = [], onExplore = null, beatParts = null, quizBeats = null, next = null }) {
    this.n = n;
    this.l = lecture;
    this.controls = controls;
    this.onExplore = onExplore;
    this.beatParts = beatParts;
    this.quizBeats = quizBeats;
    this.next = next;
    this.$ = (s) => document.querySelector(s);

    this.overlay = this.$('#story-mode');
    this.shell = this.$('#story-shell');
    this.stage = this.$('#story-stage');
    this.stageHolder = this.$('#story-canvas');
    this.textPane = this.$('#story-text');
    this.bars = this.$('#story-bars');
    this.rail = this.$('#story-rail');
    this.caption = this.$('#story-caption');
    this.recap = this.$('#story-recap');

    this.beat = 0;
    this.pendingBeat = 0;
    this.scene = null;
    this.hud = null;
    this.quizScore = 0;
    this.quizAsked = new Set();
    this.answered = new Map();
    this.follow = true;
    this.narrate = false;
    this.speed = 1;
    this.auto = false;
    this.elapsed = 0;
    this.duration = 12000;
    this.lastTs = 0;
    this.raf = null;
    this.destroyed = false;

    this.buildStaticUI();
    this.bind();
  }

  /* --------------------------------------------------------------- UI */
  buildStaticUI() {
    const len = this.l.story.length;
    this.bars.innerHTML = this.l.story.map((s, i) =>
      `<button data-b="${i}" aria-label="Beat ${pad(i + 1)}: ${esc(s.head)}" title="${esc(s.era)} — ${esc(s.head)}">${esc(s.era)}</button>`
    ).join('');
    this.rail.innerHTML = this.l.story.map((s, i) =>
      `<button data-b="${i}" title="${esc(s.era)} — ${esc(s.head)}" aria-label="Jump to beat ${i + 1}"><span>${pad(i + 1)}</span></button>`
    ).join('');
    const synth = window.speechSynthesis;
    if (!synth) {
      const b = this.$('#story-narrate');
      if (b) { b.disabled = true; b.title = 'Narration is not available in this browser'; b.classList.add('unavailable'); }
    }
    this.$('#story-follow').setAttribute('aria-pressed', String(this.follow));
    this.$('#story-speed').textContent = this.speedLabel();
    this.$('#story-recap-next').hidden = this.n >= 36;
  }

  speedLabel() { return (this.speed === 1 ? '1×' : this.speed === 1.5 ? '1.5×' : '2×'); }

  bind() {
    this.handlers = [];
    const on = (el, ev, fn) => { if (el) { el.addEventListener(ev, fn); this.handlers.push([el, ev, fn]); } };

    on(this.$('#story-open-btn'), 'click', () => this.open(0));
    on(this.$('#story-close'), 'click', () => this.close());
    on(this.$('#story-explore'), 'click', () => this.explore());
    on(this.$('#story-prev'), 'click', () => { this.stopAuto(); this.showBeat(this.beat - 1); });
    on(this.$('#story-next'), 'click', () => {
      this.stopAuto();
      if (this.beat >= this.l.story.length - 1) this.finish();
      else this.showBeat(this.beat + 1);
    });
    on(this.$('#story-play'), 'click', () => this.togglePlay());
    on(this.$('#story-speed'), 'click', () => {
      this.speed = this.speed === 1 ? 1.5 : this.speed === 1.5 ? 2 : 1;
      this.$('#story-speed').textContent = this.speedLabel();
      if (this.auto) this.flash('Playback ' + this.speedLabel());
    });
    on(this.$('#story-follow'), 'click', () => this.toggleFollow());
    on(this.$('#story-narrate'), 'click', () => this.toggleNarration());
    on(this.bars, 'click', (e) => {
      const b = e.target.closest('button');
      if (b) { this.stopAuto(); this.showBeat(Number(b.dataset.b)); }
    });
    on(this.rail, 'click', (e) => {
      const b = e.target.closest('button');
      if (b) { this.stopAuto(); this.showBeat(Number(b.dataset.b)); }
    });
    on(this.$('#story-opts'), 'click', (e) => {
      const b = e.target.closest('button');
      if (b) this.answerQuiz(b);
    });
    on(this.$('#story-recap-replay'), 'click', () => this.open(0));
    on(this.$('#story-recap-explore'), 'click', () => this.explore());
    on(this.$('#story-recap-next'), 'click', () => {
      this.close();
      location.hash = this.next ? this.next.href : '#/lecture/' + (this.n + 1);
    });
    on(this.$('#story-recap-close'), 'click', () => this.close());

    this.onKey = (e) => this.handleKey(e);
    document.addEventListener('keydown', this.onKey);
  }

  /** Open at a beat. Called by the hero button and by "play from here" links. */
  open(startBeat = 0) {
    if (this.destroyed) return;
    this.pendingBeat = clampInt(startBeat, 0, this.l.story.length - 1);
    this.overlay.hidden = false;
    document.body.classList.add('story-on');
    this.recap.hidden = true;
    this.quizScore = 0;
    this.quizAsked.clear();
    this.answered.clear();
    this.buildScene(() => this.showBeat(this.pendingBeat));
  }

  buildScene(cb) {
    if (this.scene && !this.scene.disposed) { cb(); return; }
    getModelFactory(this.n).then((fac) => {
      if (!fac || this.overlay.hidden || this.destroyed) return;
      this.scene = new SceneMount({
        container: this.stageHolder,
        build: fac.build,
        palette: fac.palette || 'studio',
        ground: fac.ground !== false,
        zoom: (fac.zoom || 1) * 1.18,
        name: fac.id + '-story',
        hotspots: false
      });
      this.scene.selectStrength = 0.5;
      this.scene.api.labels(false);
      this.controls.forEach((c) => this.scene.api.setParam(c.id, c.value));
      /* a story is easier to follow with the model opened up */
      if (this.controls.some((c) => c.id === 'explode')) this.scene.api.setParam('explode', 0.85);
      this.hud = new ModelHUD(this.scene, {
        frame: this.stage,
        tooltip: false, leader: true,
        views: false, tour: false, xray: false, pause: false,
        snapshot: true, fullscreen: false, compact: true,
        fileName: `lecture-${pad(this.n)}-story.png`
      });
      cb();
    }).catch((e) => console.error('[story model]', e));
  }

  close() {
    this.stopAuto();
    this.cancelNarration();
    if (this.hud) { this.hud.destroy(); this.hud = null; }
    if (this.scene) { this.scene.dispose(); this.scene = null; }
    if (this.overlay) this.overlay.hidden = true;
    document.body.classList.remove('story-on');
    this.recap.hidden = true;
  }

  /** Hand the visitor back to the page's own model, on the same part. */
  explore() {
    const id = this.beatFraming(this.beat);
    this.close();
    if (this.onExplore) this.onExplore(id);
  }

  /* ------------------------------------------------------------ beats */
  beatFraming(index) {
    const scene = this.scene;
    const parts = scene ? scene.api.parts() : [];
    const list = this.beatParts || BEAT_PARTS[this.n];
    if (list && list.length) {
      const wanted = list[index % list.length];
      const byId = parts.find((p) => p.id === wanted);
      if (byId) return byId.id;
      const byTitle = parts.find((p) => p.title.toLowerCase() === String(wanted).toLowerCase());
      if (byTitle) return byTitle.id;
    }
    if (!parts.length) return null;
    return parts[index % parts.length].id;
  }

  showBeat(i) {
    const len = this.l.story.length;
    this.beat = clampInt(i, 0, len - 1);
    const sb = this.l.story[this.beat];
    const quizHere = (this.quizBeats || QUIZ_BEATS[this.n] || []).includes(this.beat);

    this.$('#story-count').textContent = `Beat ${pad(this.beat + 1)} / ${pad(len)} · ${esc(sb.era)}`;
    this.$('#story-era').textContent = sb.era;
    this.$('#story-head').textContent = sb.head;
    this.$('#story-body').textContent = sb.text;
    this.$('#story-prev').disabled = this.beat === 0;
    this.$('#story-next').textContent = this.beat === len - 1 ? 'Finish ✓' : 'Next →';

    /* restart the text transition */
    this.textPane.classList.remove('beat-in');
    void this.textPane.offsetWidth;
    this.textPane.classList.add('beat-in');

    this.bars.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === this.beat)));
    this.rail.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === this.beat)));
    const activeRail = this.rail.querySelector(`[data-b="${this.beat}"]`);
    if (activeRail) activeRail.scrollIntoView({ block: 'nearest', inline: 'nearest' });

    /* timing: longer text gets longer, then the visitor's speed multiplier */
    this.duration = clamp(6500 + sb.text.length * 44, 9000, 20000);
    this.elapsed = 0;
    this.lastTs = performance.now();
    this.updateProgress(0);

    const scene = this.scene;
    const id = this.beatFraming(this.beat);
    if (scene) {
      if (id) scene.api.select(id);
      else scene.api.clearSelection();
      scene.selectStrength = quizHere ? 0.18 : 0.5;
      scene.api.isolate(!quizHere);
      const part = scene.api.parts().find((p) => p.id === id);
      if (part) {
        this.caption.innerHTML = `<b>${esc(part.title)}</b><span>${esc((part.text || '').slice(0, 120))}${(part.text || '').length > 120 ? '…' : ''}</span>`;
        this.caption.hidden = quizHere;
      } else {
        this.caption.hidden = true;
      }
      /* on a quiz beat keep the whole model in view: drifting the camera to
         the answer would give the question away */
      if (this.follow && part && !quizHere) {
        this.framePart(part.object);
      } else {
        scene.resetView(true);
      }
    }
    if (this.hud) this.hud.setLeaderEnabled(!quizHere && !!id);

    const box = this.$('#story-puzzle');
    box.dataset.done = '0';
    box.hidden = false;
    this.buildQuiz(this.beat, quizHere);
    this.updateHint();
    this.speak();
    this.recap.hidden = true;
  }

  /* A gentle drift toward the part, not a hard zoom: the whole assembly stays
     legible while the eye is pulled to the thing the beat is talking about. */
  framePart(object) {
    const s = this.scene;
    if (!s || !s.home) return;
    const box = s.objectBox(object);
    if (!box) return;
    const THREE = s.api.THREE;
    const centre = box.getCenter(new THREE.Vector3());
    const target = s.home.target.clone().lerp(centre, 0.55);
    const dir = new THREE.Vector3(0.62, 0.40, 0.90).normalize();
    const dist = s.home.dist * 0.98;
    s.flyTo(target.clone().add(dir.multiplyScalar(dist)), target, 1.05);
  }

  updateHint() {
    const q = this.quizAsked.size;
    const hint = this.$('#story-hint');
    if (!hint) return;
    const score = q ? ` · ${this.quizScore}/${q} right` : '';
    hint.textContent = `← → beats · 1–9 jump · Space play · F follow · N narrate · Esc close${score}`;
  }

  /* ------------------------------------------------------------ quiz */
  buildQuiz(beatIndex, quizHere) {
    const box = this.$('#story-puzzle');
    const optsEl = this.$('#story-opts');
    const afterEl = this.$('#story-after');
    afterEl.hidden = true;
    afterEl.innerHTML = '';
    if (!quizHere) { box.hidden = true; return; }
    box.hidden = false;
    if (this.answered.has(beatIndex)) {
      const a = this.answered.get(beatIndex);
      optsEl.innerHTML = '';
      afterEl.hidden = false;
      afterEl.innerHTML = a.right
        ? `<b>Correct — ${esc(a.correct)}.</b> Already answered on this pass.`
        : `<b>${esc(a.correct)}.</b> Already answered on this pass.`;
      box.dataset.done = '1';
      return;
    }

    const correctId = this.beatFraming(beatIndex);
    const parts = this.scene ? this.scene.api.parts() : [];
    const correct = parts.find((p) => p.id === correctId);
    if (!correct) { box.hidden = true; return; }
    const pool = parts.filter((p) => p.title !== correct.title);
    const picks = [];
    for (let k = 0; picks.length < 2 && pool.length && k < 40; k++) {
      const cand = pool[(beatIndex * 7 + k * 5 + this.n) % pool.length];
      if (!picks.some((p) => p.title === cand.title)) picks.push(cand);
    }
    const options = [correct, ...picks].sort((a, b) => (a.title > b.title ? 1 : -1));
    box.dataset.correct = correct.title;
    optsEl.innerHTML = options.map((o) => `<button data-t="${esc(o.title)}">${esc(o.title)}</button>`).join('');
    this.quizAsked.add(beatIndex);
  }

  answerQuiz(btn) {
    const box = this.$('#story-puzzle');
    if (box.dataset.done === '1') return;
    box.dataset.done = '1';
    const correct = box.dataset.correct;
    const right = btn.dataset.t === correct;
    if (right) this.quizScore += 1;
    this.answered.set(this.beat, { correct, right });
    btn.classList.add(right ? 'right' : 'wrong');
    this.$('#story-opts').querySelectorAll('button').forEach((b) => {
      if (b.dataset.t === correct) b.classList.add('right');
      b.disabled = true;
    });
    this.caption.hidden = false;
    if (this.scene) {
      this.scene.selectStrength = 0.5;
      this.scene.api.isolate(true);
    }
    if (this.hud) this.hud.setLeaderEnabled(true);
    const after = this.$('#story-after');
    after.hidden = false;
    after.innerHTML = right ? `<b>That's it — ${esc(correct)}.</b>` : `<b>Not quite: it's ${esc(correct)}.</b> The model has it lit up.`;
    this.updateHint();
  }

  /* --------------------------------------------------------- autoplay */
  togglePlay() {
    if (this.auto) this.stopAuto();
    else this.startAuto();
  }

  startAuto() {
    if (this.auto || this.overlay.hidden) return;
    this.auto = true;
    const btn = this.$('#story-play');
    btn.setAttribute('aria-pressed', 'true');
    btn.textContent = 'Pause ❚❚';
    this.lastTs = performance.now();
    const step = (ts) => {
      if (!this.auto || this.destroyed) return;
      const dt = Math.min(Math.max(0, ts - this.lastTs), 120);
      this.lastTs = ts;
      this.elapsed += dt * this.speed;
      this.updateProgress(this.elapsed / this.duration);
      if (this.elapsed >= this.duration) {
        if (this.beat < this.l.story.length - 1) this.showBeat(this.beat + 1);
        else this.finish();
      }
      if (this.auto) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  stopAuto() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
    this.auto = false;
    const btn = this.$('#story-play');
    if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.textContent = 'Play ▸'; }
  }

  updateProgress(k) {
    const fill = this.$('#story-progress-fill');
    if (fill) fill.style.width = (clamp(k, 0, 1) * 100).toFixed(2) + '%';
    const bar = this.$('#story-progress');
    if (bar) bar.setAttribute('aria-valuenow', String(Math.round(clamp(k, 0, 1) * 100)));
  }

  /* -------------------------------------------------------- narration */
  toggleNarration() {
    if (!window.speechSynthesis) return;
    this.narrate = !this.narrate;
    const b = this.$('#story-narrate');
    b.setAttribute('aria-pressed', String(this.narrate));
    b.textContent = this.narrate ? 'Narrate ●' : 'Narrate ○';
    if (this.narrate) this.speak();
    else this.cancelNarration();
  }

  speak() {
    if (!this.narrate || !window.speechSynthesis || this.overlay.hidden) return;
    const synth = window.speechSynthesis;
    this.cancelNarration();
    const sb = this.l.story[this.beat];
    /* v3.2 · Arabic mode speaks a short Arabic caption (the long-form prose
       stays English); otherwise the original full English beat is narrated. */
    const arabic = currentLang() === 'ar';
    const spoken = arabic
      ? `${tr(this.l.title)}. ${tr(sb.head)}. ${tr(sb.era)}.`
      : `${sb.head}. ${sb.text}`;
    const u = new SpeechSynthesisUtterance(spoken);
    u.lang = arabic ? 'ar-SA' : 'en-US';
    u.rate = 0.96 * this.speed;
    u.pitch = 1;
    try { synth.speak(u); } catch (e) { /* some browsers refuse */ }
  }

  cancelNarration() {
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
  }

  toggleFollow() {
    this.follow = !this.follow;
    const b = this.$('#story-follow');
    b.setAttribute('aria-pressed', String(this.follow));
    b.textContent = this.follow ? 'Follow part ●' : 'Whole model ○';
    if (this.scene) {
      const id = this.beatFraming(this.beat);
      const part = this.scene.api.parts().find((p) => p.id === id);
      if (this.follow && part) this.framePart(part.object);
      else this.scene.resetView(true);
    }
  }

  /* ------------------------------------------------------------ recap */
  finish() {
    this.stopAuto();
    this.cancelNarration();
    markStory(this.n, this.quizScore, this.quizAsked.size);
    const best = getStory(this.n);
    const q = this.quizAsked.size;
    this.$('#story-recap-title').textContent = 'Story complete';
    const nextWord = this.next ? 'invention' : 'lecture';
    this.$('#story-recap-body').innerHTML =
      `<b>${this.l.story.length} beats</b> of ${esc(this.l.title)}. ` +
      (q ? `You got <b>${this.quizScore} of ${q}</b> part questions right${best && best.best > this.quizScore ? ` — best so far ${best.best}` : ''}. ` : '') +
      `The model is yours now: orbit it, isolate a part, or take the next ${nextWord}.`;
    const nextBtn = this.$('#story-recap-next');
    if (this.next) {
      nextBtn.hidden = !this.next.href;
      if (!nextBtn.hidden) nextBtn.textContent = this.next.label || 'Next →';
    } else {
      nextBtn.hidden = this.n >= 36;
      if (!nextBtn.hidden) nextBtn.textContent = `Next lecture ${pad(this.n + 1)} →`;
    }
    this.recap.hidden = false;
    this.updateHint();
  }

  flash(text) {
    const el = this.$('#story-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 1700);
  }

  /* --------------------------------------------------------- keyboard */
  handleKey(e) {
    if (this.destroyed || this.overlay.hidden || e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return;
    const len = this.l.story.length;
    const k = e.key;
    /* let a focused button handle its own Space / Enter instead of double-firing */
    if ((k === ' ' || k === 'Enter') && e.target && e.target.tagName === 'BUTTON') return;
    if (k === 'Escape') { e.preventDefault(); this.close(); return; }
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') {
      e.preventDefault(); this.stopAuto();
      if (this.beat < len - 1) this.showBeat(this.beat + 1); else this.finish();
      return;
    }
    if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); this.stopAuto(); this.showBeat(this.beat - 1); return; }
    if (k === 'Home') { e.preventDefault(); this.stopAuto(); this.showBeat(0); return; }
    if (k === 'End') { e.preventDefault(); this.stopAuto(); this.showBeat(len - 1); return; }
    if (/^[1-9]$/.test(k)) { e.preventDefault(); this.stopAuto(); this.showBeat(clampInt(Number(k) - 1, 0, len - 1)); return; }
    const low = k.toLowerCase();
    if (low === 'p') { e.preventDefault(); this.togglePlay(); }
    else if (low === 'f') { e.preventDefault(); this.toggleFollow(); }
    else if (low === 'n') { e.preventDefault(); this.toggleNarration(); }
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.close();
    this.handlers.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
    document.removeEventListener('keydown', this.onKey);
    clearTimeout(this._toastTimer);
  }
}

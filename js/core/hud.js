// Everyday Engineering — model HUD (v2)
// A small, shared overlay that gives every mounted model the same interaction
// vocabulary: hover tooltip, a callout that tracks the selected part, named
// camera presets, an automatic part tour, x-ray, animation pause, PNG export,
// fullscreen and keyboard shortcuts.
//
// It never owns the scene — it only listens to SceneMount's callbacks, chaining
// whatever the page already had hooked up.

const VIEW_ORDER = ['iso', 'front', 'side', 'top', 'back', 'left', 'right'];
const VIEW_LABEL = { iso: 'Iso', front: 'Front', side: 'Side', top: 'Top', back: 'Back', left: 'Left', right: 'Right' };

const isTyping = (e) => {
  const t = e.target;
  return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
};

export class ModelHUD {
  constructor(mount, opts = {}) {
    this.mount = mount;
    this.opts = {
      frame: mount.container,
      tooltip: true,
      leader: true,
      views: true,
      tour: true,
      xray: true,
      pause: true,
      snapshot: true,
      fullscreen: true,
      explode: true,
      labels: true,
      keyboard: false,
      compact: false,
      fileName: (mount.name || 'everyday-engineering') + '.png',
      onState: null,
      ...opts
    };
    this.frame = this.opts.frame;
    /* The overlay lives on the outer frame, not inside the canvas holder: the
       holder is a stacking context of its own and would trap the HUD beneath
       the page's badges and hint line. */
    this.layerParent = this.opts.layerParent || this.frame;
    this.selected = null;
    this.leaderEnabled = this.opts.leader;
    this.tooltipEnabled = this.opts.tooltip;
    this.xrayOn = false;
    this.paused = false;
    this.explodeOn = false;
    this.explodeRaf = null;
    this.explodeTimer = null;
    /* v3.3 · separation scrubber and the fitted-camera bookkeeping. */
    this.explodePanel = null;
    this.explodeRange = null;
    this.explodeOut = null;
    this.explodePlan = [];
    this.explodeParts = [];
    this.explodeBadges = [];
    this.explodeShownStep = -1;
    /* v3.5 · staged playback and stage track. */
    this.explodePlayback = { active: false, dir: 1, raf: 0, token: 0 };
    this.explodePanelSeen = false;
    this.explodePlayBtn = null;
    this.explodeReverseBtn = null;
    this.stageSegments = [];
    this.explodeFramed = false;
    this.explodeBaseDist = null;
    this.badgeWrap = null;
    this.explodeBadges = [];
    /* v3.2: adopt the scene's own label state (story mode starts hidden). */
    this.labelsOn = this.mount.api.labelsValue ? this.mount.api.labelsValue() !== false : true;
    this.tourTimer = null;
    this.tourIndex = 0;
    this.viewIndex = 0;
    this.destroyed = false;

    /* ------------------------------------------------------------- DOM */
    const layer = document.createElement('div');
    layer.className = 'hud-layer' + (this.opts.compact ? ' compact' : '');
    this.layer = layer;

    if (this.tooltipEnabled) {
      const tip = document.createElement('div');
      tip.className = 'hud-tip';
      tip.setAttribute('role', 'tooltip');
      const strong = document.createElement('b');
      const body = document.createElement('span');
      tip.append(strong, body);
      layer.appendChild(tip);
      this.tip = tip;
      this.tipTitle = strong;
      this.tipBody = body;
    }

    if (this.leaderEnabled) {
      const dot = document.createElement('div');
      dot.className = 'hud-dot';
      const tag = document.createElement('div');
      tag.className = 'hud-tag';
      layer.append(dot, tag);
      this.dot = dot;
      this.tag = tag;
    }

    const tools = document.createElement('div');
    tools.className = 'hud-tools';
    layer.appendChild(tools);
    this.tools = tools;
    this.buildTools(tools);
    if (this.opts.explode && typeof mount.api.explode === 'function') this.buildExplodePanel(layer);

    const toast = document.createElement('div');
    toast.className = 'hud-toast';
    layer.appendChild(toast);
    this.toastEl = toast;

    this.layerParent.appendChild(layer);

    /* ------------------------------------------- callback chaining */
    this.prevPointer = mount.api.onPointer;
    this.prevSelect = mount.api.onSelect;
    this.prevFrame = mount.onFrame;
    mount.api.onPointer = (p) => { this.onPointer(p); this.prevPointer && this.prevPointer(p); };
    mount.api.onSelect = (d, o) => { this.onSelect(d, o); this.prevSelect && this.prevSelect(d, o); };
    mount.onFrame = (dt, t) => { this.onFrame(); this.prevFrame && this.prevFrame(dt, t); };

    this.onDown = () => this.stopTour();
    mount.canvas.addEventListener('pointerdown', this.onDown);
    /* keyboard shortcuts only while the visitor is actually with this model */
    this.hot = false;
    this.onEnter = () => { this.hot = true; };
    this.onLeave = () => { this.hot = false; };
    this.frame.addEventListener('pointerenter', this.onEnter);
    this.frame.addEventListener('pointerleave', this.onLeave);

    this.onFsChange = () => {
      const on = document.fullscreenElement === this.frame;
      const b = tools.querySelector('[data-a="full"]');
      if (b) b.setAttribute('aria-pressed', String(on));
      setTimeout(() => mount.resize(), 140);
    };
    document.addEventListener('fullscreenchange', this.onFsChange);

    if (this.opts.keyboard) {
      this.onKey = (e) => this.handleKey(e);
      document.addEventListener('keydown', this.onKey);
    }
  }

  button(tools, action, label, title, toggle = false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hud-btn';
    b.dataset.a = action;
    b.textContent = label;
    b.title = title;
    b.setAttribute('aria-label', title);
    if (toggle) b.setAttribute('aria-pressed', 'false');
    tools.appendChild(b);
    return b;
  }

  buildTools(tools) {
    const o = this.opts;
    if (o.views) {
      const group = document.createElement('div');
      group.className = 'hud-group';
      tools.appendChild(group);
      if (!o.compact) {
        VIEW_ORDER.slice(0, 4).forEach((v, i) => {
          const b = this.button(group, 'view:' + v, VIEW_LABEL[v], v === 'iso' ? 'Isometric view (1)' : `${VIEW_LABEL[v]} view (${i + 1})`);
          if (v === 'iso') b.classList.add('on');
        });
        /* Presets 5–7 stay reachable from the cycle control and number keys
           without crowding a narrow model sidebar with seven buttons. */
        this.button(group, 'cycleview', '↻ Views', 'Cycle camera view — Back, Left, Right');
      } else {
        this.button(group, 'cycleview', '↻ Views', 'Cycle camera view — Back, Left, Right');
      }
    }
    if (o.tour) this.button(tools, 'tour', o.compact ? 'Tour' : '▶ Tour parts', 'Walk through every part (T)', true);
    if (o.xray) this.button(tools, 'xray', 'X-ray', 'See inside the assembly (X)', true);
    if (o.explode) this.button(tools, 'explode', 'Explode', 'Separate every part (E) · scrub with [ and ] · steps with , and .', true);
    if (o.labels) {
      const b = this.button(tools, 'labels', 'Labels', 'Show or hide the 3D labels (L)', true);
      b.setAttribute('aria-pressed', String(this.labelsOn));
    }
    if (o.pause) this.button(tools, 'pause', 'Pause', 'Pause motion (P)', true);
    if (o.snapshot) this.button(tools, 'snap', 'PNG', 'Save a PNG of this view (S)');
    if (o.fullscreen) this.button(tools, 'full', '⤢', 'Fullscreen model (F)', true);

    tools.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const a = b.dataset.a;
      if (a.startsWith('view:')) this.setView(a.slice(5), b);
      else if (a === 'cycleview') this.cycleView(b);
      else if (a === 'tour') this.toggleTour(b);
      else if (a === 'xray') this.toggleXray(b);
      else if (a === 'explode') this.toggleExplode(b);
      else if (a === 'labels') this.toggleLabels(b);
      else if (a === 'pause') this.togglePause(b);
      else if (a === 'snap') this.saveImage();
      else if (a === 'full') this.toggleFullscreen();
    });
  }

  /* ------------------------------------------------------------- views */
  setView(name, btn) {
    this.mount.setView(name);
    this.viewIndex = Math.max(0, VIEW_ORDER.indexOf(name));
    this.tools.querySelectorAll('[data-a^="view:"]').forEach((b) => {
      b.classList.toggle('on', b.dataset.a === 'view:' + name);
    });
    const cyc = this.tools.querySelector('[data-a="cycleview"]');
    if (cyc) cyc.textContent = '◱ ' + VIEW_LABEL[name];
    if (btn) btn.blur();
  }

  cycleView(btn) {
    this.viewIndex = (this.viewIndex + 1) % VIEW_ORDER.length;
    const name = VIEW_ORDER[this.viewIndex];
    this.mount.setView(name);
    btn.textContent = '◱ ' + VIEW_LABEL[name];
  }

  /* -------------------------------------------------------------- tour */
  uniqueParts() {
    const seen = new Set();
    return this.mount.api.parts().filter((p) => (seen.has(p.title) ? false : (seen.add(p.title), true)));
  }

  toggleTour(btn) {
    if (this.tourTimer) { this.stopTour(); return; }
    const parts = this.uniqueParts();
    if (parts.length < 2) { this.flash('Only one part in this model'); return; }
    this.tourIndex = 0;
    const step = () => {
      const p = parts[this.tourIndex % parts.length];
      this.mount.api.select(p.id);
      this.mount.focusOn(p.object, 1.3);
      this.tourIndex += 1;
    };
    step();
    this.tourTimer = setInterval(step, 3600);
    btn.setAttribute('aria-pressed', 'true');
    this.flash('Tour running — click the model to stop');
  }

  stopTour() {
    if (!this.tourTimer) return;
    clearInterval(this.tourTimer);
    this.tourTimer = null;
    const b = this.tools.querySelector('[data-a="tour"]');
    if (b) b.setAttribute('aria-pressed', 'false');
  }

  /* ------------------------------------------------------------ toggles */
  toggleXray(btn) {
    this.xrayOn = !this.xrayOn;
    this.mount.api.xray(this.xrayOn);
    btn.setAttribute('aria-pressed', String(this.xrayOn));
    this.opts.onState && this.opts.onState({ xray: this.xrayOn });
  }

  setXray(on) {
    this.xrayOn = !!on;
    this.mount.api.xray(this.xrayOn);
    const b = this.tools.querySelector('[data-a="xray"]');
    if (b) b.setAttribute('aria-pressed', String(this.xrayOn));
  }

  /* ------------------------------------------------------ exploded view */
  /* v3.4 · the panel is a disassembly sheet, not just a slider. It shows the
     model's own ordered removal steps, the parts involved in the current step
     and, on click, that part's engineering description. A single funnel —
     paintExplode() — keeps the scene, ARIA state, readout, step caption,
     balloons and camera framing from ever disagreeing. */
  buildExplodePanel(layer) {
    const api = this.mount.api;
    this.explodePlan = api.explodePlan ? api.explodePlan() : [];
    this.explodeParts = api.parts ? api.parts() : [];
    const specInfo = api.explodeInfo ? api.explodeInfo() : null;

    const panel = document.createElement('div');
    panel.className = 'hud-explode';
    panel.setAttribute('role', 'group');
    const id = 'ee-explode-' + Math.random().toString(36).slice(2, 9);

    /* The sheet is compact until the visitor asks for the part list. A wide
       permanent panel would hide the very model it is annotating. */
    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'hud-explode-head';
    head.title = 'Show or hide step parts';
    head.setAttribute('aria-label', 'Show or hide step parts');
    head.setAttribute('aria-expanded', 'false');
    head.appendChild(document.createTextNode('Disassembly'));
    const total = document.createElement('span');
    total.className = 'hud-explode-count';
    total.textContent = this.explodePlan.length + ' steps';
    const chevron = document.createElement('i');
    chevron.className = 'hud-explode-chevron';
    chevron.textContent = '⌄';
    head.append(total, chevron);
    head.addEventListener('click', () => this.toggleExplodeDetails());

    const label = document.createElement('label');
    label.className = 'hud-explode-label';
    label.htmlFor = id;
    label.appendChild(document.createTextNode('Separation'));
    const out = document.createElement('output');
    out.className = 'hud-explode-value';
    out.textContent = '0%';
    label.appendChild(out);

    const range = document.createElement('input');
    range.type = 'range';
    range.min = '0';
    range.max = '100';
    range.step = '1';
    range.value = '0';
    range.id = id;
    range.className = 'hud-explode-range';
    range.setAttribute('aria-label', 'Exploded view separation');
    range.title = 'Drag to set how far the parts separate ([ and ])';
    range.addEventListener('input', () => this.scrubExplode(Number(range.value) / 100));

    /* Step navigator ------------------------------------------------- */
    const stepRow = document.createElement('div');
    stepRow.className = 'hud-step-row';
    const mk = (txt, title, cls) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.textContent = txt;
      b.title = title;
      b.setAttribute('aria-label', title);
      return b;
    };
    const reverse = mk('↶', 'Reassemble in reverse', 'hud-step-btn hud-step-reverse');
    const play = mk('▶', 'Play disassembly', 'hud-step-btn hud-step-play');
    const prev = mk('‹', 'Previous step', 'hud-step-btn');
    const next = mk('›', 'Next step', 'hud-step-btn');
    reverse.addEventListener('click', () => this.playExplode(-1));
    play.addEventListener('click', () => {
      if (this.explodePlayback.active && this.explodePlayback.dir > 0) this.stopExplodePlayback();
      else this.playExplode(1);
    });
    prev.addEventListener('click', () => this.nudgeExplodeStep(-1));
    next.addEventListener('click', () => this.nudgeExplodeStep(1));
    const info = document.createElement('div');
    info.className = 'hud-step-info';
    const stepNum = document.createElement('b');
    stepNum.className = 'hud-step-num';
    const stepLabel = document.createElement('span');
    stepLabel.className = 'hud-step-label';
    info.append(stepNum, stepLabel);
    stepRow.append(reverse, play, prev, info, next);

    /* Per-stage progress: one segment per removal step, filled from the
       scene's own stage timeline (not from the global slider value). */
    const track = document.createElement('div');
    track.className = 'hud-stage-track';
    track.setAttribute('role', 'img');
    track.setAttribute('aria-label', 'Assembly stages');
    track.title = 'Assembly stages';
    this.stageSegments = [];
    this.explodePlan.forEach(() => {
      const seg = document.createElement('i');
      const fill = document.createElement('b');
      seg.appendChild(fill);
      track.appendChild(seg);
      this.stageSegments.push(fill);
    });

    const list = document.createElement('ul');
    list.className = 'hud-step-parts';
    const detail = document.createElement('div');
    detail.className = 'hud-part-detail';

    /* The plans are explicitly provisional: no measured service drawing
       exists for these teaching reconstructions. */
    const note = document.createElement('p');
    note.className = 'hud-provisional';
    note.textContent = 'Provisional sequence · inferred from part ids and positions';
    note.title = 'Inferred from part ids and world centres; not a measured assembly drawing';
    note.classList.toggle('hide', !(specInfo && specInfo.provisional));

    panel.append(head, label, range, stepRow, track, list, detail, note);
    layer.appendChild(panel);

    this.explodePanel = panel;
    this.explodeRange = range;
    this.explodeOut = out;
    this.explodeStepNum = stepNum;
    this.explodeStepLabel = stepLabel;
    this.explodeStepList = list;
    this.explodeDetail = detail;
    this.explodeDetailsBtn = head;
    this.explodePlayBtn = play;
    this.explodeReverseBtn = reverse;
    this.explodeShownStep = -1;
    this.buildExplodeBadges(layer, this.explodeParts);
    this.syncExplodeStep(true);
    this.syncStageTrack();
    this.syncPlayButton();
  }

  /* Numbered balloons sit on the parts. Clicking one opens that part's
     description in the panel — the per-model "detailing" the exploded view
     is for. Text nodes are ordinary DOM text, so i18n translates the part
     vocabulary along with everything else. */
  buildExplodeBadges(layer, parts) {
    if (!parts || parts.length < 2 || parts.length > 16) return;
    const wrap = document.createElement('div');
    wrap.className = 'hud-part-badges';
    layer.appendChild(wrap);
    this.badgeWrap = wrap;
    this.explodeBadges = parts.map((p, i) => {
      const el = document.createElement('div');
      el.className = 'hud-part-badge';
      el.title = p.title || 'Part';
      el.textContent = String(i + 1).padStart(2, '0');
      el.addEventListener('click', () => this.showPartDetail(p));
      wrap.appendChild(el);
      return { el, object: p.object, part: p, index: i };
    });
  }

  toggleExplodeDetails(force) {
    if (!this.explodePanel) return;
    const on = force === undefined ? !this.explodePanel.classList.contains('expanded') : !!force;
    this.explodePanel.classList.toggle('expanded', on);
    if (this.explodeDetailsBtn) this.explodeDetailsBtn.setAttribute('aria-expanded', String(on));
  }

  showPartDetail(p) {
    if (!this.explodeDetail || !p) return;
    this.toggleExplodeDetails(true);
    this.explodePanel.classList.add('show-detail');
    this.explodeDetail.replaceChildren();
    const b = document.createElement('b');
    b.textContent = p.title || 'Part';
    const t = document.createElement('span');
    t.textContent = p.text || '';
    this.explodeDetail.append(b, t);
    this.explodeDetail.classList.add('show');
    this.explodeBadges.forEach((x) => x.el.classList.toggle('picked', x.part === p));
  }

  /** Rebuild the current step's part list only when the step changes. */
  syncExplodeStep(force = false) {
    if (!this.explodePlan || !this.explodePlan.length) return;
    const raw = this.mount.api.explodeInfo ? this.mount.api.explodeInfo().step : 0;
    const i = Math.min(this.explodePlan.length - 1, Math.max(0, raw | 0));
    if (!force && i === this.explodeShownStep) return;
    const s = this.explodePlan[i];
    this.explodeStepLabel.textContent = s.label;
    this.explodeStepNum.textContent = 'Step ' + (i + 1) + ' / ' + this.explodePlan.length;
    if (force || i !== this.explodeShownStep) {
      this.explodeShownStep = i;
      const ids = new Set(s.partIds);
      const active = this.explodeParts.filter((p) => ids.has(p.id));
      this.explodeStepList.replaceChildren();
      active.forEach((p) => {
        const li = document.createElement('li');
        li.textContent = p.title || 'Part';
        li.addEventListener('click', () => this.showPartDetail(p));
        this.explodeStepList.appendChild(li);
      });
      this.explodeDetail.classList.remove('show');
      if (this.explodePanel) this.explodePanel.classList.remove('show-detail');
      this.explodeBadges.forEach((x) => {
        x.el.classList.toggle('active', ids.has(x.part.id));
        x.el.classList.remove('picked');
      });
    }
  }

  nudgeExplodeStep(dir) {
    const n = this.explodePlan ? this.explodePlan.length : 0;
    if (!n) return;
    const cur = this.mount.api.explodeInfo ? this.mount.api.explodeInfo().step : 0;
    const i = Math.max(0, Math.min(n - 1, cur + dir));
    this.setExplodeStep(i);
  }

  setExplodeStep(i) {
    const n = this.explodePlan ? this.explodePlan.length : 0;
    if (!n) return;
    const j = Math.max(0, Math.min(n - 1, i));
    this.scrubExplode(Math.min(1, (j + 0.75) / n));
  }

  updateExplodeBadges() {
    if (!this.badgeWrap || this.mount.disposed) return;
    const show = this.explodeOn && this.labelsOn && this.mount.api.explodeValue() > 0.03;
    this.badgeWrap.classList.toggle('show', !!show);
    if (!show) return;
    const r = this.mount.container.getBoundingClientRect();
    this.explodeBadges.forEach((b) => {
      const p = this.mount.project(b.object);
      if (!p || p.behind || p.x < 0 || p.y < 0 || p.x > r.width || p.y > r.height) {
        b.el.style.opacity = '0';
        return;
      }
      const x = Math.min(Math.max(8, p.x - 10), Math.max(8, r.width - 28));
      const y = Math.min(Math.max(8, p.y - 10), Math.max(8, r.height - 28));
      b.el.style.transform = `translate(${x}px, ${y}px)`;
      b.el.style.opacity = '1';
    });
  }

  syncExplodeLegend() {
    if (this.explodePanel) this.explodePanel.classList.toggle('no-labels', !this.labelsOn);
  }

  /** Fill each stage segment from the scene's per-step progress array. */
  syncStageTrack() {
    if (!this.stageSegments || !this.stageSegments.length) return;
    const prog = this.mount.api.stageProgress ? this.mount.api.stageProgress() : [];
    this.stageSegments.forEach((fill, i) => {
      fill.style.width = Math.round((prog[i] || 0) * 100) + '%';
    });
  }

  syncPlayButton() {
    if (!this.explodePlayBtn) return;
    const active = this.explodePlayback.active && this.explodePlayback.dir > 0;
    this.explodePlayBtn.textContent = active ? '❚❚' : '▶';
    const t = active ? 'Pause disassembly' : 'Play disassembly';
    this.explodePlayBtn.title = t;
    this.explodePlayBtn.setAttribute('aria-label', t);
    this.explodePlayBtn.setAttribute('aria-pressed', String(active));
    if (this.explodeReverseBtn) {
      this.explodeReverseBtn.setAttribute('aria-pressed', String(this.explodePlayback.active && this.explodePlayback.dir < 0));
    }
  }

  /** Time-based, frame-rate-independent playback with exact endpoints. Linear
      progress keeps the slider, stage track and geometry in lockstep; the
      geometry itself still eases each step internally in SceneMount. */
  playExplode(dir) {
    this.explodePanelSeen = true;
    this.stopExplodePlayback();
    const token = ++this.explodePlayback.token;
    let from = this.mount.api.explodeValue ? this.mount.api.explodeValue() : 0;
    const to = dir > 0 ? 1 : 0;
    if (dir > 0 && from > 0.995) { this.paintExplode(0); from = 0; }
    if (dir < 0 && from < 0.005) { this.paintExplode(1); from = 1; }
    const duration = Math.max(500, Math.abs(to - from) * 2600);
    const t0 = performance.now();
    this.explodePlayback.active = true;
    this.explodePlayback.dir = dir;
    const tick = (now) => {
      if (token !== this.explodePlayback.token || this.destroyed) return;
      const k = Math.min(1, (now - t0) / duration);
      this.paintExplode(from + (to - from) * k);
      if (k < 1) this.explodePlayback.raf = requestAnimationFrame(tick);
      else { this.explodePlayback.active = false; this.syncPlayButton(); }
    };
    this.explodePlayback.raf = requestAnimationFrame(tick);
    this.syncPlayButton();
  }

  stopExplodePlayback() {
    this.explodePlayback.token = (this.explodePlayback.token || 0) + 1;
    cancelAnimationFrame(this.explodePlayback.raf);
    this.explodePlayback.active = false;
    this.syncPlayButton();
  }

  paintExplode(amount) {
    const m = this.mount;
    m.api.explode(amount);
    const nowOn = amount > 0.01;
    const btn = this.tools.querySelector('[data-a="explode"]');
    if (btn) btn.setAttribute('aria-pressed', String(nowOn));
    const pct = Math.round(amount * 100);
    if (this.explodeRange && Number(this.explodeRange.value) !== pct) this.explodeRange.value = String(pct);
    if (this.explodeOut) this.explodeOut.textContent = pct + '%';
    if (nowOn) this.explodePanelSeen = true;
    if (this.explodePanel) this.explodePanel.classList.toggle('show', nowOn || this.explodePanelSeen);
    /* The scene widens the framing incrementally from the separation value. */
    this.explodeOn = nowOn;
    this.syncExplodeLegend();
    this.syncExplodeStep();
    this.syncStageTrack();
    this.syncPlayButton();
    this.updateExplodeBadges();
  }

  tweenExplode(to) {
    this.stopExplodePlayback();
    cancelAnimationFrame(this.explodeRaf);
    clearTimeout(this.explodeTimer);
    /* A generation token invalidates any frame already in flight, so a
       throttled tab can never resume a stale tween after the safety snap. */
    const token = (this.explodeToken = (this.explodeToken || 0) + 1);
    const from = this.mount.api.explodeValue ? this.mount.api.explodeValue() : 0;
    const t0 = performance.now();
    const step = (now) => {
      if (token !== this.explodeToken || this.destroyed) return;
      const k = Math.min(1, (now - t0) / 560);
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      this.paintExplode(from + (to - from) * e);
      if (k < 1) this.explodeRaf = requestAnimationFrame(step);
    };
    this.explodeRaf = requestAnimationFrame(step);
    this.explodeTimer = setTimeout(() => {
      if (token !== this.explodeToken) return;
      this.explodeToken++;
      cancelAnimationFrame(this.explodeRaf);
      if (!this.destroyed && Math.abs(this.mount.api.explodeValue() - to) > 0.001) this.paintExplode(to);
    }, 700);
  }

  scrubExplode(v) {
    this.stopExplodePlayback();
    cancelAnimationFrame(this.explodeRaf);
    clearTimeout(this.explodeTimer);
    this.explodeToken = (this.explodeToken || 0) + 1;
    this.paintExplode(Math.max(0, Math.min(1, Number(v) || 0)));
  }

  toggleExplode(btn) {
    const to = this.explodeOn ? 0 : 0.85;
    /* The tool itself closes the sheet; scrubbing to zero keeps it armed so
       playback and reverse remain reachable. */
    if (!to) this.explodePanelSeen = false;
    else this.explodePanelSeen = true;
    this.tweenExplode(to);
    if (btn) btn.setAttribute('aria-pressed', String(to > 0));
    this.flash(to > 0 ? 'Parts separated' : 'Assembly restored');
  }

  toggleLabels(btn) {
    this.labelsOn = !this.labelsOn;
    this.mount.api.labels(this.labelsOn);
    btn.setAttribute('aria-pressed', String(this.labelsOn));
    this.syncExplodeLegend();
    this.flash(this.labelsOn ? 'Labels on' : 'Labels hidden');
  }

  togglePause(btn) {
    this.paused = !this.paused;
    this.mount.api.setPaused(this.paused);
    btn.setAttribute('aria-pressed', String(this.paused));
    btn.textContent = this.paused ? 'Play' : 'Pause';
    this.flash(this.paused ? 'Motion paused' : 'Motion running');
  }

  saveImage() {
    const url = this.mount.snapshot();
    if (!url) { this.flash('Could not export this view'); return; }
    const a = document.createElement('a');
    a.href = url;
    a.download = this.opts.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    this.flash('PNG saved');
  }

  toggleFullscreen() {
    const el = this.frame;
    if (!el || !el.requestFullscreen) { this.flash('Fullscreen not available here'); return; }
    if (document.fullscreenElement === el) document.exitFullscreen?.();
    else el.requestFullscreen().catch(() => this.flash('Fullscreen was blocked'));
  }

  /* ------------------------------------------------------- overlays */
  onPointer(p) {
    if (!this.tooltipEnabled || !this.tip) return;
    if (!p || !p.data) { this.tip.classList.remove('show'); return; }
    const d = p.data;
    this.tipTitle.textContent = d.title || 'Part';
    this.tipBody.textContent = d.text || '';
    const r = this.mount.container.getBoundingClientRect();
    const w = 240;
    const x = Math.min(Math.max(10, p.x + 16), Math.max(10, r.width - w - 10));
    const y = Math.min(Math.max(10, p.y + 16), Math.max(10, r.height - 92));
    this.tip.style.left = x + 'px';
    this.tip.style.top = y + 'px';
    this.tip.classList.add('show');
  }

  onSelect(data, object) {
    this.selected = object || null;
    if (!this.leaderEnabled || !this.tag) return;
    if (!object || !data) {
      this.tag.classList.remove('show');
      this.dot.classList.remove('show');
      return;
    }
    this.tag.textContent = data.title || 'Part';
    this.tag.classList.add('show');
    this.dot.classList.add('show');
  }

  setLeaderEnabled(on) {
    this.leaderEnabled = !!on && this.opts.leader;
    if (!this.leaderEnabled && this.tag) {
      this.tag.classList.remove('show');
      this.dot.classList.remove('show');
    } else if (this.leaderEnabled && this.selected && this.tag) {
      this.tag.classList.add('show');
      this.dot.classList.add('show');
    }
  }

  onFrame() {
    this.updateExplodeBadges();
    this.syncExplodeStep();
    this.syncStageTrack();
    if (!this.leaderEnabled || !this.selected || !this.tag) return;
    if (this.mount.disposed) return;
    const p = this.mount.project(this.selected);
    const r = this.mount.container.getBoundingClientRect();
    if (!p || p.behind || p.x < -60 || p.y < -60 || p.x > r.width + 60 || p.y > r.height + 60) {
      this.tag.classList.remove('show');
      this.dot.classList.remove('show');
      return;
    }
    this.dot.style.left = p.x + 'px';
    this.dot.style.top = p.y + 'px';
    this.tag.style.left = Math.min(Math.max(52, p.x), Math.max(52, r.width - 52)) + 'px';
    this.tag.style.top = Math.max(30, p.y - 46) + 'px';
    this.tag.classList.add('show');
    this.dot.classList.add('show');
  }

  flash(text) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), 1900);
  }

  /* ---------------------------------------------------------- keyboard */
  handleKey(e) {
    if (this.destroyed || e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return;
    if (document.body.classList.contains('story-on')) return;
    if (!this.hot && !this.frame.contains(document.activeElement) && document.fullscreenElement !== this.frame) return;
    const m = this.mount;
    if (m.disposed) return;
    const k = e.key.toLowerCase();
    if (k >= '1' && k <= '7' && this.opts.views) {
      this.setView(VIEW_ORDER[Number(k) - 1]);
      e.preventDefault();
    } else if (k === 'x' && this.opts.xray) {
      const b = this.tools.querySelector('[data-a="xray"]');
      if (b) this.toggleXray(b);
      e.preventDefault();
    } else if (k === 'p' && this.opts.pause) {
      const b = this.tools.querySelector('[data-a="pause"]');
      if (b) this.togglePause(b);
      e.preventDefault();
    } else if (k === 't' && this.opts.tour) {
      const b = this.tools.querySelector('[data-a="tour"]');
      if (b) this.toggleTour(b);
      e.preventDefault();
    } else if (k === 'e' && this.opts.explode) {
      const b = this.tools.querySelector('[data-a="explode"]');
      if (b) this.toggleExplode(b);
      e.preventDefault();
    } else if ((k === '[' || k === ']') && this.opts.explode) {
      const cur = this.mount.api.explodeValue ? this.mount.api.explodeValue() : 0;
      this.scrubExplode(cur + (k === ']' ? 0.1 : -0.1));
      e.preventDefault();
    } else if ((k === ',' || k === '.') && this.opts.explode) {
      this.nudgeExplodeStep(k === '.' ? 1 : -1);
      e.preventDefault();
    } else if (k === 'l' && this.opts.labels) {
      const b = this.tools.querySelector('[data-a="labels"]');
      if (b) this.toggleLabels(b);
      e.preventDefault();
    } else if (k === 's' && this.opts.snapshot) {
      this.saveImage();
      e.preventDefault();
    } else if (k === 'f' && this.opts.fullscreen) {
      this.toggleFullscreen();
      e.preventDefault();
    } else if (k === 'r') {
      m.api.clearSelection();
      m.resetView();
      e.preventDefault();
    }
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.stopTour();
    this.stopExplodePlayback();
    cancelAnimationFrame(this.explodeRaf);
    clearTimeout(this.explodeTimer);
    clearTimeout(this._toastTimer);
    this.mount.canvas.removeEventListener('pointerdown', this.onDown);
    this.frame.removeEventListener('pointerenter', this.onEnter);
    this.frame.removeEventListener('pointerleave', this.onLeave);
    document.removeEventListener('fullscreenchange', this.onFsChange);
    if (this.onKey) document.removeEventListener('keydown', this.onKey);
    this.mount.api.onPointer = this.prevPointer;
    this.mount.api.onSelect = this.prevSelect;
    this.mount.onFrame = this.prevFrame;
    this.layer.remove();
  }
}

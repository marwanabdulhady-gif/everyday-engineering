// Everyday Engineering — the site shell (v2)
// One page, three views: the index, a lecture, and the Lab. Everything is
// rendered from the data files and mounted 3D models; no server needed.
//
// v2: model HUD on every canvas, searchable lecture index + reading progress,
// beat-to-story links, a two-up comparison bench in the Lab, careful mount
// lifecycle, and the upgraded story controller.
import { LECTURES_1 } from './data/lectures-1.js';
import { LECTURES_2 } from './data/lectures-2.js';
import { LECTURES_3 } from './data/lectures-3.js';
import { LECTURES_4 } from './data/lectures-4.js';
import { HERITAGE, CATALOG, CHAPTERS, CHAPTER_PANELS, HERITAGE_SOURCE, heritageByN } from './data/heritage.js';
import { ROBOTICS, roboticsByN, ROBOTICS_SOURCE } from './data/robotics.js';
import { SceneMount } from './core/scene.js';
import { ModelHUD } from './core/hud.js';
import { StoryController } from './core/story.js';
import { getModelFactory } from './models/index.js';
import { getProgress, markVisited, progressSummary } from './core/progress.js';
import { initI18n, currentLang, tr } from './core/i18n.js';

const LECTURES = [...LECTURES_1, ...LECTURES_2, ...LECTURES_3, ...LECTURES_4]
  .sort((a, b) => a.n - b.n);

const DOMAINS = [];
LECTURES.forEach((l) => { if (!DOMAINS.includes(l.domain)) DOMAINS.push(l.domain); });

const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
let mounted = [];
let huds = [];
let activeStory = null;
let revealObserver = null;
let epoch = 0;

const pad = (n) => String(n).padStart(2, '0');

/* sliders show a human value: whole numbers when they can, otherwise two decimals */
function fmt(v, step) {
  if (step >= 1) return String(Math.round(v));
  const d = step < 0.05 ? 2 : 1;
  const s = Number(v).toFixed(d);
  return s.replace(/\.0+$/, '');
}
/* Collection 03 keeps its own numbering (201–224) and its own index. The flags
   are set here once, so every view can branch on `l.robotics` the way it
   already branches on `l.heritage`. */
ROBOTICS.forEach((r, i) => { r.robotics = true; r.index = i + 1; });

/* One lookup for all three collections: heritage is 101–114, robotics 201–224. */
const lec = (n) => LECTURES.find((l) => l.n === n) || heritageByN(n) || roboticsByN(n);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* a tiny event bus: models can announce selections without importing the app */
window.EE_BUS = window.EE_BUS || {
  map: new Map(),
  on(k, fn) { const a = this.map.get(k) || []; a.push(fn); this.map.set(k, a); },
  emit(k, v) { (this.map.get(k) || []).forEach((fn) => fn(v)); }
};

/* ---------------------------------------------------------------- lifecycle */
function teardown() {
  epoch += 1;
  mounted.forEach((m) => { try { m.dispose(); } catch (e) { /* noop */ } });
  mounted = [];
  huds.forEach((h) => { try { h.destroy(); } catch (e) { /* noop */ } });
  huds = [];
  if (activeStory) { try { activeStory.destroy(); } catch (e) { /* noop */ } activeStory = null; }
  if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
  stopLinkCameras();
}

function unmount(m, h) {
  if (h) { try { h.destroy(); } catch (e) {} huds = huds.filter((x) => x !== h); }
  if (m) { try { m.dispose(); } catch (e) {} mounted = mounted.filter((x) => x !== m); }
}

/** Mount a lecture's model, with an optional HUD, and keep it in the ledger. */
function mountModel(container, n, opts = {}) {
  const myEpoch = epoch;
  return getModelFactory(n).then((fac) => {
    if (!fac || epoch !== myEpoch) return null;
    const m = new SceneMount({
      container,
      build: fac.build,
      palette: fac.palette || 'studio',
      ground: fac.ground !== false,
      zoom: fac.zoom || 1,
      name: fac.id + (opts.suffix || ''),
      hotspots: opts.hotspots !== false
    });
    if (epoch !== myEpoch) { m.dispose(); return null; }
    mounted.push(m);
    if (opts.onHover) m.api.onHover = opts.onHover;
    const controls = (lec(n).model && lec(n).model.controls) || [];
    controls.forEach((c) => m.api.setParam(c.id, c.value));
    let h = null;
    if (opts.hud) {
      h = new ModelHUD(m, {
        frame: opts.frame || container,
        fileName: `lecture-${pad(n)}-model.png`,
        ...opts.hud
      });
      huds.push(h);
      if (opts.onHud) opts.onHud(h);
    }
    if (opts.onReady) opts.onReady(m, h);
    return m;
  }).catch((e) => {
    console.error('model', n, e);
    if (container && epoch === myEpoch) {
      container.innerHTML = '<div style="padding:20px;color:#778079;font-size:13px">This model could not be started in your browser.</div>';
    }
    return null;
  });
}

/* ------------------------------------------------------------ page chrome */
function setupReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((e) => e.classList.add('in'));
    return;
  }
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -30px' });
  els.forEach((e) => revealObserver.observe(e));
}

function updateReadProgress() {
  const fill = $('#read-progress-fill');
  if (!fill) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const k = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  fill.style.width = (k * 100).toFixed(2) + '%';
}
window.addEventListener('scroll', updateReadProgress, { passive: true });
window.addEventListener('resize', () => {
  mounted.forEach((m) => m.resize && m.resize());
  updateReadProgress();
});

/* ---------------------------------------------------------------- index view */
function renderIndex() {
  teardown();
  const hero = LECTURES[0];
  const ps = progressSummary(LECTURES.length);
  const prog = getProgress();
  const resume = ps.last && Number(ps.last) <= 36 ? lec(Number(ps.last)) : null;

  view.innerHTML = `
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <div class="eyebrow">A course in the made world</div>
        <h1>${esc(hero.hero.a)}<em>${esc(hero.hero.b)}</em></h1>
        <p class="lede">Every house, tap, socket, road and phone call you used today was designed by someone. This is the story of how each one came to be — and how to think like the people who made them.</p>
        <div class="hero-meta">
          <div><b>36</b><span>lectures, from foundations to systems</span></div>
          <div><b>${36 + HERITAGE.length + ROBOTICS.length}</b><span>interactive 3D models: 36 + ${HERITAGE.length} heritage + ${ROBOTICS.length} robotics</span></div>
          <div><b>${ps.visited}<small>/36</small></b><span>lectures you have opened</span></div>
        </div>
        <div class="hero-actions">
          <a class="btn" href="#/lecture/${resume ? resume.n : 1}">${resume ? `Continue with ${pad(resume.n)} →` : 'Start with 01 →'}</a>
          ${ps.visited ? `<span class="hero-note">${ps.finished} stories finished · your place is saved on this device</span>` : ''}
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="ring"></div><div class="ring"></div><div class="ring"></div>
        <div class="dot"></div>
        <div class="core">✳</div>
        <div class="label-a">History</div>
        <div class="label-b">How it works</div>
      </div>
    </div>
  </section>

  <section class="section" id="lectures">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>The thirty-six lectures</h2>
        <div class="rule"></div>
        <p>Each lecture is a full story: where the idea came from, who made it work, what it does, how engineers reason about it, what went wrong, and where it stands today.</p>
      </div>
      <div class="filters reveal">
        <div class="filters-row" id="filters"></div>
        <label class="search"><span class="sr-only">Search lectures</span><input id="lecture-search" type="search" placeholder="Search 36 lectures…" autocomplete="off"></label>
      </div>
      <div class="grid" id="grid"></div>
      <p class="empty-note" id="empty-note" hidden>No lecture matches that search. Try a domain, a material, or a number.</p>
    </div>
  </section>

  <section class="section alt" id="lab-teaser">
    <div class="wrap lab-strip reveal">
      <div class="lab-canvas"><div id="lab-mini"></div><a class="live-tag" href="#/lecture/24">✳ Live 3D · lecture 24</a></div>
      <div>
        <div class="eyebrow">The Lab</div>
        <h2 style="font-size:clamp(26px,3.4vw,38px);margin-bottom:16px">Put four of them side by side.</h2>
        <p style="color:var(--ink-soft);max-width:48ch">The Lab opens the models up: change a parameter, watch the system respond, and compare two machines the way an engineer would — one variable at a time.</p>
        <p style="margin-top:22px"><a class="btn" href="#/lab">Open the Lab →</a></p>
      </div>
    </div>
  </section>

  <section class="section heritage-teaser" id="heritage-teaser">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>And now, a thousand years of inventions</h2>
        <div class="rule"></div>
        <p>A second collection built from <i>1001 Inventions: Muslim Heritage in Our World</i>: ${HERITAGE.length} interactive reconstructions with the same parts, sliders, story mode and Then → Now comparisons.</p>
      </div>
      <div class="heritage-strip reveal">
        <div class="heritage-strip-art"><div id="heritage-mini"></div><span class="live-tag">✳ Live 3D · Elephant Clock</span></div>
        <div class="heritage-strip-copy">
          <div class="eyebrow">The Heritage Collection · 101–114</div>
          <h3>Water clocks, astrolabes, windmills, alembics, flying machines.</h3>
          <p>Every model is sourced to a chapter and printed page of the book, rebuilt as an explorable mechanism, and paired with the modern machine that inherited its idea.</p>
          <p style="margin-top:20px"><a class="btn" href="#/heritage">Open the Heritage Collection →</a></p>
        </div>
      </div>
    </div>
  </section>


  <section class="section alt robotics-teaser" id="robotics-teaser">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>And now: twenty-four lectures on machines that move</h2>
        <div class="rule"></div>
        <p>A third collection, built lecture by lecture from the TTC <i>Robotics</i> course. ${ROBOTICS.length} machines, ${ROBOTICS.reduce((a, r) => a + ((r.model && r.model.controls && r.model.controls.length) || 0), 0)} live sliders, and a simulator behind every one of them.</p>
      </div>
      <div class="heritage-strip reveal">
        <div class="heritage-strip-art"><div id="robotics-mini"></div><span class="live-tag">✳ Live 3D · collaborative cell</span></div>
        <div class="heritage-strip-copy">
          <div class="eyebrow">The Robotics Collection · 201–224</div>
          <h3>Collaborative cells, bristle bots, flocks and rovers on a six-minute delay.</h3>
          <p>Each lecture became one model with its own physics: a PID loop you can destabilise, a grid planner that re-plans, a quadrotor in wind, a quadruped trotting at your chosen duty factor.</p>
          <p style="margin-top:20px"><a class="btn" href="#/robotics">Open the Robotics Collection →</a></p>
        </div>
      </div>
    </div>
  </section>

  <section class="section space-teaser" id="space-teaser">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>And now, past the atmosphere</h2>
        <div class="rule"></div>
        <p>A fourth wing, built as its own document: SOLVIX's mission viewer and Space Memory's archive in one app. Thirteen spacecraft in Draco-compressed glTF, ten planetary maps, nine narrated artifacts, a fifteen-page comic and a five-question mission check.</p>
      </div>
      <div class="heritage-strip reveal">
        <div class="space-art">
          <img src="space/assets/spaceship.webp" alt="SOLVIX spacecraft against a star field" loading="lazy" width="1024" height="342" decoding="async">
          <span class="live-tag">✳ 13 spacecraft · glTF · Draco</span>
        </div>
        <div class="heritage-strip-copy">
          <div class="eyebrow">The Space Wing · SOLVIX + Space Memory</div>
          <h3>Apollo, Voyager, Curiosity — and the comic that tells their story.</h3>
          <p>Open a mission dossier and orbit the real model: lunar module, rovers, landers, probes and two asteroids, over the Moon and Mars. Space Memory adds the human archive — eight talking machines on an artifact map, the launch-to-separation narrative, and a flip-book comic.</p>
          <p style="margin-top:20px"><a class="btn" href="space/">Open the Space Wing →</a></p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="about">
    <div class="wrap">
      <div class="section-head reveal"><h2>How to use this</h2></div>
      <div class="grid reveal" style="grid-template-columns:repeat(3,1fr)">
        <div class="card" style="min-height:0"><div class="top"><span class="n">01</span></div><h3>Read the story</h3><p>Every lecture runs from the first person who solved the problem to the version of it running in your house right now.</p></div>
        <div class="card" style="min-height:0"><div class="top"><span class="n">02</span></div><h3>Turn the model</h3><p>Orbit, zoom, x-ray, tour the parts, save a view. Sliders drive the one variable that matters.</p></div>
        <div class="card" style="min-height:0"><div class="top"><span class="n">03</span></div><h3>Play the story</h3><p>A narrated, cinematic walk through the model — one beat, one part, one question at a time.</p></div>
      </div>
    </div>
  </section>`;

  const filters = $('#filters');
  const search = $('#lecture-search');
  const all = ['All', ...DOMAINS];
  let active = 'All';
  let query = '';
  const drawChips = () => {
    filters.innerHTML = all.map((d) => {
      const count = d === 'All' ? LECTURES.length : LECTURES.filter((l) => l.domain === d).length;
      return `<button class="chip" data-d="${esc(d)}" aria-pressed="${d === active}">${esc(d)}<span class="count">${count}</span></button>`;
    }).join('');
  };
  const drawGrid = () => {
    const q = query.trim().toLowerCase();
    const list = LECTURES.filter((l) => {
      if (active !== 'All' && l.domain !== active) return false;
      if (!q) return true;
      return [l.title, l.subtitle, l.domain, l.era, l.lede, String(l.n), pad(l.n)].join(' ').toLowerCase().includes(q);
    });
    $('#grid').innerHTML = list.map((l) => `
      <a class="card lecture-card ${prog.stories[l.n] ? 'done' : ''}" href="#/lecture/${l.n}">
        <div class="top"><span class="n">${pad(l.n)}</span><span class="domain">${esc(l.domain)}</span>${prog.stories[l.n] ? '<span class="done-mark" title="Story finished">✓</span>' : ''}</div>
        <h3>${esc(l.title)}</h3>
        <p>${esc(l.subtitle)}</p>
        <div class="foot"><span class="dot"></span>${esc(l.era)} · model + story</div>
        <span class="go">→</span>
      </a>`).join('');
    $('#empty-note').hidden = list.length > 0;
  };
  drawChips(); drawGrid();
  filters.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    active = b.dataset.d;
    drawChips(); drawGrid();
  });
  search.addEventListener('input', () => { query = search.value; drawGrid(); });

  mountModel($('#lab-mini'), 24, { hotspots: false, hud: {
    tooltip: false, leader: false, views: false, tour: false, xray: false,
    pause: false, snapshot: false, fullscreen: false, compact: true
  } });
  mountModel($('#heritage-mini'), 101, { hotspots: false, hud: {
    tooltip: false, leader: false, views: false, tour: false, xray: false,
    pause: false, snapshot: false, fullscreen: false, compact: true
  } });
  mountModel($('#robotics-mini'), 201, { hotspots: false, hud: {
    tooltip: false, leader: false, views: false, tour: false, xray: false,
    pause: false, snapshot: false, fullscreen: false, compact: true
  } });
  setupReveal();
  updateReadProgress();
}

/* ---------------------------------------------------------------- lecture view */
function renderLecture(n) {
  teardown();
  const l = lec(n);
  if (!l) { location.hash = '#/'; return; }
  const isH = !!l.heritage;
  const isR = !!l.robotics;
  markVisited(n);
  const coll = isH ? HERITAGE : (isR ? ROBOTICS : LECTURES);
  const at = coll.findIndex((x) => x.n === n);
  const prev = at > 0 ? coll[at - 1] : null;
  const next = at >= 0 && at < coll.length - 1 ? coll[at + 1] : null;
  const controls = (l.model && l.model.controls) || [];
  const best = getProgress().stories[n];
  const labelNum = isH || isR ? pad(l.index) : pad(l.n);
  const pillText = isH ? `Heritage ${labelNum}` : (isR ? `Robotics ${labelNum}` : `Lecture ${labelNum}`);
  const collName = isH ? 'invention' : (isR ? 'lecture' : '');

  view.innerHTML = `
  <article class="lec-hero">
    <div class="wrap">
      <div class="meta">
        <span class="pill">${pillText}</span>
        <span class="pill">${esc(l.domain)}</span>
        <span>${esc(l.era)}</span>
        ${isH ? `<span class="pill source-pill">${esc(l.source.chapter)} · p. ${l.source.page}</span>` : ''}
        ${best ? `<span class="pill done">✓ story ${best.score}/${best.total}</span>` : ''}
      </div>
      <h1>${esc(l.title)}</h1>
      <p class="sub">${esc(l.subtitle)}</p>
      <div class="hero-line">${esc(l.hero.a)} ${esc(l.hero.b)}</div>
      <div class="hero-actions">
        <button class="btn" id="story-open-btn"><span class="star">✳</span> Play the story</button>
        <span class="hero-note">${l.story.length} beats · cinematic camera · part quiz · the model lights up the part each beat is about</span>
      </div>
    </div>
  </article>

  <div class="wrap lec-body">
    <div class="lec-layout">
      <div class="lec-main">
        <section class="reveal">
          <p style="font-size:19px;line-height:1.6;color:var(--ink-soft);max-width:60ch">${esc(l.lede)}</p>
        </section>

        ${isH ? `
        <section class="reveal heritage-cite">
          <div class="cite-head"><span class="idx">✳</span> From the book</div>
          <div class="cite-grid">
            <div><span class="k">Chapter</span><b>${esc(l.source.chapter)}</b><span>printed p. ${l.source.page}${l.source.also ? ` · ${esc(l.source.also)}` : ''}</span></div>
            <div><span class="k">Source</span><b>${esc(HERITAGE_SOURCE.book)}</b><span>${esc(HERITAGE_SOURCE.publisher)}</span></div>
            <div><span class="k">Then → Now</span><b>${esc(l.legacy.title)}</b><span>${esc(l.legacy.text)}</span></div>
          </div>
          <p class="cite-foot">${esc(HERITAGE_SOURCE.note)}</p>
        </section>` : ''}

        <section class="reveal">
          <h2><span class="idx">01</span> The story</h2>
          <div class="story" id="linear-story">
            ${l.story.map((s, i) => `
              <div class="beat">
                <div class="era">${esc(s.era)}</div>
                <h3>${esc(s.head)}</h3>
                <p>${esc(s.text)}</p>
                <button class="beat-play" data-b="${i}" title="Open story mode at this beat">▶ Play from here</button>
              </div>`).join('')}
          </div>
        </section>

        <section class="reveal">
          <h2><span class="idx">02</span> How it works</h2>
          <div class="how">
            ${l.how.map((h, i) => `
              <div class="row"><div class="k">${pad(i + 1)}</div>
                <div><h4>${esc(h.t)}</h4><p>${esc(h.d)}</p></div>
              </div>`).join('')}
          </div>
        </section>

        <section class="thinking reveal">
          <h2><span class="idx">03</span> The engineering way of thinking</h2>
          <p class="idea">${esc(l.thinking.idea)}</p>
          <div class="moves">
            ${l.thinking.moves.map((m, i) => `
              <div class="move"><div class="m">${pad(i + 1)}</div>
                <div><h4>${esc(m.t)}</h4><p>${esc(m.d)}</p></div>
              </div>`).join('')}
          </div>
          <div class="tradeoff"><b>The trade-off.</b> ${esc(l.thinking.tradeoff)}</div>
          <div class="tradeoff" style="border-top:none;padding-top:10px"><b>Ask yourself.</b> ${esc(l.thinking.question)}</div>
        </section>

        <section class="reveal">
          <h2><span class="idx">04</span> When it went wrong</h2>
          <div class="failure">
            <div class="name">${esc(l.failure.name)} <span class="yr">${esc(l.failure.year)}</span></div>
            <p>${esc(l.failure.text)}</p>
            <div class="lesson"><b>The lesson.</b> ${esc(l.failure.lesson)}</div>
          </div>
        </section>

        <section class="reveal">
          <h2><span class="idx">05</span> By the numbers</h2>
          <div class="numbers">
            ${l.numbers.map((x) => `<div><b>${esc(x.v)}</b><span>${esc(x.l)}</span></div>`).join('')}
          </div>
        </section>

        <section class="reveal">
          <h2><span class="idx">06</span> Where it stands today</h2>
          <p style="font-size:17px;max-width:62ch;color:var(--ink-soft)">${esc(l.today)}</p>
        </section>

        <section class="reveal">
          <h2><span class="idx">07</span> Three questions</h2>
          <div class="quiz" id="quiz">
            ${l.quiz.map((q, qi) => `
              <div class="q" data-q="${qi}">
                <p class="qt">${esc(q.q)}</p>
                <div class="opts">
                  ${q.o.map((o, oi) => `<button class="opt" data-i="${oi}">${esc(o)}</button>`).join('')}
                </div>
                <div class="why">${esc(q.why)}</div>
              </div>`).join('')}
          </div>
        </section>

        ${!isH && !isR ? `<p class="back-collection"><a href="#/lectures">← All ${LECTURES.length} lectures</a></p>` : ''}
        ${isH ? `<p class="back-collection"><a href="#/heritage">← All ${HERITAGE.length} heritage models</a> · <a href="${HERITAGE_SOURCE.archive}" target="_blank" rel="noopener">browse the website archive ↗</a></p>` : ''}
        ${isR ? `<p class="back-collection"><a href="#/robotics">← All ${ROBOTICS.length} robotics lectures</a> · source: <a href="${ROBOTICS_SOURCE.archive}" target="_blank" rel="noopener">TTC — Robotics (Dr John Long) ↗</a></p>` : ''}
        <div class="pager">
          ${prev ? `<a href="#/lecture/${prev.n}"><span>← Previous ${collName}</span><b>${pad(isH || isR ? prev.index : prev.n)} ${esc(prev.title)}</b></a>` : '<span></span>'}
          ${next ? `<a class="next" href="#/lecture/${next.n}"><span>Next ${collName} →</span><b>${pad(isH || isR ? next.index : next.n)} ${esc(next.title)}</b></a>` : '<span></span>'}
        </div>
      </div>

      <aside class="lec-side">
        <div class="model-card">
          <div class="canvas" id="model-canvas">
            <span class="badge">Interactive model</span>
            <div class="tools">
              <button class="tool" id="model-isolate" aria-pressed="false" title="Fade everything except the selected part">Isolate</button>
              <button class="tool" id="model-spin" aria-pressed="false">Spin</button>
              <button class="tool" id="model-reset">Reset view</button>
            </div>
            <div id="model-holder"></div>
            <span class="hintline">drag to orbit · scroll to zoom · double-click a part · 1–7 views</span>
          </div>
          <div class="meta">
            <h3>${esc(l.model.name)}</h3>
            <p>${esc(l.model.hint)}</p>
            <div class="controls" id="controls"></div>
          </div>
        </div>
        <div class="pick-card idle" id="pick">
          <div class="k">Selected part</div>
          <h4>Nothing selected</h4>
          <p>Click any part of the model to see what it does.</p>
        </div>
        <div class="parts-card" id="parts">
          <div class="k">Parts in this model</div>
          <input class="parts-filter" id="parts-filter" type="search" placeholder="Filter parts…" hidden>
          <div class="chips" id="parts-chips"></div>
        </div>
      </aside>
    </div>
  </div>

  <div class="story-mode" id="story-mode" hidden>
    <div class="story-shell" id="story-shell">
      <div class="story-stage" id="story-stage">
        <div class="story-canvas" id="story-canvas"></div>
        <div class="story-progress" id="story-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="story-progress-fill"></span></div>
        <div class="story-top">
          <span class="story-count" id="story-count">Beat 01</span>
          <div class="story-tools">
            <button class="story-play" id="story-follow" aria-pressed="true" title="Camera follows the part (F)">Follow part</button>
            <button class="story-play" id="story-narrate" aria-pressed="false" title="Read the beat aloud (N)">Narrate</button>
            <button class="story-play speed" id="story-speed" title="Playback speed">1×</button>
            <button class="story-play" id="story-play" aria-pressed="false" title="Autoplay (P)">Play ▸</button>
            <button class="story-play" id="story-explore" title="Back to the model">Explore ⤢</button>
            <button class="story-close" id="story-close" aria-label="Close story mode">Close ✕</button>
          </div>
        </div>
        <div class="story-rail" id="story-rail"></div>
        <div class="story-caption" id="story-caption" hidden></div>
        <div class="story-bars" id="story-bars"></div>
        <div class="story-toast" id="story-toast"></div>
        <div class="story-recap" id="story-recap" hidden>
          <div class="recap-card">
            <div class="eyebrow">End of story</div>
            <h2 id="story-recap-title">Story complete</h2>
            <p id="story-recap-body"></p>
            <div class="recap-actions">
              <button class="btn" id="story-recap-replay">↺ Replay</button>
              <button class="btn ghost" id="story-recap-explore">Explore the model ⤢</button>
              <button class="btn ghost" id="story-recap-next">Next lecture →</button>
              <button class="btn ghost" id="story-recap-close">Close ✕</button>
            </div>
          </div>
        </div>
      </div>
      <div class="story-text" id="story-text">
        <div class="story-era" id="story-era">${esc(l.story[0].era)}</div>
        <h2 id="story-head">${esc(l.story[0].head)}</h2>
        <p id="story-body">${esc(l.story[0].text)}</p>
        <div class="story-puzzle" id="story-puzzle" hidden>
          <div class="prompt">Which part is this?</div>
          <div class="opts" id="story-opts"></div>
          <div class="after" id="story-after" hidden></div>
        </div>
        <div class="story-nav">
          <button class="btn ghost" id="story-prev">← Back</button>
          <button class="btn" id="story-next">Next →</button>
        </div>
        <div class="story-foot">
          <span id="story-hint">← → beats · 1–9 jump · Space play · F follow · N narrate · Esc close</span>
        </div>
      </div>
    </div>
  </div>`;

  /* ------------------------------------------------------------ controls */
  const holder = $('#controls');
  holder.innerHTML = controls.map((c) => `
    <div class="control">
      <label for="c-${c.id}">${esc(c.label)}<b id="v-${c.id}">${fmt(c.value, c.step)}${c.unit ? ' ' + c.unit : ''}</b></label>
      <input type="range" id="c-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">
    </div>`).join('');

  const pick = $('#pick');
  const chips = $('#parts-chips');
  let model = null;
  let hud = null;
  let allParts = [];
  let modelParts = [];
  let currentPickId = null;
  const idlePick = '<div class="k">Selected part</div><h4>Nothing selected</h4><p>Click any part of the model to see what it does.</p>';
  const chipButtons = () => chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === currentPickId)));
  const wireStepper = (id) => {
    const nav = $('#pick-nav');
    if (!nav || !allParts.length) return;
    const unique = allParts.filter((p, i, arr) => arr.findIndex((q) => q.title === p.title) === i);
    const at = unique.findIndex((p) => p.title === (allParts.find((q) => q.id === id) || {}).title);
    $('#pick-count').textContent = `${at + 1} / ${unique.length}`;
    $('#pick-prev').onclick = () => { const p = unique[(at - 1 + unique.length) % unique.length]; model.api.select(p.id); model.focusOn(p.object); };
    $('#pick-next').onclick = () => { const p = unique[(at + 1) % unique.length]; model.api.select(p.id); model.focusOn(p.object); };
  };

  mountModel($('#model-holder'), n, {
    frame: $('#model-canvas'),
    hud: {
      tooltip: true, leader: true, views: true, tour: true, xray: true,
      pause: true, snapshot: true, fullscreen: true, keyboard: true,
      fileName: `lecture-${pad(n)}-model.png`,
      onState: ({ xray }) => { if (xray) $('#model-isolate').setAttribute('aria-pressed', 'false'); }
    },
    onHud: (h) => { hud = h; },
    onHover: (data) => {
      if (!data) {
        currentPickId = null;
        pick.classList.add('idle');
        pick.innerHTML = idlePick;
        chipButtons();
        return;
      }
      currentPickId = data.id;
      pick.classList.remove('idle');
      pick.innerHTML = `<div class="k">Selected part</div><h4>${esc(data.title || 'Part')}</h4><p>${esc(data.text || '')}</p>
        <div class="pick-nav" id="pick-nav"><button id="pick-prev" aria-label="Previous part">←</button><span id="pick-count"></span><button id="pick-next" aria-label="Next part">→</button></div>`;
      chipButtons();
      wireStepper(data.id);
    },
    onReady: (m) => {
      model = m;
      controls.forEach((c) => {
        const input = $(`#c-${c.id}`);
        const out = $(`#v-${c.id}`);
        if (!input) return;
        input.addEventListener('input', () => {
          const v = Number(input.value);
          m.api.setParam(c.id, v);
          out.textContent = fmt(v, c.step) + (c.unit ? ' ' + c.unit : '');
        });
      });
      const parts = m.api.parts();
      modelParts = parts;
      allParts = parts;
      /* 76 members is a lot of chips: group identical titles, and let a repeat
         click step through the members of that group */
      const groups = new Map();
      parts.forEach((p) => {
        const g = groups.get(p.title) || { title: p.title, ids: [], first: p };
        if (!g.ids.includes(p.id)) g.ids.push(p.id);
        groups.set(p.title, g);
      });
      const groupList = [...groups.values()];
      chips.innerHTML = groupList.map((g, i) => `<button data-g="${i}" data-id="${esc(g.ids[0])}" title="${esc(g.first.text)}">${esc(g.title)}${g.ids.length > 1 ? ` <span class="n">${g.ids.length}</span>` : ''}</button>`).join('');
      if (groupList.length > 10) $('#parts-filter').hidden = false;
      $('#parts-filter').addEventListener('input', (e) => {
        const q = e.target.value.trim().toLowerCase();
        chips.querySelectorAll('button').forEach((b) => { b.hidden = q ? !b.textContent.toLowerCase().includes(q) : false; });
      });
      const step = new Map();
      chips.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const g = groupList[Number(b.dataset.g)];
        const k = (step.get(g.title) || 0) % g.ids.length;
        step.set(g.title, k + 1);
        const id = g.ids[k];
        const part = parts.find((p) => p.id === id);
        if (part) { m.api.select(id); m.focusOn(part.object); }
        chips.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      });
      const iso = $('#model-isolate');
      iso.addEventListener('click', () => {
        const on = iso.getAttribute('aria-pressed') !== 'true';
        iso.setAttribute('aria-pressed', String(on));
        if (hud) hud.setXray(false);
        m.api.isolate(on);
        if (on && !m.selected) pick.innerHTML = '<div class="k">Isolate</div><h4>Pick a part</h4><p>Choose a part from the tray or click the model; the rest will fade back.</p>';
      });
      const spin = $('#model-spin');
      spin.addEventListener('click', () => {
        const on = spin.getAttribute('aria-pressed') !== 'true';
        spin.setAttribute('aria-pressed', String(on));
        m.api.spin(on);
      });
      $('#model-reset').addEventListener('click', () => {
        m.api.clearSelection();
        m.resetView();
      });
    }
  });

  /* --------------------------------------------------------- story mode */
  activeStory = new StoryController({
    n,
    lecture: l,
    controls,
    beatParts: isH ? l.beats : null,
    quizBeats: isH ? l.quizBeats : null,
    next: isH ? (next
      ? { href: `#/lecture/${next.n}`, label: `Next invention ${pad(next.index)} →` }
      : { href: '#/heritage', label: 'Back to the collection →' })
      : (isR ? (next
        ? { href: `#/lecture/${next.n}`, label: `Next lecture ${pad(next.index)} →` }
        : { href: '#/robotics', label: 'Back to the collection →' }) : null),
    onExplore: (id) => {
      if (model) {
        if (id) model.api.select(id);
        const card = $('#model-canvas');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
  $('#linear-story').addEventListener('click', (e) => {
    const b = e.target.closest('.beat-play');
    if (b && activeStory) activeStory.open(Number(b.dataset.b));
  });

  /* article quiz */
  $('#quiz').addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (!b) return;
    const card = b.closest('.q');
    if (card.classList.contains('answered')) return;
    const qi = Number(card.dataset.q);
    const correct = l.quiz[qi].a;
    card.classList.add('answered');
    card.querySelectorAll('.opt').forEach((o) => {
      const i = Number(o.dataset.i);
      if (i === correct) o.classList.add('right');
      else if (i === Number(b.dataset.i)) o.classList.add('wrong');
    });
    card.querySelector('.why').textContent = l.quiz[qi].why;
  });

  setupReveal();
  updateReadProgress();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------------------------------------------------------- lab view */
const LAB_SLOTS = [2, 16, 24, 31];
let compareMounts = [];
let linkRaf = null;

function stopLinkCameras() {
  if (linkRaf) cancelAnimationFrame(linkRaf);
  linkRaf = null;
}

function renderLab() {
  teardown();
  compareMounts = [];

  const options = LECTURES.map((l) => `<option value="${l.n}">${pad(l.n)} · ${esc(l.title)}</option>`).join('');

  view.innerHTML = `
  <section class="lab-head">
    <div class="wrap">
      <div class="eyebrow">The Lab</div>
      <h1>Four systems, one bench.</h1>
      <p style="margin-top:16px">Four models from the course, opened up side by side. Drag each to orbit; change the slider that drives it; click the parts to see what they are called. The point is comparison: it is easier to see how a system works when you can move the one variable that matters.</p>
    </div>
  </section>
  <section class="wrap" style="padding-bottom:40px">
    <div class="lab-shell">
      <div class="lab-main"><div id="lab-canvas"></div></div>
      <aside class="lab-panel">
        <div class="tabs" id="lab-tabs">
          ${LAB_SLOTS.map((n, i) => `<button data-n="${n}" aria-pressed="${i === 0}">${pad(n)} ${esc(lec(n).title.split(':')[0])}</button>`).join('')}
        </div>
        <details class="allmodels">
          <summary>Load any of the 36 models</summary>
          <div class="tabs" id="lab-all">
            ${LECTURES.map((l) => `<button data-n="${l.n}" title="${esc(l.title)}">${pad(l.n)}</button>`).join('')}
          </div>
        </details>
        <div>
          <h3 id="lab-title">${esc(lec(LAB_SLOTS[0]).model.name)}</h3>
          <p class="hint" id="lab-hint">${esc(lec(LAB_SLOTS[0]).model.hint)}</p>
        </div>
        <div class="controls" id="lab-controls"></div>
        <div class="picked" id="lab-picked">Click a part of the model to identify it.</div>
        <div class="chips lab-chips" id="lab-chips"></div>
        <a class="btn ghost" id="lab-open" href="#/lecture/${LAB_SLOTS[0]}">Read lecture ${pad(LAB_SLOTS[0])} →</a>
      </aside>
    </div>

    <div class="section-head compare-head">
      <h2 style="font-size:20px">Compare two systems</h2><div class="rule"></div>
      <p>Put any two of the 36 models next to each other. Link the cameras to orbit both from exactly the same angle.</p>
    </div>
    <div class="compare-bar">
      <label>A <select id="cmp-a">${options}</select></label>
      <label>B <select id="cmp-b">${options}</select></label>
      <button class="btn" id="cmp-load">Load both</button>
      <button class="btn ghost" id="cmp-link" aria-pressed="false" title="Orbit both cameras together">Link cameras ○</button>
    </div>
    <div class="compare-grid">
      <div class="cmp-slot"><div class="cmp-canvas" id="cmp-canvas-a"><span class="cmp-placeholder">Choose a model and press “Load both”</span></div><div class="cmp-meta" id="cmp-meta-a">Model A</div></div>
      <div class="cmp-slot"><div class="cmp-canvas" id="cmp-canvas-b"><span class="cmp-placeholder">Choose a model and press “Load both”</span></div><div class="cmp-meta" id="cmp-meta-b">Model B</div></div>
    </div>

    <div class="section-head" style="margin-top:26px;margin-bottom:22px">
      <h2 style="font-size:20px">Also on the bench</h2><div class="rule"></div>
      <p>Every lecture in the course has its own model — these four are the ones that reward playing with most.</p>
    </div>
    <div class="grid">
      ${[5, 11, 19, 22, 27, 34].map((n) => lec(n)).filter(Boolean).map((l) => `
        <a class="card" href="#/lecture/${l.n}">
          <div class="top"><span class="n">${pad(l.n)}</span><span class="domain">${esc(l.domain)}</span></div>
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.model.name)} — ${esc(l.model.hint)}</p>
          <span class="go">→</span>
        </a>`).join('')}
    </div>
  </section>`;

  let current = null;
  let currentHud = null;
  let slotToken = 0;
  const holder = $('#lab-canvas');
  const pickEl = $('#lab-picked');
  const controlsEl = $('#lab-controls');

  const loadSlot = (n) => {
    const token = ++slotToken;
    controlsEl.innerHTML = '';
    pickEl.textContent = 'Click a part of the model to identify it.';
    $('#lab-title').textContent = lec(n).model.name;
    $('#lab-hint').textContent = lec(n).model.hint;
    $('#lab-open').setAttribute('href', '#/lecture/' + n);
    $('#lab-open').textContent = 'Read lecture ' + pad(n) + ' →';
    document.querySelectorAll('#lab-tabs button, #lab-all button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === n)));
    unmount(current, currentHud);
    current = null; currentHud = null;
    holder.innerHTML = '';
    const controls = (lec(n).model && lec(n).model.controls) || [];
    controlsEl.innerHTML = controls.map((c) => `
      <div class="control">
        <label for="l-${c.id}">${esc(c.label)}<b id="lv-${c.id}">${fmt(c.value, c.step)}${c.unit ? ' ' + c.unit : ''}</b></label>
        <input type="range" id="l-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">
      </div>`).join('');
    mountModel(holder, n, {
      suffix: '-lab',
      frame: $('.lab-main'),
      hud: { compact: false, keyboard: false, fileName: `lab-${pad(n)}.png` },
      onHud: (h) => {
        if (token !== slotToken) { h.destroy(); return; }
        currentHud = h;
      },
      onHover: (data) => {
        if (!data) { pickEl.textContent = 'Click a part of the model to identify it.'; return; }
        pickEl.innerHTML = `<b>${esc(data.title || '')}</b><br>${esc(data.text || '')}`;
        $('#lab-chips').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.id === data.id)));
      },
      onReady: (m, h) => {
        if (token !== slotToken) { unmount(m, h); return; }
        current = m;
        const chipsEl = $('#lab-chips');
        const labParts = m.api.parts();
        const seen = new Set();
        const labList = labParts.filter((p) => (seen.has(p.title) ? false : (seen.add(p.title), true)));
        chipsEl.innerHTML = labList.map((p) => `<button data-id="${esc(p.id)}">${esc(p.title)}</button>`).join('');
        chipsEl.onclick = (e) => {
          const b = e.target.closest('button');
          if (!b) return;
          m.api.select(b.dataset.id);
          m.focusOn(labParts.find((p) => p.id === b.dataset.id)?.object);
          chipsEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        };
      }
    });
    controls.forEach((c) => {
      const input = $(`#l-${c.id}`);
      const out = $(`#lv-${c.id}`);
      if (!input) return;
      input.addEventListener('input', () => {
        const v = Number(input.value);
        if (current) current.api.setParam(c.id, v);
        out.textContent = fmt(v, c.step) + (c.unit ? ' ' + c.unit : '');
      });
    });
  };

  document.querySelectorAll('#lab-tabs button, #lab-all button').forEach((b) => {
    b.addEventListener('click', () => loadSlot(Number(b.dataset.n)));
  });
  loadSlot(LAB_SLOTS[0]);

  /* ---------------------------------------------------- comparison bench */
  $('#cmp-b').value = '26';
  const linkOn = () => $('#cmp-link').getAttribute('aria-pressed') === 'true';
  const startLink = () => {
    stopLinkCameras();
    if (compareMounts.length < 2) return;
    const [a, bb] = compareMounts;
    const loop = () => {
      const A = a.m, B = bb.m;
      if (!A || !B || A.disposed || B.disposed) { stopLinkCameras(); return; }
      const dir = A.camera.position.clone().sub(A.controls.target).normalize();
      const dist = B.camera.position.distanceTo(B.controls.target);
      B.camera.position.copy(B.controls.target).add(dir.multiplyScalar(dist));
      linkRaf = requestAnimationFrame(loop);
    };
    linkRaf = requestAnimationFrame(loop);
  };
  $('#cmp-link').addEventListener('click', () => {
    const b = $('#cmp-link');
    const on = !linkOn();
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? 'Link cameras ●' : 'Link cameras ○';
    if (on) startLink();
    else stopLinkCameras();
  });

  $('#cmp-load').addEventListener('click', () => {
    stopLinkCameras();
    compareMounts.forEach(({ m, h }) => unmount(m, h));
    compareMounts = [];
    const na = Number($('#cmp-a').value);
    const nb = Number($('#cmp-b').value);
    [['a', na], ['b', nb]].forEach(([slot, num]) => {
      const container = $('#cmp-canvas-' + slot);
      const meta = $('#cmp-meta-' + slot);
      container.innerHTML = '';
      meta.textContent = `${pad(num)} · ${lec(num).model.name}`;
      mountModel(container, num, {
        suffix: '-cmp-' + slot,
        frame: container,
        hotspots: false,
        hud: {
          compact: true, tooltip: false, leader: false, views: true, tour: false,
          xray: false, pause: false, snapshot: true, fullscreen: false,
          fileName: `compare-${pad(num)}.png`
        },
        onReady: (m, h) => {
          compareMounts.push({ m, h });
          if (compareMounts.length === 2 && linkOn()) startLink();
        }
      });
    });
  });

  setupReveal();
  updateReadProgress();
  window.scrollTo({ top: 0 });
}

/* ------------------------------------------------------- heritage collection */

/* ------------------------------------------------------------ v3.1 plates */
/* Small inline-SVG "drafting plates" crediting the visual references used for
   the museum pass. Inline SVG keeps the section working in the sandboxed file
   preview and needs no network, fonts or image assets. */
const VISUAL_PLATES = [
  { k: 'clock', org: 'Google Arts & Culture · 1001 Inventions', title: '3D reproduction of the Elephant Clock',
    note: 'Primary fidelity target for model 101: Indian elephant and timer, Egyptian phoenix, Greek hydraulics, Chinese dragons, Arabian-dress automata.',
    href: 'https://artsandculture.google.com/asset/3d-reproduction-of-al-jazari-s-elephant-clock/vgHCGJE1zV5feA?hl=en' },
  { k: 'sequence', org: 'Google Arts & Culture · story', title: 'The seven-step half-hour sequence',
    note: 'Sinking bowl → scribe → ball from the castle → phoenix → dial → sultan and falcon → dragon pivot → vase and cymbal. Model 101 animates this exact chain.',
    href: 'https://artsandculture.google.com/story/al-jazari-s-elephant-clock-an-amazing-feat-of-early-engineering-1001-inventions/pAXRB_VVgvZHKw?hl=en' },
  { k: 'pump', org: '1001 Inventions · devices', title: 'Five amazing mechanical devices',
    note: 'Twin-cylinder and six-cylinder pumps, clack valves, Sistan windmills, Hama norias and the sindi wheel. Mechanism detail for models 104, 105, 106 and 113.',
    href: 'https://www.1001inventions.com/devices/' },
  { k: 'collection', org: 'Google Arts & Culture · collection', title: '196 items in the 1001 Inventions collection',
    note: 'Manuscript plates, the full-size Elephant Clock replica, CAD renderings of both water pumps, maps and instruments. Informed models 113–114.',
    href: 'https://artsandculture.google.com/explore/collections/1001-inventions?c=assets' },
  { k: 'props', org: 'Behance · Dave Davidson / max3d', title: 'C4D props for the 1001 Inventions animation',
    note: 'Warm key light, cool rim, polished brass and a dark museum backdrop — the lighting brief for the new gallery rig and procedural studio reflections.',
    href: 'https://www.behance.net/gallery/11048549/3D-props-made-for-the-1001-inventions-animation' },
  { k: 'viewer', org: 'Google Arts & Culture · story', title: '10 Leonardo Inventions in 3D',
    note: 'One model per card, zoom controls and museum captions. The presentation pattern behind the part chips, story beats and reference-plate captions.',
    href: 'https://artsandculture.google.com/story/10-leonardo-inventions-in-3d/gAVBE11yxc4Nag?hl=en' }
];

const PLATE_LINKS = [
  ['Sketchfab · tag:1001', 'https://sketchfab.com/search?q=tag%3A1001&sort_by=-likeCount&type=models'],
  ['CGTrader · inventor models', 'https://www.cgtrader.com/3d-models/inventor'],
  ['Meshy · invention models', 'https://www.meshy.ai/tags/invention'],
  ['Free3D · inventor models', 'https://free3d.com/premium-3d-models/inventor']
];

function plateSVG(kind, i) {
  const g = '#c9a24d', light = '#efe3c2', dim = 'rgba(239,227,194,0.30)';
  const grid = [];
  for (let x = 20; x < 320; x += 20) grid.push(`<path d="M${x} 12V164" stroke="${dim}" stroke-width="0.5"/>`);
  for (let y = 20; y < 164; y += 20) grid.push(`<path d="M12 ${y}H308" stroke="${dim}" stroke-width="0.5"/>`);
  let motif = '';
  if (kind === 'clock') {
    motif = `<ellipse cx="128" cy="120" rx="52" ry="30" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M168 108q22 16 14 34t22 6" fill="none" stroke="${g}" stroke-width="2"/>
      <rect x="92" y="60" width="72" height="42" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M92 60q36 -42 72 0" fill="none" stroke="${g}" stroke-width="2"/>
      <circle cx="128" cy="82" r="16" fill="none" stroke="${light}" stroke-width="2"/>
      <path d="M128 66v16l10 6" fill="none" stroke="${light}" stroke-width="2"/>
      <path d="M128 48v-12m-8 6h16" stroke="${g}" stroke-width="2"/>
      <circle cx="205" cy="72" r="7" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M74 150h112" stroke="${g}" stroke-width="2"/>`;
  } else if (kind === 'sequence') {
    motif = `<path d="M34 120h250" stroke="${g}" stroke-width="2"/>
      ${[0,1,2,3,4,5,6].map((j) => `<circle cx="${42 + j * 39}" cy="120" r="9" fill="${j === 0 ? light : 'none'}" stroke="${g}" stroke-width="2"/><text x="${42 + j * 39}" y="146" fill="${light}" font-size="11" text-anchor="middle">${j + 1}</text>`).join('')}
      <path d="M42 92q118 -54 234 0" fill="none" stroke="${dim}" stroke-width="2" stroke-dasharray="4 4"/>`;
  } else if (kind === 'pump') {
    motif = `<rect x="52" y="92" width="216" height="40" fill="none" stroke="${g}" stroke-width="2"/>
      ${[0,1,2,3,4,5].map((j) => `<rect x="${68 + j * 34}" y="60" width="20" height="32" fill="none" stroke="${light}" stroke-width="2"/><path d="M${78 + j * 34} 60V46" stroke="${g}" stroke-width="2"/>`).join('')}
      <path d="M46 132h228" stroke="${g}" stroke-width="3"/>
      <circle cx="40" cy="132" r="18" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M40 114v36M22 132h36" stroke="${g}" stroke-width="2"/>
      <path d="M268 92v-30h18" fill="none" stroke="${light}" stroke-width="2"/>`;
  } else if (kind === 'collection') {
    motif = `<path d="M56 140V88q0 -48 44 -48t44 48v52" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M172 140V88q0 -48 44 -48t44 48v52" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M40 140h240" stroke="${g}" stroke-width="2"/>
      ${[0,1,2,3,4].map((j) => `<path d="M${92 + j * 30} 58l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${light}" opacity="0.8"/>`).join('')}`;
  } else if (kind === 'props') {
    motif = `<path d="M40 30L120 140h-58z" fill="${light}" opacity="0.12"/>
      <path d="M40 30L120 140M40 30L62 140" stroke="${g}" stroke-width="1.5"/>
      <circle cx="150" cy="100" r="34" fill="none" stroke="${g}" stroke-width="2"/>
      <ellipse cx="150" cy="100" rx="34" ry="12" fill="none" stroke="${light}" stroke-width="1.5"/>
      <path d="M116 100h68M150 66v68" stroke="${g}" stroke-width="1.5"/>
      <ellipse cx="150" cy="140" rx="52" ry="9" fill="none" stroke="${dim}" stroke-width="1.5"/>
      <path d="M232 44l10 22 22 10-22 10-10 22-10-22-22-10 22-10z" fill="${light}" opacity="0.8"/>`;
  } else {
    motif = `<path d="M30 108q130 -78 260 0" fill="none" stroke="${g}" stroke-width="2"/>
      <path d="M160 40v100" stroke="${g}" stroke-width="2"/>
      <path d="M160 62L84 108M160 62l76 46" stroke="${light}" stroke-width="1.5"/>
      ${[0,1,2,3,4].map((j) => `<path d="M${96 + j * 32} ${108 - Math.sin(j * 0.7) * 26}l0 18" stroke="${dim}" stroke-width="1"/>`).join('')}
      <rect x="146" y="140" width="28" height="16" fill="none" stroke="${g}" stroke-width="2"/>
      <circle cx="160" cy="132" r="6" fill="none" stroke="${light}" stroke-width="1.5"/>`;
  }
  return `<svg viewBox="0 0 320 184" role="img" aria-label="Drafting plate ${i + 1}" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="320" height="184" fill="#25322b"/>
    ${grid.join('')}
    ${motif}
    <rect x="8" y="8" width="304" height="168" fill="none" stroke="${g}" stroke-width="2"/>
    <path d="M8 166h304" stroke="${g}" stroke-width="1"/>
    <text x="16" y="180" fill="${light}" font-size="10" font-family="monospace" letter-spacing="2">PLATE ${String(i + 1).padStart(2, '0')} · VISUAL REFERENCE</text>
  </svg>`;
}

function referencePlates() {
  return `<section class="section alt" id="heritage-references">
    <div class="wrap">
      <div class="section-head reveal"><h2>Reference plates</h2><div class="rule"></div>
        <p>The visual and mechanical sources consulted for the museum pass. All 3D geometry in this project is procedural Three.js; these sites informed the shapes, materials and lighting, not a single downloaded mesh.</p></div>
      <div class="plate-grid reveal">
        ${VISUAL_PLATES.map((p, i) => `<a class="plate-card" href="${p.href}" target="_blank" rel="noopener">
          <div class="plate-art">${plateSVG(p.k, i)}</div>
          <div class="plate-body"><span class="plate-org">${esc(p.org)}</span><h3>${esc(p.title)}</h3><p>${esc(p.note)}</p><span class="plate-go">Open source ↗</span></div>
        </a>`).join('')}
      </div>
      <p class="plate-links reveal"><b>Also reviewed for surface quality and silhouette:</b> ${PLATE_LINKS.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join(' · ')}</p>
    </div>
  </section>`;
}

function renderHeritage() {
  teardown();
  const builtCount = HERITAGE.length;
  const catalogCount = CATALOG.length;
  const modeled = CATALOG.filter((c) => c.n).length;

  view.innerHTML = `
  <section class="hero heritage-hero">
    <div class="wrap hero-grid heritage-hero-grid">
      <div>
        <div class="eyebrow">Collection 02 · 1001 Inventions</div>
        <h1>A thousand years of <em>ingenious devices.</em></h1>
        <p class="lede">From <i>1001 Inventions: Muslim Heritage in Our World</i> comes a second collection: ${builtCount} mechanisms rebuilt as interactive 3D models. Open them up, watch them run, and slide each one forward into the machine that inherited its idea.</p>
        <div class="hero-meta">
          <div><b>${builtCount}</b><span>interactive heritage models</span></div>
          <div><b>${catalogCount}</b><span>book sections &amp; device plates</span></div>
          <div><b>${CHAPTER_PANELS.length}</b><span>chapters, from Home to Universe</span></div>
        </div>
        <div class="hero-actions">
          <a class="btn" href="#/lecture/101">Start with the Elephant Clock →</a>
          <span class="hero-note">Every model has parts, sliders, a cinematic story and a Then → Now comparison.</span>
        </div>
      </div>
      <div class="heritage-hero-art"><div id="heritage-hero-model"></div><span class="live-tag">✳ Live 3D · al-Jazari's clock</span></div>
    </div>
  </section>

  <section class="section" id="heritage-models">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>The ${builtCount} models</h2>
        <div class="rule"></div>
        <p>Each one is sourced to a printed chapter and page. The ${modeled} marked rows now have a working model; the rest are a visible backlog below. Batch two adds Taqi al-Din's six-cylinder pump and al-Jazari's scribe clock from the 1001 Inventions device plates.</p>
      </div>
      <div class="grid reveal" id="heritage-grid">
        ${HERITAGE.map((h) => `
          <a class="card lecture-card heritage-card" href="#/lecture/${h.n}">
            <div class="top"><span class="n">${pad(h.index)}</span><span class="domain">${esc(h.chapter)}</span></div>
            <h3>${esc(h.title)}</h3>
            <p>${esc(h.subtitle)}</p>
            <div class="foot"><span class="dot"></span>${esc(h.era)} · p. ${h.source.page}</div>
            <span class="go">→</span>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="section alt" id="heritage-how">
    <div class="wrap">
      <div class="section-head reveal"><h2>Three ways to turn a model</h2><div class="rule"></div><p>Every heritage model shares the same controls, so you can move between centuries without relearning the interface.</p></div>
      <div class="grid reveal" style="grid-template-columns:repeat(3,1fr)">
        <div class="card" style="min-height:0"><div class="top"><span class="n">01</span></div><h3>Open the mechanism</h3><p>The cutaway slider makes shells translucent, lifts layers apart and exposes the valve, gear, bowl or ray path doing the real work.</p></div>
        <div class="card" style="min-height:0"><div class="top"><span class="n">02</span></div><h3>Then → Now</h3><p>A third slider crossfades in a modern descendant: a refinery column, a GPS satellite, a wind turbine, a robotic surgical arm.</p></div>
        <div class="card" style="min-height:0"><div class="top"><span class="n">03</span></div><h3>Play the story</h3><p>Five beats per invention, with the camera following the exact part being described, part quizzes and a saved score.</p></div>
      </div>
    </div>
  </section>

  <section class="section" id="heritage-catalog">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>The whole book, as a backlog</h2>
        <div class="rule"></div>
        <p>${catalogCount} rows: the second edition's printed contents plus two device plates from 1001inventions.com. <b>${modeled} have a model</b>; the others are queued. Page numbers are printed pages.</p>
      </div>
      <label class="search catalog-search reveal"><span class="sr-only">Search the book's contents</span><input id="catalog-search" type="search" placeholder="Search the contents… e.g. clocks, maps, surgery" autocomplete="off"></label>
      <div class="catalog-groups reveal" id="catalog-groups">
        ${CHAPTERS.map((ch) => {
          const rows = CATALOG.filter((c) => c.chapter === ch);
          return `<div class="catalog-chapter" data-ch="${esc(ch)}">
            <h3>${esc(ch)}<span>${rows.length} sections · ${rows.filter((r) => r.n).length} modelled</span></h3>
            <div class="catalog-rows">${rows.map((c) => c.n
              ? `<a class="catalog-row built" data-title="${esc((c.title + ' ' + ch).toLowerCase())}" href="#/lecture/${c.n}"><span class="pg">p. ${c.page}</span><b>${esc(c.title)}</b><span class="status">✓ 3D model</span><span class="go">→</span></a>`
              : `<div class="catalog-row planned" data-title="${esc((c.title + ' ' + ch).toLowerCase())}"><span class="pg">p. ${c.page}</span><b>${esc(c.title)}</b><span class="status">queued</span></div>`).join('')}</div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </section>

${referencePlates()}

  <section class="section alt" id="heritage-sources">
    <div class="wrap">
      <div class="section-head reveal"><h2>Sources & further reading</h2><div class="rule"></div><p>Where the inventions came from, and where the rest of the material lives.</p></div>
      <div class="grid reveal" style="grid-template-columns:repeat(2,1fr)">
        <div class="card" style="min-height:0">
          <div class="top"><span class="n">01</span></div>
          <h3>The book</h3>
          <p><b>${esc(HERITAGE_SOURCE.book)}</b><br>${esc(HERITAGE_SOURCE.editor)}<br>${esc(HERITAGE_SOURCE.publisher)}</p>
          <p style="margin-top:14px"><a href="${HERITAGE_SOURCE.pdf}" target="_blank" rel="noopener">Open the supplied PDF ↗</a> · <a href="${HERITAGE_SOURCE.archive}" target="_blank" rel="noopener">Full website archive ↗</a></p>
        </div>
        <div class="card" style="min-height:0">
          <div class="top"><span class="n">02</span></div>
          <h3>Chapter exhibition panels</h3>
          <p>Seven chapter PDFs preserved in the website archive, one per chapter of the book.</p>
          <p style="margin-top:12px">${CHAPTER_PANELS.map((p) => `<a href="https://drive.google.com/file/d/${p.id}/view?usp=drivesdk" target="_blank" rel="noopener">${esc(p.chapter)} ↗</a>`).join(' · ')}</p>
        </div>
      </div>
      <p class="source-disclaimer reveal">${esc(HERITAGE_SOURCE.note)}</p>
    </div>
  </section>`;

  const search = $('#catalog-search');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    $('#catalog-groups').querySelectorAll('.catalog-chapter').forEach((ch) => {
      let visible = 0;
      ch.querySelectorAll('.catalog-row').forEach((row) => {
        const hit = !q || row.dataset.title.includes(q);
        row.hidden = !hit;
        if (hit) visible++;
      });
      ch.hidden = visible === 0;
    });
  });

  mountModel($('#heritage-hero-model'), 101, { hotspots: false, hud: {
    tooltip: true, leader: false, views: true, tour: false, xray: false,
    /* No labels on the teaser: at 500px wide the callouts overlap each other
       and the model. They are on, in full, one click away on the model page. */
    labels: false,
    pause: true, snapshot: false, fullscreen: false, compact: false
  } });
  setupReveal();
  updateReadProgress();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* -------------------------------------------------- robotics collection */
/* Collection 03 is built lecture by lecture from the TTC Robotics course.
   One model per lecture (201–224), each with its own simulator, parts and
   story beats, so the page mirrors the heritage index in structure. */
function renderRobotics() {
  teardown();
  const n = ROBOTICS.length;
  const proxied = ROBOTICS.filter((r) => r.model && r.model.controls && r.model.controls.length).length;
  const controls = ROBOTICS.reduce((a, r) => a + ((r.model && r.model.controls && r.model.controls.length) || 0), 0);

  view.innerHTML = `
  <section class="hero robotics-hero">
    <div class="wrap hero-grid">
      <div>
        <div class="eyebrow">Collection 03 · TTC Robotics</div>
        <h1>Twenty-four lectures, <em>twenty-four working machines.</em></h1>
        <p class="lede">Built from Dr John Long's <i>Robotics</i> course: one interactive 3D model and one live simulator for every lecture, from the collaborative cell and the five-axis arm to the bristle bot, the flock and the rover that waits six minutes for a reply.</p>
        <div class="hero-meta">
          <div><b>${n}</b><span>lectures, each with its own model</span></div>
          <div><b>${controls}</b><span>live simulator sliders</span></div>
          <div><b>${proxied}</b><span>models you can drive</span></div>
        </div>
        <div class="hero-actions">
          <a class="btn" href="#/lecture/201">Start with the collaborative cell →</a>
          <a class="btn" style="background:transparent;color:var(--ink);border:1px solid rgba(37,50,43,.2)" href="#/lecture/224">Jump to the futures →</a>
        </div>
        <p class="hero-note" style="margin-top:18px">Every model has parts to pick, sliders that change the physics, and a five-beat story.</p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="ring"></div><div class="ring"></div><div class="ring"></div>
        <div class="dot"></div>
        <div class="core">✳</div>
        <div class="label-a">Sense</div>
        <div class="label-b">Act</div>
      </div>
    </div>
  </section>

  <section class="section" id="robotics-models">
    <div class="wrap">
      <div class="section-head reveal">
        <h2>The ${n} lectures</h2>
        <div class="rule"></div>
        <p>Numbered after the course order. Each card opens a full lecture: the history, how the machine works, the engineering thinking, what fails, the numbers, and where it stands today.</p>
      </div>
      <div class="grid reveal" id="robotics-grid">
        ${ROBOTICS.map((r) => `
          <a class="card lecture-card" href="#/lecture/${r.n}">
            <div class="top"><span class="n">R${pad(r.index)}</span><span class="domain">${esc(r.domain)}</span></div>
            <h3>${esc(r.title)}</h3>
            <p>${esc(r.subtitle)}</p>
            <div class="foot"><span class="dot"></span>${esc(r.era)} · ${esc((r.model && r.model.name) || 'interactive model')}</div>
            <span class="go">→</span>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="section alt" id="robotics-sims">
    <div class="wrap">
      <div class="section-head reveal"><h2>What the sliders actually do</h2><div class="rule"></div><p>These are not decorative: each slider feeds a small model of the machine, so the read-out in the canvas is computed rather than animated.</p></div>
      <div class="grid reveal" style="grid-template-columns:repeat(3,1fr)">
        <div class="card" style="min-height:0"><div class="top"><span class="n">01</span></div><h3>Physics, not playback</h3><p>Springs, integrators, Ohm's law, buoyancy, boid rules and a PID loop all run per frame. Turn the gain up until it oscillates and you are looking at real instability.</p></div>
        <div class="card" style="min-height:0"><div class="top"><span class="n">02</span></div><h3>One variable at a time</h3><p>Most models have three or four sliders, chosen so that each isolates a single engineering trade: speed versus safety envelope, payload versus cycle time, clearance versus path length.</p></div>
        <div class="card" style="min-height:0"><div class="top"><span class="n">03</span></div><h3>Then read the instrument</h3><p>Every model carries a live chart or bar: error, coverage, charge, altitude, heading, stance count. The number is the explanation.</p></div>
      </div>
    </div>
  </section>

  <section class="section" id="robotics-sources">
    <div class="wrap">
      <div class="section-head reveal"><h2>Source</h2><div class="rule"></div><p>Where the material came from, and what the models claim.</p></div>
      <div class="grid reveal" style="grid-template-columns:repeat(2,1fr)">
        <div class="card" style="min-height:0">
          <div class="top"><span class="n">01</span></div>
          <h3>The course</h3>
          <p><b>${esc(ROBOTICS_SOURCE.course)}</b><br>${esc(ROBOTICS_SOURCE.lecturer)}</p>
          <p style="margin-top:14px"><a href="${ROBOTICS_SOURCE.archive}" target="_blank" rel="noopener">Open the course archive ↗</a></p>
        </div>
        <div class="card" style="min-height:0">
          <div class="top"><span class="n">02</span></div>
          <h3>What these models are</h3>
          <p>Teaching reconstructions from the lecture transcripts, not measured replicas of the machines on screen.</p>
        </div>
      </div>
      <p class="source-disclaimer reveal">${esc(ROBOTICS_SOURCE.note)}</p>
    </div>
  </section>`;

  setupReveal();
  updateReadProgress();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------------------------------------------------------- router */
/* v5.1 · document.title is set in one place only — syncChrome(), which knows
   the current language. This function used to write an English title first and
   have it overwritten a line later, so every page had two title mappings to
   keep in step. */
function renderRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('lecture/')) {
    renderLecture(Number(hash.split('/')[1]));
    return;
  }
  if (hash === 'heritage') { renderHeritage(); return; }
  if (hash === 'robotics') { renderRobotics(); return; }
  if (hash === 'lab') { renderLab(); return; }
  renderIndex();
  if (location.hash === '#lectures') setTimeout(() => $('#lectures')?.scrollIntoView(), 60);
  if (location.hash === '#about') setTimeout(() => $('#about')?.scrollIntoView(), 60);
}

/* v3.2 · boot the language layer before the first render, so the stored
   Arabic preference is applied to the masthead and the initial view. */
initI18n();

/* v3.2 · the tab title and search snippet follow the active language. */
const META_EN = document.querySelector('meta[name="description"]')?.content ||
  'Fifty interactive 3D models: thirty-six lectures about the engineered world you live in, plus fourteen inventions from 1001 Inventions: Muslim Heritage in Our World. Every one has parts, sliders and a cinematic story.';
const META_AR = 'خمسون نموذجًا تفاعليًا ثلاثي الأبعاد: ست وثلاثون محاضرة عن العالم الهندسي من حولك، وأربعة عشر اختراعًا من ١٠٠١ اختراع. لكل واحد أجزاء ومنزلقات وقصة سينمائية.';

function syncChrome() {
  const ar = currentLang() === 'ar';
  const hash = location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('lecture/')) {
    const n = Number(hash.split('/')[1]);
    const rec = lec(n);
    const num = rec && (rec.heritage || rec.robotics) ? pad(rec.index) : pad(n);
    document.title = ar
      ? `${num} ${tr(rec ? rec.title : '')} — الهندسة اليومية`
      : `${num} ${rec ? rec.title : ''} — Everyday Engineering`;
  } else if (hash === 'heritage') {
    document.title = ar ? 'مجموعة التراث — ١٠٠١ اختراع ثلاثية الأبعاد'
      : 'Heritage Collection — 1001 Inventions in 3D';
  } else if (hash === 'robotics') {
    document.title = ar ? 'مجموعة الروبوتات — ٢٤ محاضرة ثلاثية الأبعاد'
      : 'Robotics Collection — TTC Robotics in 3D';
  } else if (hash === 'lab') {
    document.title = ar ? 'المختبر — الهندسة اليومية' : 'The Lab — Everyday Engineering';
  } else {
    document.title = ar ? 'الهندسة اليومية — الاستثنائي في المألوف'
      : 'Everyday Engineering — the extraordinary in the ordinary';
  }
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', ar ? META_AR : META_EN);
}

/* v3.2 · tiny read-only audit hook: which sliders have live handlers,
   how many pickable parts exist, and the state of the new universal toggles. */
window.EE_AUDIT = () => mounted.filter((m) => !m.disposed).map((m) => ({
  name: m.name,
  params: m.api.paramIds(),
  parts: m.api.parts().length,
  pickables: m.pickables.length,
  quality: m.quality,
  explode: m.api.explodeValue(),
  explodeInfo: m.api.explodeInfo ? m.api.explodeInfo() : null,
  stageProgress: m.api.stageProgress ? m.api.stageProgress() : null,
  homeResidual: m.api.homeResidual ? m.api.homeResidual() : null,
  labels: m.api.labelsValue()
}));

/* v3.4 · read-only part inventory with world-space centres. Used to author
   and verify the per-model disassembly specifications in data/explosions.js. */
window.EE_DEBUG_SCENE = () => mounted.filter((m) => !m.disposed).map((m) => m.root);

window.EE_PART_DETAIL = () => mounted.filter((m) => !m.disposed).map((m) => ({
  name: m.name,
  parts: m.api.parts().map((p) => ({
    id: p.id,
    title: p.title,
    text: p.text,
    centre: m.api.centre(p.object)?.toArray().map((n) => Number(n.toFixed(3)))
  })),
  explodeInfo: m.api.explodeInfo ? m.api.explodeInfo() : null
}));

/* v6.1 · the wing is a separate document, and the Referer header arrives with
   no fragment — so "Main site →" in the wing always returned to the front door,
   even for a reader who left #/heritage. Note the page here, on the way out;
   the wing reads it back (sessionStorage is per origin, so they share it). */
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="space/"]');
  if (!a) return;
  try { sessionStorage.setItem('ee:from', location.hash || '#/'); } catch (err) { /* private mode */ }
}, true);

/* v5.1 · masthead navigation.
   Two jobs: keep the current page marked, and run the disclosure menu the
   masthead collapses into on narrow screens. Both live here rather than in
   index.html so the state follows the router, including back/forward. */

/** Which nav item owns the current hash? Lectures also owns 1–36. */
function navKey() {
  const h = location.hash.replace(/^#\/?/, '');
  if (h.startsWith('lecture/')) {
    const n = Number(h.split('/')[1]);
    if (n >= 101 && n <= 114) return 'heritage';
    if (n >= 201 && n <= 224) return 'robotics';
    return 'lectures';
  }
  if (h === 'heritage' || h === 'robotics' || h === 'lab') return h;
  if (h === 'lectures' || h === 'about') return h;
  return 'lectures';
}

function syncNavCurrent() {
  const key = navKey();
  document.querySelectorAll('#site-nav a[data-nav]').forEach((a) => {
    const on = a.dataset.nav === key;
    a.classList.toggle('is-current', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function setupNav() {
  const head = document.getElementById('masthead');
  const btn = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!head || !btn || !nav) return;

  const setOpen = (open) => {
    head.dataset.navOpen = open ? 'true' : 'false';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const label = tr(open ? 'Close menu' : 'Menu');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  };
  setOpen(false);

  btn.addEventListener('click', () => setOpen(head.dataset.navOpen !== 'true'));

  /* a link press always closes the panel, even when the hash does not change */
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && head.dataset.navOpen === 'true') { setOpen(false); btn.focus(); }
  });

  /* leaving the narrow layout resets the state so the bar is not stuck open.
     matchMedia is guarded because not every embedder provides it. */
  const wide = typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 901px)') : null;
  if (wide) {
    const onWide = () => { if (wide.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  window.addEventListener('hashchange', () => setOpen(false));

  /* Section anchors on the index ("Lectures", "About") used to re-render the
     whole view — remounting both live mini-models — just to scroll a few
     hundred pixels. When the index is already on screen, move the URL with
     pushState (which fires no hashchange) and scroll instead. From any other
     view the normal hash navigation still renders the index first. */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href="#lectures"], a[href="#about"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target || !document.getElementById('lectures')) return;  /* not the index */
    e.preventDefault();
    setOpen(false);
    if (location.hash !== '#' + id) {
      try { history.pushState(null, '', '#' + id); } catch (err) { location.hash = '#' + id; return; }
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    syncNavCurrent();
  });
  /* the label is bilingual, so refresh it when the language flips */
  document.addEventListener('ee:langchange', () => setOpen(head.dataset.navOpen === 'true'));
}

function route() { renderRoute(); syncChrome(); syncNavCurrent(); }
/* Canvas callouts are baked textures; rebuilding the current view on a
   language switch redraws them in the newly selected language. */
document.addEventListener('ee:langchange', () => { syncChrome(); route(); });
window.addEventListener('hashchange', route);
setupNav();
route();

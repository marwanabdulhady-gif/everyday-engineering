/* Space Memory comic reader (namespaced) */
(function(){if(window.__SM_COMIC_LOADED__)return;window.__SM_COMIC_LOADED__=true;

(function () {
  const $ = id => document.getElementById(id);
  const seq = (p, n) => Array.from({ length: n }, (_, i) => `images/${p}-${String(i + 1).padStart(2, '0')}.jpg`);
  const WORLDS = {
    moon: { name: 'The Moon', color: '#cbd5e1' },
    mars: { name: 'Mars', color: '#fb923c' },
    deep: { name: 'Deep Space', color: '#a78bfa' }
  };
  /* World -> two stories -> comic or video.
     Comic: images: seq('prefix', pageCount) (page images in images/).  Video: src: 'videos/name.mp4' (optional poster: 'images/x.jpg').
     Leave images empty / src empty to show "Coming soon". Titles and blurbs are free to rename. */
  const STORIES = {
    moon: [
      { title: 'First Story', comic: { title: 'Moon Comic 1', images: [] }, video: { title: 'Moon Video 1', src: '' } },
      { title: 'Second Story', comic: { title: 'Moon Comic 2', images: [] }, video: { title: 'Moon Video 2', src: '' } }
    ],
    mars: [
      { title: "Marv's Mars Mission", blurb: "Marv's adventure to Mars.",
        comic: { title: "Marv's Comic Book", images: seq('comic', 15),
          alts: ["Mighty Mars cover", "Mission control", "Building Marv in the lab", "The Great Launch", "Marv sleeping in deep space", "The Red Descent", "Touchdown on Mars", "Zap-glow-zing", "The great dust storm", "The sun returns", "Marv on Mt. Sharp", "Final report", "A legacy shaped", "Astro-Adventures", "The story of Marv"] },
        video: { title: "Marv's Video", src: '' } },
      { title: 'Second Story', comic: { title: 'Mars Comic 2', images: [] }, video: { title: 'Mars Video 2', src: '' } }
    ],
    deep: [
      { title: 'First Story', comic: { title: 'Deep Space Comic 1', images: [] }, video: { title: 'Deep Space Video 1', src: '' } },
      { title: 'Second Story', comic: { title: 'Deep Space Comic 2', images: [] }, video: { title: 'Deep Space Video 2', src: '' } }
    ]
  };

  /* world -> story -> comic / video */
  let stage = 'worlds', world = null, story = 0, IM = [], AL = [];
  const vid = $('comicVideo');
  const img = s => `<img src="${s}" alt="" class="w-full h-full object-cover">`;
  const tag = (icon, text) => `<span class="sm-tag"><i class="fa-solid ${icon}"></i> ${text}</span>`;
  const soon = '<span class="sm-soon">Coming soon</span>';
  const card = (i, ok, color, tg, cover, title, sub) => `<button class="sm-comic-card" data-i="${i}" ${ok ? '' : 'disabled'} style="--c:${color}"><div class="cover">${tg}${cover}</div><div><h3 class="font-nasa font-bold text-xl">${title}</h3><p class="text-sm text-gray-400">${sub}</p></div></button>`;
  function show(s, title, sub) {
    stage = s;
    const now = $('comicNow');
    if (now) now.hidden = s !== 'worlds';
    $('stageWorlds').classList.toggle('hidden', s !== 'worlds');
    $('stageComics').classList.toggle('hidden', s !== 'stories' && s !== 'formats');
    $('stageReader').classList.toggle('hidden', s !== 'reader');
    $('stageVideo').classList.toggle('hidden', s !== 'video');
    if (s !== 'video') { vid.pause(); vid.removeAttribute('src'); vid.load(); }
    $('backBtn').classList.toggle('hidden', s === 'worlds');
    /* v6.0 · on the very first paint world is still null, and the old one-liner
       read STORIES[null][0] and threw — which is why the shelf kept the static
       "Choose a World" heading and never ran its own setup. */
    let back = 'Back to worlds';
    if (s === 'formats' && world && WORLDS[world]) back = 'Back to ' + WORLDS[world].name;
    else if ((s === 'reader' || s === 'video') && world && STORIES[world] && STORIES[world][story]) back = 'Back to ' + STORIES[world][story].title;
    $('backLbl').textContent = back;
    const shelf = $('comic');
    if (shelf) shelf.classList.toggle('reading', s === 'reader');
    $('comicTitle').textContent = title; $('comicSub').textContent = sub;
    scrollTo({ top: 0, behavior: 'smooth' });
  }
  function openWorlds() { show('worlds', 'The Comic Shelf', 'Marv\u2019s Mars comic is ready to read. The Moon and Deep Space are still being drawn.'); }
  function openWorld(w) {
    world = w; const W = WORLDS[w];
    $('comicCards').innerHTML = STORIES[w].map((s, i) => {
      const okC = s.comic.images.length > 0, okV = !!s.video.src, ok = okC || okV;
      const art = okC ? img(s.comic.images[0]) : s.video.poster ? img(s.video.poster) : `<span class="sm-soon">${s.title}</span>`;
      return card(i, ok, W.color, tag('fa-bookmark', 'Story ' + (i + 1)), ok ? art : soon, s.title, s.blurb || (ok ? [okC && 'Comic', okV && 'Video'].filter(Boolean).join(' · ') : 'On the way'));
    }).join('');
    show('stories', W.name, 'Two stories are waiting here. Pick one.');
  }
  function openStory(i) {
    story = i; const s = STORIES[world][i], W = WORLDS[world], okC = s.comic.images.length > 0, okV = !!s.video.src;
    $('comicCards').innerHTML =
      card(0, okC, W.color, tag('fa-book-open', 'Comic'), okC ? img(s.comic.images[0]) : soon, s.comic.title, okC ? s.comic.images.length + ' pages' : 'On the way') +
      card(1, okV, W.color, tag('fa-circle-play', 'Video'), okV ? (s.video.poster ? img(s.video.poster) : '') + '<i class="fa-solid fa-circle-play play"></i>' : soon, s.video.title, okV ? 'Watch the story' : 'On the way');
    show('formats', W.name + ' \u00b7 ' + s.title, 'Read it as a comic or watch it as a video.');
  }
  function openFormat(i) {
    const s = STORIES[world][story];
    if (i === 1) { show('video', s.video.title, 'Press play to watch.'); vid.poster = s.video.poster || ''; vid.src = s.video.src; return; }
    IM = s.comic.images; AL = s.comic.alts || IM.map((_, k) => `${s.comic.title}, page ${k + 1}`);
    show('reader', s.comic.title, 'Flip through the story page by page. Tap the page, use the arrows, or swipe.');
    build();
  }
  $('stageWorlds').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) openWorld(b.dataset.w); });
  $('comicCards').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; if (stage === 'stories') openStory(+b.dataset.i); else openFormat(+b.dataset.i); });
  $('backBtn').addEventListener('click', () => { if (stage === 'stories') openWorlds(); else if (stage === 'formats') openWorld(world); else openStory(story); });

  /* v6.0 · what is actually on each shelf, said out loud, so the empty worlds
     stop reading as "the comic is missing". */
  const countOf = w => {
    const st = STORIES[w] || [];
    const comics = st.filter(s => s.comic.images.length).length;
    const pages = st.reduce((n, s) => n + s.comic.images.length, 0);
    const vids = st.filter(s => s.video.src).length;
    if (!comics && !vids) return 'Two stories · in the works';
    const bits = [];
    if (comics) bits.push(comics + (comics > 1 ? ' comics' : ' comic'));
    if (pages) bits.push(pages + ' pages');
    if (vids) bits.push(vids + (vids > 1 ? ' videos' : ' video'));
    return bits.join(' · ');
  };
  document.querySelectorAll('[data-meta]').forEach(el => { el.textContent = countOf(el.dataset.meta); });

  /* v6.0 · deep links. '#comic' opens the shelf; '#comic/mars' a world;
     '#comic/mars/0' a story; '#comic/mars/0/comic' the reader itself. Read
     from the hash only — never written — so the wing's own router keeps
     owning history and nothing ping-pongs. */
  const FORMATS = { comic: 0, video: 1 };
  function readRoute() {
    const bits = (location.hash || '').replace(/^#/, '').split('/');
    if (bits[0] !== 'comic') return;
    const w = bits[1];
    if (!w) { openWorlds(); return; }
    if (!WORLDS[w] || !STORIES[w]) return;
    const i = bits[2] === undefined || bits[2] === '' ? null : +bits[2];
    if (i === null || !STORIES[w][i]) { openWorld(w); return; }
    const f = bits[3] === undefined ? null : FORMATS[String(bits[3]).toLowerCase()];
    openWorld(w); openStory(i);
    if (f === 0 || f === 1) openFormat(f);
  }
  window.__SM_COMIC_ROUTE__ = readRoute;
  window.SMComic = { open: readRoute, shelf: openWorlds, stories: STORIES, worlds: WORLDS };
  addEventListener('hashchange', readRoute);
  if (/^#comic(\/|$)/.test(location.hash || '')) setTimeout(readRoute, 0);

  /* v6.0 · and the links do not wait for anyone else to hand us the hash. Any
     anchor that points into this page opens the stage itself, in the capture
     phase, so the front door works whichever router gets to it first — and
     works when the hash is already the one being clicked. */
  document.addEventListener('click', function (e) {
    const a = e.target && e.target.closest ? e.target.closest('a[href^="#comic"]') : null;
    if (!a) return;
    const h = a.getAttribute('href').slice(1);
    if (!/^comic(\/|$)/.test(h)) return;
    e.preventDefault();
    if (location.hash.slice(1) !== h) { try { history.pushState(null, '', '#' + h); } catch (err) { } }
    readRoute();
  }, true);

  /* realistic Moon, Mars & galaxy, all drawn in code; each one turns a little on hover */
  const H3 = (x, y, z, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453; return n - Math.floor(n); };
  const lerp = (a, b, t) => a + (b - a) * t;
  function N3(x, y, z, s) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), fx = x - xi, fy = y - yi, fz = z - zi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
    const q = k => lerp(lerp(H3(xi, yi, zi + k, s), H3(xi + 1, yi, zi + k, s), u), lerp(H3(xi, yi + 1, zi + k, s), H3(xi + 1, yi + 1, zi + k, s), u), v);
    return lerp(q(0), q(1), w);
  }
  const FB = (x, y, z, s, o) => { let a = 0, t = 0, m = .5, f = 1; for (let i = 0; i < o; i++) { a += m * N3(x * f, y * f, z * f, s); t += m; f *= 2; m *= .5; } return a / t; };
  const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* eases a value toward a goal while the card is hovered / focused, and back when it is not */
  function hoverTurn(cv, start, amount, draw) {
    let v = start, goal = start, raf = 0;
    const tick = () => { v += (goal - v) * .06; draw(v); raf = Math.abs(goal - v) > Math.abs(amount) * .002 ? requestAnimationFrame(tick) : 0; };
    const to = g => { goal = g; if (!raf) raf = requestAnimationFrame(tick); };
    if (!still) {
      const card = cv.closest('.sm-world-card');
      ['mouseenter', 'focus'].forEach(e => card.addEventListener(e, () => to(start + amount)));
      ['mouseleave', 'blur'].forEach(e => card.addEventListener(e, () => to(start)));
    }
    draw(start);
  }

  function planet(cv, mars, start) {
    const S = cv.width = cv.height = 400, C = S / 2, R = 186, TW = 768, TH = 384, ctx = cv.getContext('2d'), T = mars ? .44 : .12;
    let sd = mars ? 7 : 3; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const tex = new Uint8ClampedArray(TW * TH * 3), Ht = new Float32Array(TW * TH), SC = TW / 1024, K = .2 / SC;
    function* build() {
      for (let j = 0; j < TH; j++) {                       /* 1. colour + rough ground from noise */
        const la = (.5 - (j + .5) / TH) * Math.PI, cl = Math.cos(la), y = Math.sin(la);
        for (let i = 0; i < TW; i++) {
          const lo = (i / TW - .5) * 6.2832, x = cl * Math.sin(lo), z = cl * Math.cos(lo), t = (j * TW + i) * 3;
          let r, g, b, h;
          if (!mars) {
            const mare = sm(.5, .6, FB(x * 1.4, y * 1.4, z * 1.4, 3, 3)), g1 = FB(x * 8, y * 8, z * 8, 5, 4), g2 = FB(x * 38, y * 38, z * 38, 6, 3);
            const v = Math.min(1, Math.max(0, .72 - .36 * mare + (g1 - .5) * .3 + (g2 - .5) * .18)) * 238;
            r = v * 1.03; g = v; b = v * .95; h = ((g1 - .5) * 12 + (g2 - .5) * 4) * (1 - .6 * mare) * SC;
          } else {
            const big = sm(.46, .6, FB(x * 1.8, y * 1.8, z * 1.8, 11, 4)), mid = sm(.4, .7, FB(x * 3.5, y * 3.5, z * 3.5, 2, 3));
            const g1 = FB(x * 10, y * 10, z * 10, 12, 4), g2 = FB(x * 40, y * 40, z * 40, 13, 3), st = FB(x * 3, y * 14, z * 3, 21, 3);
            const dv = .84 + (g1 - .5) * .5 + (g2 - .5) * .22 + (st - .5) * .3;
            r = lerp(lerp(214, 160, mid), 84, big * .85) * dv; g = lerp(lerp(128, 84, mid), 46, big * .85) * dv; b = lerp(lerp(78, 52, mid), 36, big * .85) * dv;
            h = ((g1 - .5) * 10 + (g2 - .5) * 4) * SC;
          }
          tex[t] = r; tex[t + 1] = g; tex[t + 2] = b; Ht[j * TW + i] = h;
        }
        if (j % 10 === 0) yield;
      }
      const NC = mars ? 150 : 540;                         /* 2. impact craters: bowl, raised rim, bright young ones */
      for (let k = 0; k < NC; k++) {
        const lo = rnd() * 6.2832, la = Math.asin(2 * rnd() - 1), rmin = mars ? .012 : .008, rmax = mars ? .1 : .15;
        const r = rmin * Math.pow(rmax / rmin, Math.pow(rnd(), 1.6)), cx = Math.cos(la) * Math.sin(lo), cy = Math.sin(la), cz = Math.cos(la) * Math.cos(lo);
        const amp = mars ? .6 : 1 - .75 * sm(.5, .6, FB(cx * 1.4, cy * 1.4, cz * 1.4, 3, 3)), rt = r * TW / 6.2832, depth = .4 * rt * amp, fresh = k % 6 === 0;
        const jc = Math.floor((.5 - la / Math.PI) * TH), ic = Math.floor((lo / 6.2832 + .5) * TW), rows = Math.ceil(rt * 2.3);
        for (let dj = -rows; dj <= rows; dj++) {
          const j = jc + dj; if (j < 0 || j >= TH) continue;
          const lj = (.5 - (j + .5) / TH) * Math.PI, cl = Math.cos(lj), cols = Math.min(TW / 2, Math.ceil(rt * 2.3 / Math.max(.05, cl)));
          for (let di = -cols; di <= cols; di++) {
            const i = (ic + di + TW) % TW, li = (i / TW - .5) * 6.2832;
            const dot = cl * Math.sin(li) * cx + Math.sin(lj) * cy + cl * Math.cos(li) * cz, d = Math.acos(Math.min(1, dot)) / r;
            if (d > 2.3) continue;
            let h = 0;
            if (d < 1) { h = -depth * (1 - d * d); if (!mars && r > .07) h += depth * .55 * Math.exp(-(d / .2) * (d / .2)); }
            h += .28 * depth * Math.exp(-((d - 1) / .16) * ((d - 1) / .16));
            const idx = j * TW + i; Ht[idx] += h;
            if (fresh) { const f = 1 + .3 * amp * Math.exp(-d * d / 1.4), t = idx * 3; tex[t] *= f; tex[t + 1] *= f; tex[t + 2] *= f; }
          }
        }
        if (k % 25 === 0) yield;
      }
      for (let j = 0; j < TH; j++) {                       /* 3. light the relief from the upper left (+ Mars polar caps) */
        const la = (.5 - (j + .5) / TH) * Math.PI, jp = Math.max(0, j - 1), jn = Math.min(TH - 1, j + 1), cl = Math.cos(la), y = Math.sin(la);
        for (let i = 0; i < TW; i++) {
          const ip = (i + TW - 1) % TW, inx = (i + 1) % TW, em = 1 + K * (Ht[jn * TW + inx] - Ht[jp * TW + ip]), t = (j * TW + i) * 3;
          let r = tex[t] * em, g = tex[t + 1] * em, b = tex[t + 2] * em;
          if (mars) {
            const lo = (i / TW - .5) * 6.2832, cap = sm(1.22, 1.34, Math.abs(la) + (FB(cl * Math.sin(lo) * 6, y * 6, cl * Math.cos(lo) * 6, 5, 3) - .5) * .2);
            r = lerp(r, 240 * (1 + .6 * (em - 1)), cap); g = lerp(g, 235 * (1 + .6 * (em - 1)), cap); b = lerp(b, 230 * (1 + .6 * (em - 1)), cap);
          }
          tex[t] = r; tex[t + 1] = g; tex[t + 2] = b;
        }
        if (j % 16 === 0) yield;
      }
      const n = S * S, row = new Uint16Array(n), col = new Float32Array(n), sh = new Float32Array(n), rim = new Float32Array(n), img = ctx.createImageData(S, S), d = img.data;
      const L = [-.5, .42, .75], ll = Math.hypot(L[0], L[1], L[2]), cT = Math.cos(T), sT = Math.sin(T);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const i = y * S + x, nx = (x + .5 - C) / R, ny = (y + .5 - C) / R, r2 = nx * nx + ny * ny, a = Math.min(1, Math.max(0, (1 - Math.sqrt(r2)) * R + .5));
        if (!a) continue;
        const nz = Math.sqrt(Math.max(0, 1 - r2)), vy = -ny, py = vy * cT + nz * sT, pz = -vy * sT + nz * cT, dot = (nx * L[0] + vy * L[1] + nz * L[2]) / ll;
        sh[i] = .12 + .88 * Math.pow(Math.max(0, dot), .75);
        if (mars) rim[i] = Math.pow(Math.sqrt(Math.min(1, r2)), 8) * .5 * sm(-.3, .4, dot);
        row[i] = Math.min(TH - 1, Math.max(0, Math.floor((.5 - Math.asin(Math.max(-1, Math.min(1, py))) / Math.PI) * TH)));
        col[i] = (Math.atan2(nx, pz) / 6.2832 + .5) * TW; d[i * 4 + 3] = a * 255;
      }
      return off => {
        for (let i = 0; i < n; i++) {
          if (!d[i * 4 + 3]) continue;
          const t = (row[i] * TW + ((((col[i] + off) % TW) + TW) % TW | 0)) * 3, s = sh[i], q = rim[i];
          d[i * 4] = tex[t] * s + 255 * q; d[i * 4 + 1] = tex[t + 1] * s + 140 * q; d[i * 4 + 2] = tex[t + 2] * s + 80 * q;
        }
        ctx.putImageData(img, 0, 0);
      };
    }
    const it = build(), step = () => {
      const t0 = performance.now(); let r;
      while (!(r = it.next()).done) if (performance.now() - t0 > 10) break;
      if (r.done) hoverTurn(cv, start, -90, r.value); else setTimeout(step, 0);
    };
    step();
  }

  function galaxy(cv) {
    const S = cv.width = cv.height = 400, C = 200, ctx = cv.getContext('2d');
    let sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, gs = () => (rnd() + rnd() + rnd() - 1.5) / .75;
    const sprite = rgb => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(.4, `rgba(${rgb},.35)`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c; };
    const SP = { blue: sprite('120,160,255'), pink: sprite('255,110,170'), dark: sprite('20,10,10') };
    const arm = r => 3.2 * Math.log(1 + r / 20), mk = (n, f) => Array.from({ length: n }, f), side = () => rnd() < .5 ? 0 : Math.PI;
    const haze = mk(1500, () => { const r = 14 + Math.pow(rnd(), 1.4) * 170; return { r, th: arm(r) + side() + gs() * .3, s: 16 + (1 - r / 190) * 26 + rnd() * 10, al: .04 + rnd() * .05, k: rnd() < .08 ? 'pink' : 'blue' }; });
    const dust = mk(520, () => { const r = 24 + rnd() * 150; return { r, th: arm(r) + side() - .34 + gs() * .08, s: 10 + rnd() * 12, al: .05 + rnd() * .06 }; });
    const stars = mk(5200, () => {
      const u = rnd(); let r, th;
      if (u < .62) { r = 6 + Math.pow(rnd(), 1.3) * 176; th = arm(r) + side() + gs() * .34; }
      else if (u < .82) { r = 4 + Math.pow(rnd(), 2) * 180; th = rnd() * 6.2832; }
      else { r = Math.abs(gs()) * 26 + 2; th = rnd() * 6.2832; }
      return { r, th, c: r < 30 ? '255,228,170' : (rnd() < .78 ? '195,215,255' : '255,235,215'), a: .35 + rnd() * .65, z: rnd() < .06 ? 2 : 1 };
    }).sort((a, b) => a.c < b.c ? -1 : a.c > b.c ? 1 : 0);
    const bg = mk(70, () => ({ x: rnd() * S, y: rnd() * S, a: .2 + rnd() * .6 }));
    const ca = Math.cos(-.45), sa = Math.sin(-.45), KK = .46;
    const pt = (r, th, w) => { const a = th + w * (1.35 - r / 150), x = r * Math.cos(a), y = r * Math.sin(a) * KK; return [C + x * ca - y * sa, C + x * sa + y * ca]; };
    const draw = w => {
      ctx.clearRect(0, 0, S, S);
      ctx.globalCompositeOperation = 'lighter';
      for (const h of haze) { const [x, y] = pt(h.r, h.th, w); ctx.globalAlpha = h.al; ctx.drawImage(SP[h.k], x - h.s, y - h.s * .8, h.s * 2, h.s * 1.6); }
      ctx.globalCompositeOperation = 'source-atop';
      for (const d of dust) { const [x, y] = pt(d.r, d.th, w); ctx.globalAlpha = d.al; ctx.drawImage(SP.dark, x - d.s, y - d.s * .7, d.s * 2, d.s * 1.4); }
      ctx.globalCompositeOperation = 'lighter'; let cc = '';
      for (const s of stars) { if (s.c !== cc) { ctx.fillStyle = `rgb(${s.c})`; cc = s.c; } const [x, y] = pt(s.r, s.th, w); ctx.globalAlpha = s.a; ctx.fillRect(x, y, s.z, s.z); }
      ctx.fillStyle = '#fff'; for (const b of bg) { ctx.globalAlpha = b.a; ctx.fillRect(b.x, b.y, 1, 1); }
      const g = ctx.createRadialGradient(C, C, 0, C, C, 52); g.addColorStop(0, 'rgba(255,246,225,1)'); g.addColorStop(.12, 'rgba(255,222,160,.85)'); g.addColorStop(.4, 'rgba(255,170,90,.28)'); g.addColorStop(1, 'rgba(255,140,60,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.save(); ctx.translate(C, C); ctx.scale(1, .72); ctx.translate(-C, -C); ctx.fillRect(0, 0, S, S); ctx.restore();
      ctx.globalCompositeOperation = 'source-over';
    };
    hoverTurn(cv, 0, .55, draw);
  }
  document.querySelectorAll('canvas[data-planet]').forEach((cv, k) => setTimeout(() => { const p = cv.dataset.planet; if (p === 'deep') galaxy(cv); else planet(cv, p === 'mars', 0); }, 80 + k * 200));


  /* page-flip reader */
  const bk = $('comicBook'), wrap = $('comicWrap');
  const lbl = $('comicLbl'), prev = $('comicPrev'), next = $('comicNext');
  const mq = matchMedia('(min-width: 900px)');
  let cur = 0, sheets = [], spread = true, tx = 0, moved = false, vis = false;

  const face = (i, cls, endText) => i < IM.length
    ? `<div class="sm-cf ${cls}"><img src="${IM[i]}" alt="${AL[i]}" draggable="false"></div>`
    : `<div class="sm-cf ${cls} blank">${endText ? 'THE END!' : ''}</div>`;
  const max = () => spread ? sheets.length : sheets.length - 1;

  function build() {
    if (stage !== 'reader') return;
    spread = mq.matches; cur = 0; sheets = []; bk.innerHTML = '';
    bk.className = 'sm-cbook ' + (spread ? 'spread' : 'single');
    const n = spread ? Math.ceil(IM.length / 2) : IM.length;
    for (let k = 0; k < n; k++) {
      const el = document.createElement('div'); el.className = 'sm-csheet';
      el.innerHTML = spread ? face(2 * k, 'front') + face(2 * k + 1, 'back', true) : face(k, 'front') + '<div class="sm-cf back blank"></div>';
      bk.appendChild(el); sheets.push(el);
    }
    render(true);
  }

  function render(inst) {
    sheets.forEach((el, i) => {
      const fl = i < cur, z = fl ? i + 1 : sheets.length - i;
      if (el._f !== undefined && el._f !== fl && !inst) { el.style.zIndex = 99; setTimeout(() => el.style.zIndex = z, 900); }
      else el.style.zIndex = z;
      el._f = fl; el.classList.toggle('flipped', fl);
    });
    bk.style.transform = spread ? (cur === 0 ? 'translateX(-25%)' : cur === sheets.length ? 'translateX(25%)' : 'translateX(0)') : '';
    lbl.textContent = spread
      ? (cur === 0 ? 'Cover' : cur === sheets.length ? 'The End' : `Pages ${2 * cur}\u2013${Math.min(2 * cur + 1, IM.length)} of ${IM.length}`)
      : `Page ${cur + 1} of ${IM.length}`;
    prev.disabled = cur === 0; next.disabled = cur >= max();
  }

  /* page-flip sound: plays audio/flip.mp3 (a real page-turn recording). If that file is missing, a crisp paper turn
     is made with the Web Audio API instead. start / length (seconds) pick which part of the file plays; length 0 = all of it. */
  let ac = null, muted = false;
  try { muted = localStorage.getItem('comicMuted') === '1'; } catch (e) {}
  const FLIP = { file: 'audio/flip.mp3', start: 0, length: 0 };
  let pool = null, pi = 0;   /* a few ready-loaded copies so quick flips play instantly and can overlap */
  { const a = new Audio(FLIP.file); a.preload = 'auto'; a.addEventListener('canplaythrough', () => { pool = [a, a.cloneNode(), a.cloneNode()]; }, { once: true }); }
  function flipSound() {
    if (muted) return;
    if (pool) { const c = pool[pi++ % pool.length]; clearTimeout(c._t); c.currentTime = FLIP.start; c.volume = .8; c.play().catch(() => {}); if (FLIP.length) c._t = setTimeout(() => c.pause(), FLIP.length * 1000); return; }
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const sr = ac.sampleRate, n = Math.floor(sr * .3), buf = ac.createBuffer(1, n, sr), d = buf.getChannelData(0);
      let lp = 0;
      for (let k = 0; k < n; k++) {
        const t = k / sr, w = Math.random() * 2 - 1;
        lp += (w - lp) * .35;
        const body = Math.pow(Math.sin(Math.PI * Math.min(1, t / .21)), 1.4);      /* soft rise and fall of the turn */
        const rustle = Math.random() < .02 ? 1.8 : .55;                            /* crinkly paper texture */
        const slap = t > .2 ? Math.exp(-(t - .2) * 70) * 1.1 : 0;                  /* the page landing */
        d[k] = (lp * rustle * body + w * slap) * .5;
      }
      const src = ac.createBufferSource(), hp = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), lo = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf; src.playbackRate.value = .92 + Math.random() * .2;           /* every flip sounds a little different */
      hp.type = 'highpass'; hp.frequency.value = 1200;
      pk.type = 'peaking'; pk.frequency.value = 3200; pk.gain.value = 5; pk.Q.value = .9;
      lo.type = 'lowpass'; lo.frequency.value = 7500; g.gain.value = .9;
      src.connect(hp); hp.connect(pk); pk.connect(lo); lo.connect(g); g.connect(ac.destination); src.start();
    } catch (e) {}
  }
  const snd = $('comicSnd');
  const paintSnd = () => { snd.innerHTML = `<i class="fa-solid ${muted ? 'fa-volume-xmark' : 'fa-volume-high'}"></i>`; snd.setAttribute('aria-label', muted ? 'Turn page sound on' : 'Turn page sound off'); };
  snd.addEventListener('click', () => { muted = !muted; try { localStorage.setItem('comicMuted', muted ? '1' : '0'); } catch (e) {} paintSnd(); if (!muted) flipSound(); });
  paintSnd();

  function go(d) { const n = cur + d; if (n < 0 || n > max()) return; cur = n; flipSound(); render(); }

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  bk.addEventListener('click', e => {
    if (moved) { moved = false; return; }
    const r = bk.getBoundingClientRect(), x = e.clientX - r.left;
    go(x > r.width * (spread ? 0.5 : 0.35) ? 1 : -1);
  });
  bk.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  bk.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 45) { moved = true; go(dx < 0 ? 1 : -1); }
  });
  new IntersectionObserver(en => { vis = en[0].isIntersecting; }, { threshold: 0.3 }).observe(wrap);
  addEventListener('keydown', e => {
    if (!vis || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  });
  mq.addEventListener('change', build);
})();

})();

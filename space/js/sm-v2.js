/* =========================================================
   SPACE MEMORY v2 — merged runtime
   Everything Space Memory needs, scoped so it can live beside SOLVIX.
   - starfield + cosmic canvas (#sm-canvas)
   - AI mission assistant (scoped ids: sm-ai*)
   - discovery + quiz progress (localStorage, shared)
   - per-page mount hooks (hero parallax, journey scroll, worlds modal,
     quiz engine, comic reader)
   ========================================================= */
(function () {
  'use strict';

  const boot = () => {
    const page = document.body.dataset.smPage || '';

    /* ---------------------------------------------------------
       1. COSMIC STARFIELD BACKDROP (scoped to #sm-canvas)
       --------------------------------------------------------- */
    const canvas = document.getElementById('sm-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let stars = [], dust = [], bursts = [];
      const mouse = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

      function resize() {
        canvas.width = innerWidth; canvas.height = innerHeight;
        stars = [];
        const n = Math.floor((canvas.width * canvas.height) / 3200);
        const colors = ['#FFFFFF', '#0072CE', '#70B5FF', '#FF8D80', '#FC3D21'];
        for (let i = 0; i < n; i++) stars.push({
          x: Math.random() * canvas.width, y: Math.random() * canvas.height,
          r: Math.random() * 1.5 + 0.3,
          base: Math.random() * 0.7 + 0.2, a: 0,
          sp: Math.random() * 0.03 + 0.008, ph: Math.random() * Math.PI * 2,
          c: colors[Math.floor(Math.random() * colors.length)],
          px: Math.random() * 0.04 + 0.01
        });
      }

      addEventListener('mousemove', e => {
        mouse.tx = e.clientX; mouse.ty = e.clientY;
        if (reduced) return;
        for (let i = 0; i < 2; i++) dust.push({
          x: e.clientX + (Math.random() - 0.5) * 10, y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2,
          s: Math.random() * 2.5 + 1, a: 1,
          c: Math.random() > 0.4 ? '#0072CE' : '#FC3D21'
        });
      });
      addEventListener('click', e => {
        if (reduced) return;
        for (let i = 0; i < 36; i++) {
          const ang = (i / 36) * Math.PI * 2, sp = Math.random() * 4 + 2;
          bursts.push({
            x: e.clientX, y: e.clientY, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
            s: Math.random() * 3.5 + 1.5, a: 1,
            c: i % 2 === 0 ? '#0072CE' : '#FC3D21'
          });
        }
      });

      function frame() {
        if (!document.getElementById('sm-canvas')) return;   // page navigated away
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const bg = ctx.createRadialGradient(
          canvas.width * .5, canvas.height * .3, 10,
          canvas.width * .5, canvas.height * .5, canvas.width * .8);
        bg.addColorStop(0, '#070D2A'); bg.addColorStop(.6, '#020514'); bg.addColorStop(1, '#00020A');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);

        const neb = ctx.createRadialGradient(mouse.x, mouse.y, 20, mouse.x, mouse.y, 400);
        neb.addColorStop(0, 'rgba(0, 114, 206, 0.08)'); neb.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = neb; ctx.fillRect(0, 0, canvas.width, canvas.height);

        const ox = mouse.x - canvas.width / 2, oy = mouse.y - canvas.height / 2;
        stars.forEach(s => {
          s.ph += s.sp; s.a = s.base + Math.sin(s.ph) * .3;
          ctx.beginPath(); ctx.fillStyle = s.c;
          ctx.globalAlpha = Math.max(0, Math.min(1, s.a));
          ctx.arc(s.x + ox * s.px, s.y + oy * s.px, s.r, 0, Math.PI * 2); ctx.fill();
        });

        ctx.globalAlpha = 1;
        dust = dust.filter(p => p.a > 0.02);
        dust.forEach(p => {
          p.x += p.vx; p.y += p.vy; p.a *= 0.94;
          ctx.beginPath(); ctx.fillStyle = p.c; ctx.globalAlpha = p.a * .7;
          ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
        });

        bursts = bursts.filter(p => p.a > 0.02);
        bursts.forEach(p => {
          p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy *= .97; p.a *= .96;
          ctx.beginPath(); ctx.fillStyle = p.c; ctx.globalAlpha = p.a;
          ctx.arc(p.x, p.y, p.s * p.a + .4, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(frame);
      }
      resize(); addEventListener('resize', resize);
      if (!reduced) requestAnimationFrame(frame);
      else { mouse.x = mouse.tx = 0; frame = null; canvas.style.display = 'none'; }
    }

    /* ---------------------------------------------------------
       2. PROGRESS MODEL (discovery + quiz), shared across the app
       --------------------------------------------------------- */
    const KEY = 'spaceMemoryFound', QUIZ_KEY = 'spaceMemoryQuizBest';
    const ITEMS = ['lm', 'ssm', 'arm', 'seis', 'rotor', 'rtg', 'mag', 'ccd'];
    let found = [];
    try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) found = v.filter(k => ITEMS.includes(k)); } catch (e) { }
    const paint = () => {
      document.querySelectorAll('[data-found]').forEach(el => el.textContent = found.length);
      document.querySelectorAll('[data-found-bar]').forEach(el => el.style.width = (found.length / ITEMS.length * 100) + '%');
    };

    window.SM = {
      items: ITEMS,
      addFound(key) {
        if (ITEMS.includes(key) && !found.includes(key)) {
          found.push(key);
          try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) { }
          paint();
        }
        return found.length;
      },
      get found() { return found.slice(); },
      best() { try { return +(localStorage.getItem(QUIZ_KEY) || 0); } catch (e) { return 0; } },
      saveBest(score) {
        try { if (score > this.best()) localStorage.setItem(QUIZ_KEY, String(score)); } catch (e) { }
      }
    };
    paint();

    /* ---------------------------------------------------------
       3. AI MISSION ASSISTANT (scoped ids so it can live anywhere)
       --------------------------------------------------------- */
    const reply = q => {
      q = q.toLowerCase();
      const K = [
        { k: ['camera', 'photo', 'picture', 'image', 'ccd'], r: 'NASA cameras capture optical and multispectral imagery, so scientists can read the minerals and terrain of a world from orbit or the ground.' },
        { k: ['antenna', 'signal', 'radio', 'communicat'], r: 'A high-gain antenna focuses a radio beam across millions of kilometres; it is how telemetry and science data still reach the Deep Space Network.' },
        { k: ['wheel', 'rover', 'drive', 'tread'], r: 'Rover wheels use machined treads and flexible titanium spokes: razor-sharp rocks and soft dust both have to be survivable, for years.' },
        { k: ['moon', 'lunar', 'eagle', 'apollo'], r: 'With no real atmosphere there is no weather to erase the past — a footprint on the Moon can outlast every building on Earth.' },
        { k: ['mars', 'red planet', 'perseverance', 'curiosity'], r: 'Mars is rust-red because its iron has oxidised, and its thin air means dust storms can wrap the whole planet for months.' },
        { k: ['power', 'sun', 'solar', 'energy', 'battery'], r: 'Most planetary machines live off solar wings, while deep-space probes use an RTG that turns the heat of decaying plutonium into steady electricity.' },
        { k: ['weight', 'heavy', 'mass', 'size'], r: 'Every kilogram costs fuel, so spacecraft are built as light as engineering allows — often huge, yet thin and almost fragile to the touch.' },
        { k: ['mission', 'explore', 'collect', 'find'], r: 'Try the Explore page: three worlds, nine storied machines, and parts that each tell you how they were left behind.' }
      ];
      const hit = K.find(o => o.k.some(w => q.includes(w)));
      return hit ? hit.r : 'Good question. The Mission Archive in Explore is the place to start — every machine there carries its own recorded story.';
    };

    window.toggleAIChat = function () {
      const p = document.getElementById('sm-aiPanel');
      if (!p) return false;
      const open = p.classList.toggle('hidden') === false;
      const i = document.getElementById('sm-aiInput');
      if (open && i) setTimeout(() => i.focus(), 60);
      return open;
    };
    window.sendQuickQ = function (text) {
      if (!document.getElementById('sm-aiPanel')) return;
      appendAI(text, 'user'); setTimeout(() => appendAI(reply(text), 'bot'), 380);
    };
    window.handleAISubmit = function (e) {
      e.preventDefault();
      const input = document.getElementById('sm-aiInput');
      const text = (input.value || '').trim(); if (!text) return;
      appendAI(text, 'user'); input.value = '';
      setTimeout(() => appendAI(reply(text), 'bot'), 380);
    };
    window.appendAIMessage = function (text, sender, allowHTML) {
      appendAI(text, sender, allowHTML);
    };
    window.appendAI = function appendAI(text, sender, allowHTML) {
      const msgs = document.getElementById('sm-aiMessages');
      if (!msgs) return;
      const div = document.createElement('div');
      div.className = sender === 'user'
        ? 'p-3 rounded-xl bg-nasa-blue text-white ml-auto max-w-[85%] font-sans'
        : 'p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-gray-200 max-w-[85%] font-sans';
      if (allowHTML) div.innerHTML = text; else div.textContent = text;
      msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
    };

    /* ---------------------------------------------------------
       4. MOUNT HOOKS — invoked on demand by the merged router,
          because the SPA shows every page from one document.
       --------------------------------------------------------- */
    const mounted = Object.create(null);
    window.__SM_MOUNT__ = function (name) {
      if (!name || mounted[name]) return;
      mounted[name] = true;
      try {
        if (name === 'home') mountHome();
        if (name === 'journey') mountJourney();
        if (name === 'worlds') mountWorlds();
        if (name === 'quiz') mountQuiz();
        if (name === 'comic') mountComic();
      } catch (e) { console.warn('[SM] mount ' + name, e); }
      paint();
    };
    // direct load of a deep link (e.g. /#quiz) — the router fires on DOM ready
    if (page) window.__SM_MOUNT__(page);

    function mountHome() {
      // gentle parallax of the hero art toward the pointer
      const art = document.querySelector('.sm-hero-art');
      if (!art || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let raf = 0;
      addEventListener('mousemove', e => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const dx = (e.clientX / innerWidth - .5) * 14;
          const dy = (e.clientY / innerHeight - .5) * 14;
          art.style.transform = `translate3d(${-dx}px,${-dy}px,0)`;
        });
      });
    }

    function mountJourney() {
      const craft = document.getElementById('sm-craft');
      const scene = document.getElementById('sm-breakupScene');
      if (!craft || !scene) return;
      const check = () => {
        const r = scene.getBoundingClientRect();
        if (r.top < innerHeight * .75 && r.bottom > 0) scene.classList.add('sm-breakup-active');
      };
      addEventListener('scroll', () => {
        const y = scrollY;
        craft.style.transform = `translateY(${Math.cos(y * .004) * 20}px) rotate(${Math.sin(y * .005) * 12}deg)`;
        check();
      }, { passive: true });
      check();
    }

    /* ---------- WORLD MAP (Space Memory's own, beside SOLVIX's globe) ---------- */
    function mountWorlds() {
      const $ = id => document.getElementById(id);
      const BTN = 'px-4 sm:px-6 py-2.5 rounded-full font-nasa font-bold text-sm tracking-wide transition-all duration-300';
      const WORLDS = {
        moon: { text: 'CURRENT TARGET: LUNAR SURFACE', dot: 'bg-slate-300', on: 'bg-nasa-blue', ground: '#334155', crater: '#1e293b' },
        mars: { text: 'CURRENT TARGET: MARS DESERT TERRAIN', dot: 'bg-nasa-red animate-pulse', on: 'bg-nasa-red', ground: '#9A3412', crater: '#7C2D12' },
        deep: { text: 'CURRENT TARGET: DEEP SPACE', dot: 'bg-violet-400 animate-pulse', on: 'bg-violet-600' }
      };
      const DEEP_BG = 'radial-gradient(ellipse at 25% 30%,#4c1d9555,transparent 55%),radial-gradient(ellipse at 80% 70%,#0b3d9166,transparent 55%),#020514';
      window.switchWorld = function (w) {
        for (const k in WORLDS) {
          const on = k === w, K = k[0].toUpperCase() + k.slice(1), o = $(k + 'Objects');
          const b = $('btn' + K);
          if (b) b.className = BTN + (on ? ' ' + WORLDS[k].on + ' text-white shadow-lg' : ' text-gray-400 hover:text-white');
          if (o) { o.classList.toggle('opacity-0', !on); o.classList.toggle('pointer-events-none', !on); }
        }
        const c = WORLDS[w], space = w === 'deep';
        if (!space) ['groundPath', 'crater1', 'crater2', 'crater3'].forEach((id, i) => { const el = $(id); if (el) el.setAttribute('fill', i ? c.crater : c.ground); });
        if ($('surfaceGraphic')) $('surfaceGraphic').style.opacity = space ? 0 : 1;
        if ($('deepStars')) $('deepStars').classList.toggle('opacity-0', !space);
        if ($('discoverSite')) $('discoverSite').style.background = space ? DEEP_BG : '';
        if ($('worldStatusText')) $('worldStatusText').textContent = c.text;
        if ($('worldStatusDot')) $('worldStatusDot').className = 'w-2 h-2 rounded-full ' + c.dot;
      };

      /* the eight talking artefacts (story text matches audio/<key>.mp3) */
      const equipmentData = window.__SM_EQUIPMENT__ || {};

      /* face screen [x,y,w,h], legs [y,x1,x2], arms [y,xL,xR] on each 64x64 symbol */
      const FACE = { lm: [21, 21, 22, 16, 0, [30, 12, 52]], ssm: [19, 18, 20, 15, 0, 0], arm: [7, 23, 20, 15, [58, 11, 21], 0], seis: [19, 24, 26, 13, [44, 24, 40], [38, 10, 54]], rotor: [18, 25, 16, 12, [54, 11, 17], 0], rtg: [19, 26, 26, 16, [44, 22, 42], 0], mag: [34, 24, 18, 14, [42, 38, 46], 0], ccd: [10, 22, 28, 22, [46, 16, 30], 0] };
      function charInner(k) {
        const [x, y, w, h, lg, ar] = FACE[k], cx = x + w / 2, f = n => +n.toFixed(1);
        const L = 'stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"';
        let s = '';
        if (lg) s += `<path d="M${lg[1]} ${lg[0]}l-2 13M${lg[2]} ${lg[0]}l2 13" ${L}/>`;
        if (ar) s += `<path d="M${ar[1]} ${ar[0]}q-7 2-8 10M${ar[2]} ${ar[0]}q7 2 8 10" ${L}/>`;
        s += `<use href="#s-${k}" width="64" height="64"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#0b1220" fill-opacity=".92" stroke="currentColor" stroke-width="1.4"/>`;
        const ey = f(y + h * .38), r = f(Math.max(1.5, h * .11));
        s += [-1, 1].map(d =>
          `<circle class="sm-eye" cx="${f(cx + d * w * .22)}" cy="${ey}" r="${r}" fill="#e2e8f0"/>` +
          `<circle cx="${f(cx + d * w * .34)}" cy="${f(y + h * .64)}" r="${f(h * .07)}" fill="#f472b6" fill-opacity=".55"/>`).join('');
        return s + `<path class="sm-smile" d="M${f(cx - w * .14)} ${f(y + h * .66)}q${f(w * .14)} ${f(h * .22)} ${f(w * .28)} 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>` +
          `<ellipse class="sm-talk" cx="${f(cx)}" cy="${f(y + h * .74)}" rx="${f(w * .1)}" ry="${f(h * .1)}" fill="currentColor"/>`;
      }
      document.querySelectorAll('svg[data-k]').forEach(s => { s.setAttribute('viewBox', '0 0 64 70'); s.innerHTML = charInner(s.dataset.k); });

      let ship = null, tw = null, busy = false, cur = null, au = null, typing = false, playing = false;
      const $id = id => document.getElementById(id);
      const sync = () => { const b = $id('modalBig'); if (b) b.classList.toggle('sm-talking', typing || playing); };

      function typeStory(t, ms) {
        const el = $id('modalStory'); if (!el) return;
        clearInterval(tw); el.style.minHeight = ''; el.textContent = t; el.style.minHeight = el.offsetHeight + 'px'; el.textContent = '';
        let i = 0; typing = true; sync();
        tw = setInterval(() => { el.textContent = t.slice(0, ++i); if (i >= t.length) { clearInterval(tw); typing = false; sync(); } }, ms);
      }
      function stopSpeech() {
        clearInterval(tw); typing = playing = false;
        if (au) { au.pause(); au.onplaying = au.onended = au.onpause = au.onerror = au.onloadedmetadata = null; au = null; }
        sync();
      }
      function speak() {
        const it = equipmentData[cur]; if (!it) return; stopSpeech();
        typeStory(it.story, 22);
        au = new Audio(it.audio);
        au.onplaying = () => { playing = true; sync(); };
        au.onpause = au.onended = au.onerror = () => { playing = false; sync(); };
        au.onloadedmetadata = () => typeStory(it.story, Math.max(15, au.duration * 1000 / it.story.length));
        au.play().catch(() => { });
      }
      window.speak = speak;
      window.openModal = function (key, btn) {
        const it = equipmentData[key]; if (!it || busy) return;
        busy = true; cur = key; ship = btn && btn.querySelector('.sm-hs-ship');
        const face = btn && btn.querySelector('svg');
        if (ship) { ship.style.transform = 'translateY(-38px) scale(1.5)'; face.classList.add('sm-talking'); }
        setTimeout(() => {
          if (face) face.classList.remove('sm-talking');
          const box = $id('modalIconBox'); if (box) box.style.color = it.color;
          const stage = $id('modalStage'); if (stage) stage.style.color = it.color;
          const use = $id('modalUse'); if (use) use.setAttribute('href', '#s-' + key);
          const big = $id('modalBig'); if (big) big.innerHTML = charInner(key);
          const t = $id('modalTitle'); if (t) t.textContent = it.title;
          const w = $id('modalWorld'); if (w) w.textContent = it.world + ' · tap me to hear it again';
          const modal = $id('itemModal'); if (modal) modal.classList.remove('hidden');
          if (big && big.animate) big.animate([{ scale: .4, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 500, easing: 'ease-out' });
          speak(); if (window.SM) window.SM.addFound(key);
        }, ship ? 480 : 0);
      };
      window.closeModal = function () {
        const m = $id('itemModal'); if (m) m.classList.add('hidden');
        stopSpeech();
        if (ship) { ship.style.transform = ''; ship = null; }
        busy = false;
      };
      addEventListener('keydown', e => { if (e.key === 'Escape') window.closeModal(); });

      /* soft page sound parity with the 3D side */
      const origOpen = window.openModal;
      window.openModal = function (k, b) {
        if (window.SolvixAudio && window.SolvixAudio.ui) window.SolvixAudio.ui();
        return origOpen(k, b);
      };
    }

    /* ---------- QUIZ ---------- */
    function mountQuiz() {
      const $ = id => document.getElementById(id);
      const QS = [
        { q: 'Why are recovered hardware pieces critical for space scientists back on Earth?', o: ['Because space junk looks cool in a museum.', 'They reveal material wear, planetary radiation, and mission discoveries.', 'To sell them as extra-terrestrial souvenirs.'], a: 1, h: 'Recovered hardware shows how space conditions affected materials, and often carries usable mission evidence.' },
        { q: 'What is the main job of a high-gain antenna on a deep-space mission?', o: ['To send data and signals back to Earth.', 'To create oxygen for astronauts.', 'To change the color of a planet.'], a: 0, h: 'A high-gain antenna carries telemetry and science data across the enormous distances back to Earth.' },
        { q: 'Why are rover wheels designed with special treads?', o: ['To make the rover look faster.', 'To help the rover travel over rocks and loose dust.', 'To collect sunlight.'], a: 1, h: 'Machined treads and flexing spokes keep traction on rocky ground and in deep, soft dust.' },
        { q: 'What does an optical imaging camera mainly collect?', o: ['Images of planetary surfaces and terrain.', 'Fuel for the spacecraft.', 'Radio power for antennas.'], a: 0, h: 'Optical cameras capture the terrain — craters, rocks, layers — that scientists then read like a history book.' },
        { q: 'Why can impact craters on the Moon stay preserved for a very long time?', o: ['Because the Moon has essentially no atmosphere or weathering like Earth.', 'Because the Moon is covered by oceans.', 'Because Mars protects the Moon from impacts.'], a: 0, h: 'No atmosphere means no wind, rain or frost — so a crater simply stays until the next impact.' }
      ];
      let cur = 0, score = 0, wrong = 0, answered = false, wrongQs = [];
      const paint = () => {
        const q = QS[cur];
        $('quizQuestionNumber').textContent = cur + 1;
        $('quizQuestion').textContent = q.q;
        $('quizProgress').style.width = ((cur + 1) / QS.length * 100) + '%';
        const box = $('quizOptions'); box.innerHTML = '';
        q.o.forEach((o, i) => {
          const b = document.createElement('button');
          b.className = 'w-full p-4 rounded-xl bg-slate-900/80 hover:bg-nasa-blue/20 border border-slate-700 hover:border-nasa-blue text-left transition-all text-sm font-medium flex items-center justify-between group';
          b.innerHTML = `<span>${o}</span><i class="fa-regular fa-circle text-gray-500 group-hover:text-nasa-lightBlue"></i>`;
          b.onclick = () => check(b, i === q.a);
          box.appendChild(b);
        });
        $('quizFeedback').className = 'hidden p-4 rounded-xl text-sm font-mono text-center';
        $('quizFeedback').textContent = '';
        $('quizResult').classList.add('hidden');
        $('nextQuestionBtn').classList.add('hidden');
        $('restartQuizBtn').classList.add('hidden');
        $('aiHelpButton').classList.add('hidden');
        answered = false;
      };
      function check(btn, ok) {
        if (answered) return; answered = true;
        const kids = [...$('quizOptions').children];
        const fb = $('quizFeedback'), q = QS[cur];
        kids.forEach(b => { b.disabled = true; b.classList.add('opacity-50'); });
        if (ok) {
          score++;
          btn.classList.remove('opacity-50', 'bg-slate-900/80', 'border-slate-700');
          btn.classList.add('bg-emerald-500/20', 'border-emerald-500', 'text-emerald-300');
          fb.className = 'p-4 rounded-xl text-sm font-mono text-center bg-emerald-500/20 border border-emerald-500 text-emerald-300';
          fb.innerHTML = '<i class="fa-solid fa-circle-check mr-2"></i><b>CORRECT!</b> Great job, Explorer.';
        } else {
          wrong++; wrongQs.push(q);
          btn.classList.remove('opacity-50', 'bg-slate-900/80', 'border-slate-700');
          btn.classList.add('bg-nasa-red/20', 'border-nasa-red', 'text-nasa-red');
          kids.forEach((b, i) => {
            if (i === q.a) { b.classList.remove('opacity-50', 'bg-slate-900/80', 'border-slate-700'); b.classList.add('bg-emerald-500/10', 'border-emerald-500/60', 'text-emerald-300'); }
          });
          fb.className = 'p-4 rounded-xl text-sm font-mono text-center bg-nasa-red/20 border border-nasa-red text-nasa-red';
          fb.innerHTML = `<i class="fa-solid fa-circle-xmark mr-2"></i><b>INCORRECT.</b> ${q.h}`;
        }
        $('quizScore').textContent = score;
        if (cur < QS.length - 1) $('nextQuestionBtn').classList.remove('hidden');
        else finish();
      }
      function finish() {
        $('quizResultScore').textContent = `${score} / ${QS.length}`;
        const msg = $('quizResultMessage');
        msg.textContent = score === QS.length ? 'Perfect mission. Every answer correct.'
          : score >= 3 ? 'Mission completed. Review the ones you missed to sharpen up.'
            : 'Mission complete. Read the explanations, then try again.';
        $('quizResult').classList.remove('hidden');
        $('restartQuizBtn').classList.remove('hidden');
        if (wrong >= 2) {
          const b = $('aiHelpButton'); b.classList.remove('hidden');
          b.className = b.className.replace('hidden ', '');
        }
        if (window.SM) window.SM.saveBest(score);
      }
      window.nextQuizQuestion = () => { if (!answered || cur >= QS.length - 1) return; cur++; paint(); };
      window.resetQuiz = () => { cur = 0; score = 0; wrong = 0; answered = false; wrongQs = []; $('quizScore').textContent = '0'; paint(); };
      window.openAIForQuizHelp = () => {
        const panel = document.getElementById('sm-aiPanel');
        if (panel) panel.classList.remove('hidden');
        const uniq = [...new Map(wrongQs.map(q => [q.q, q])).values()];
        if (!uniq.length) return;
        const html = uniq.map((q, i) => `${i + 1}. <b>${q.q}</b><br>${q.h}`).join('<br><br>');
        window.appendAIMessage(`Let's learn from those:<br><br>${html}`, 'bot', true);
        const inp = document.getElementById('sm-aiInput'); if (inp) inp.focus();
      };
      paint();
    }

    /* ---------- COMIC ---------- */
    function mountComic() {
      mountComicLegacy();
    }
  };

  /* comic + worlds run as extracted, but with ids/classes that never collide */
  function mountComicLegacy() {
    if (window.__SM_COMIC__) window.__SM_COMIC__();
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', boot);
  else boot();
})();

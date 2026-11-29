// Usage: node screenshot-matrix.js /abs/path/to/plate.html /abs/out/dir   (Playwright Chromium is pre-installed)
const { chromium } = require('playwright');
const path = process.argv[2], out = process.argv[3] || '.';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1360, height: 980 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error' || m.type()==='warning') errs.push(m.type()+' '+m.text()); });
  await p.goto('file://' + path);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: out + '/a-building.png' });
  await p.waitForTimeout(4500);
  await p.screenshot({ path: out + '/b-built.png' });
  const info = await p.evaluate(() => { const A = window.__anatomy; const r = {}; for (const [t, rpm] of [[1, 2000], [1, 3600], [1, 5000], [1, 6500], [.35, 2400], [0, 800]]) { const c = A.cycle(t, rpm, 10); r[t + '@' + rpm] = { imep: +c.imep.toFixed(2), bmep: +c.bmep.toFixed(2), T: +c.T.toFixed(1), kW: +c.kW.toFixed(1), peak: +c.peak.toFixed(1), peakAt: c.peakAt }; } r.pk = A.peakPowerRpm(1, 10); r.parts = A.parts.length; r.s90 = A.kin(90).s; return r; });
  console.log(JSON.stringify(info, null, 1));
  // pause and scrub to power stroke for FX
  await p.evaluate(() => { const A = window.__anatomy; A.S.playing = false; A.S.th = 385; });
  await p.waitForTimeout(300); await p.screenshot({ path: out + '/c-power.png' });
  await p.evaluate(() => { const A = window.__anatomy; A.S.th = 110; });
  await p.waitForTimeout(300); await p.screenshot({ path: out + '/d-intake.png' });
  await p.evaluate(() => { const A = window.__anatomy; A.S.ex = 1; });
  await p.waitForTimeout(1500); await p.screenshot({ path: out + '/e-explode.png' });
  await p.evaluate(() => { const A = window.__anatomy; A.S.ex = 0; A.S.az = -40; A.S.el = 50; A.S.xray = true; A.S.th = 620; });
  await p.waitForTimeout(1500); await p.screenshot({ path: out + '/f-orbit-xray.png' });
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  m.on('pageerror', e => errs.push('M-PAGEERR ' + e.message));
  await m.goto('file://' + path); await m.waitForTimeout(6500); await m.screenshot({ path: out + '/g-mobile.png', fullPage: true });
  const sw = await m.evaluate(() => document.documentElement.scrollWidth); console.log('mobile scrollWidth', sw);
  console.log(errs.join('\n') || 'no errors');
  await b.close();
})();

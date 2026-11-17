// Model registry: maps a lecture (or heritage) number to its lazy-loaded 3D factory.
// The 36 original lectures keep their original sets; the 1001 Inventions
// Heritage Collection lives at 101–114 and is loaded only when visited.
// v3.6: every factory is wrapped once with the research-led CAD-detail layer,
// which enriches the existing tagged parts without replacing the models.
import { enhanceModel } from './cad-detail.js';
import { enhanceRobot } from './rob-detail.js';

const SETS = {
  1: './lec-01.js',
  2: './set1.js', 3: './set1.js', 4: './set1.js', 5: './set1.js', 6: './set1.js', 7: './set1.js',
  8: './set2.js', 9: './set2.js', 10: './set2.js', 11: './set2.js', 12: './set2.js', 13: './set2.js',
  14: './set3.js', 15: './set3.js', 16: './set3.js', 17: './set3.js', 18: './set3.js', 19: './set3.js',
  20: './set4.js', 21: './set4.js', 22: './set4.js', 23: './set4.js', 24: './set4.js', 25: './set4.js',
  26: './set5.js', 27: './set5.js', 28: './set5.js', 29: './set5.js', 30: './set5.js', 31: './set5.js',
  32: './set6.js', 33: './set6.js', 34: './set6.js', 35: './set6.js', 36: './set6.js'
};

const HERITAGE_SETS = {
  101: './heritage-a.js', 102: './heritage-a.js', 103: './heritage-a.js', 104: './heritage-a.js',
  105: './heritage-b.js', 106: './heritage-b.js', 107: './heritage-b.js', 108: './heritage-b.js',
  109: './heritage-c.js', 110: './heritage-c.js', 111: './heritage-c.js', 112: './heritage-c.js',
  113: './heritage-d.js', 114: './heritage-d.js'
};

/* Collection 03 — TTC Robotics, modelled lecture by lecture (201–224).
   Built with the robotics part library; v3.8 wraps them with the
   robotics-specific detail layer (dress packs, collars, vents, stripes). */
const ROBOTICS_SETS = {
  201: './rob-a.js', 202: './rob-a.js', 203: './rob-a.js', 204: './rob-a.js',
  205: './rob-b.js', 206: './rob-b.js', 207: './rob-b.js', 208: './rob-b.js',
  209: './rob-c.js', 210: './rob-c.js', 211: './rob-c.js', 212: './rob-c.js',
  213: './rob-d.js', 214: './rob-d.js', 215: './rob-d.js', 216: './rob-d.js',
  217: './rob-e.js', 218: './rob-e.js', 219: './rob-e.js', 220: './rob-e.js',
  221: './rob-f.js', 222: './rob-f.js', 223: './rob-f.js', 224: './rob-f.js'
};

const ROBOTICS_EXPORTS = {
  './rob-a.js': 'ROB_MODELS_A',
  './rob-b.js': 'ROB_MODELS_B',
  './rob-c.js': 'ROB_MODELS_C',
  './rob-d.js': 'ROB_MODELS_D',
  './rob-e.js': 'ROB_MODELS_E',
  './rob-f.js': 'ROB_MODELS_F'
};

/* Diagnostic only: ?nocad=1 renders the original v3.5 geometry so the
   before/after evidence can be captured from the same static build. */
const CAD_DISABLED = typeof location !== 'undefined' &&
  new URLSearchParams(location.search).has('nocad');

function withCadDetail(n, fac) {
  if (CAD_DISABLED || !fac || typeof fac.build !== 'function' || fac.__cadEnhanced) return fac;
  const originalBuild = fac.build;
  fac.build = function buildWithCadDetail(api) {
    const root = originalBuild.call(this, api);
    return enhanceModel(n, root, api);
  };
  fac.__cadEnhanced = true;
  return fac;
}

function withRobDetail(n, fac) {
  if (CAD_DISABLED || !fac || typeof fac.build !== 'function' || fac.__robEnhanced) return fac;
  const originalBuild = fac.build;
  fac.build = function buildWithRobDetail(api) {
    const root = originalBuild.call(this, api);
    return enhanceRobot(n, root, api);
  };
  fac.__robEnhanced = true;
  return fac;
}

export async function getModelFactory(n) {
  const robotics = ROBOTICS_SETS[n];
  if (robotics) {
    const mod = await import(robotics);
    const table = mod[ROBOTICS_EXPORTS[robotics]] || mod.ROB_MODELS || mod.MODELS;
    return withRobDetail(n, (table && table[n]) || null);
  }
  const heritage = HERITAGE_SETS[n];
  if (heritage) {
    const mod = await import(heritage);
    return withCadDetail(n, mod.HERITAGE_MODELS[n] || null);
  }
  const file = SETS[n];
  if (!file) throw new Error('No model for lecture ' + n);
  const mod = await import(file);
  if (mod.default && n === 1) return withCadDetail(n, mod.default);
  return withCadDetail(n, mod.MODELS[n] || null);
}

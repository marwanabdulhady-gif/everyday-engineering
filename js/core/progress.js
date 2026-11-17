// Everyday Engineering — local progress (v2)
// Tiny localStorage ledger. No account, no server: the site simply remembers
// which lectures you opened, which stories you finished, and your best score.

const KEY = 'ee-progress-v2';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) || {}) : {};
  } catch (e) { return {}; }
}

function write(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* private mode */ }
  return p;
}

export function getProgress() {
  const p = read();
  return {
    last: p.last || null,
    visited: p.visited || {},
    stories: p.stories || {}
  };
}

export function markVisited(n) {
  const p = read();
  p.visited = p.visited || {};
  p.visited[n] = true;
  p.last = n;
  return write(p);
}

export function markStory(n, score, total) {
  const p = read();
  p.stories = p.stories || {};
  const prev = p.stories[n];
  p.stories[n] = {
    score,
    total,
    best: Math.max(score, prev?.best ?? 0),
    at: Date.now()
  };
  return write(p);
}

export function getStory(n) {
  return getProgress().stories[n] || null;
}

export function progressSummary(total = 36) {
  const p = getProgress();
  return {
    total,
    /* Heritage entries use ids 101+, so a 36-lecture counter must not include them. */
    visited: Object.keys(p.visited).filter((k) => p.visited[k] && Number(k) <= total).length,
    finished: Object.keys(p.stories).length,
    last: p.last
  };
}

export function resetProgress() {
  try { localStorage.removeItem(KEY); } catch (e) { /* noop */ }
}

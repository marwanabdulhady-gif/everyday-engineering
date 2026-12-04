/* The machine viewer, taken from the archive's detail page: the same lighting,
 * the same ground under the hardware, the same drag to turn it around. */
import { DetailScene, preloadModel, preloadMoonGround, preloadMarsGround } from './detail-viewer.js?v=5.6';

let scene = null;
let host = null;

function unmount() {
  if (window.WingDual) window.WingDual.detach();
  if (scene) {
    try {
      scene.dispose();
    } catch (error) {
      console.warn('Could not close the 3D view', error);
    }
    scene = null;
  }
  if (host) host.innerHTML = '';
}

/* Frame the hardware from its own size rather than a fixed camera distance.
 * The detail viewer parks the camera 6.3 units out whatever it is showing, which
 * left a wide machine like Dawn as a thin line across an empty stage. Rather
 * than guess a single number, this measures the model's box against the plane
 * the camera actually looks through: every corner is pushed back along the view
 * direction until it sits inside both the horizontal and the vertical field of
 * view, and the furthest one sets the distance. Nothing is ever cut off, and
 * every dossier ends up composed the same way. */
function fitToFrame(scene) {
  try {
    const box = scene && scene.bounds;
    const camera = scene && scene.camera;
    const controls = scene && scene.controls;
    if (!box || !camera || !controls || box.isEmpty()) return;

    const target = controls.target;
    const dir = camera.position.clone().sub(target).normalize();
    // camera basis, from the direction it looks along
    let rx = dir.z, ry = 0, rz = -dir.x;
    const rl = Math.hypot(rx, ry, rz);
    if (!(rl > 1e-6)) return;
    rx /= rl; rz /= rl;
    const ux = dir.y * rz - dir.z * ry + 0 * 0;
    const uy = dir.z * rx - dir.x * rz;
    const uz = dir.x * ry - dir.y * rx;

    const fovV = (camera.fov * Math.PI) / 180;
    const tanV = Math.tan(fovV / 2);
    const tanH = tanV * (camera.aspect || 1);

    let need = 0;
    for (let i = 0; i < 8; i += 1) {
      const cx = (i & 1 ? box.max.x : box.min.x) - target.x;
      const cy = (i & 2 ? box.max.y : box.min.y) - target.y;
      const cz = (i & 4 ? box.max.z : box.min.z) - target.z;
      const along = cx * dir.x + cy * dir.y + cz * dir.z; // toward the camera
      const across = Math.abs(cx * rx + cz * rz);
      const up = Math.abs(cx * ux + cy * uy + cz * uz);
      need = Math.max(need, along + across / tanH, along + up / tanV);
    }
    if (!(need > 0) || !isFinite(need)) return;

    const distance = Math.min(11.2, Math.max(3.6, need * 1.14));
    camera.position.copy(target).add(dir.multiplyScalar(distance));
    camera.updateProjectionMatrix();
    controls.update();
    if (controls.saveState) controls.saveState();
  } catch (error) {
    // A model without bounds is still perfectly viewable at the default framing.
  }
}

/* v6.8 · a poster, not an apology.
 * When WebGL is unavailable the stage used to say one sentence and go dark.
 * <model-viewer> answers the same problem with a poster image: a still that
 * stands in for the scene until — or instead of — the scene itself. This is
 * that idea without an image: the machine keeps its name, its world and the
 * reason the stage is empty, in the wing's own type. */
function posterCard(model, world) {
  const card = document.createElement('div');
  card.className = 'machine-poster';
  card.setAttribute('role', 'note');

  const kicker = document.createElement('p');
  kicker.className = 'machine-poster-k';
  kicker.textContent = 'NO 3D · THIS BROWSER HAS NO WEBGL';

  const name = document.createElement('p');
  name.className = 'machine-poster-name';
  const title = document.getElementById('mission-title');
  name.textContent = (title && title.textContent.trim()) || world || 'This machine';

  const note = document.createElement('p');
  note.className = 'machine-poster-note';
  note.textContent = 'The model needs WebGL, and this browser has turned it off or cannot provide it. ' +
    'The writing below, the photographs and the specifications are unaffected — this stage is the only part that has to wait for a browser that can draw it.';

  card.appendChild(kicker);
  card.appendChild(name);
  card.appendChild(note);
  return card;
}

/* v6.10 · the machine can be turned from the keyboard.
 * Dragging was the only way to orbit a model, which left the one interaction
 * on the page that a keyboard could not reach. OrbitControls has no key
 * handling, so this turns the camera around the same target by hand: the
 * offset is converted to spherical coordinates, moved, and put back. */
function orbitBy(scene, dYaw, dPitch) {
  try {
    const controls = scene && scene.controls;
    const camera = scene && scene.camera;
    if (!controls || !camera || !controls.target) return;
    const target = controls.target;
    const off = camera.position.clone().sub(target);
    const radius = off.length();
    if (!(radius > 0.001)) return;
    const theta = Math.atan2(off.x, off.z) + dYaw;
    const phi = Math.max(0.22, Math.min(Math.PI - 0.22, Math.acos(Math.max(-1, Math.min(1, off.y / radius))) + dPitch));
    camera.position.set(
      target.x + radius * Math.sin(phi) * Math.sin(theta),
      target.y + radius * Math.cos(phi),
      target.z + radius * Math.sin(phi) * Math.cos(theta)
    );
    camera.lookAt(target);
    controls.update();
    if (controls.saveState) controls.saveState();
  } catch (error) {
    /* a camera that will not move is not a broken page */
  }
}

function mount(model, world, onReady) {
  host = document.getElementById('machine-host');
  if (!host) return;
  unmount();

  const canvas = document.createElement('canvas');
  canvas.className = 'machine-canvas';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('tabindex', '0');
  canvas.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown');
  canvas.setAttribute('aria-label',
    'Interactive 3D model of the machine. Press the arrow keys to turn it, or drag it with the pointer.');
  host.appendChild(canvas);

  const zone = document.getElementById('machine-zone');

  try {
    scene = new DetailScene(canvas, model, {
      zone,
      world,
      onReady: () => {
        if (onReady) onReady();
      },
    });
    window.WingViewer.instance = scene;
    canvas.addEventListener('keydown', (ev) => {
      const step = 0.12;
      let used = true;
      if (ev.key === 'ArrowLeft') orbitBy(scene, -step, 0);
      else if (ev.key === 'ArrowRight') orbitBy(scene, step, 0);
      else if (ev.key === 'ArrowUp') orbitBy(scene, 0, -step * 0.7);
      else if (ev.key === 'ArrowDown') orbitBy(scene, 0, step * 0.7);
      else used = false;
      if (used) ev.preventDefault();
    });
    if (window.WingDual) window.WingDual.attach(scene, model);
    // The first frame is drawn inside the constructor, before this function
    // has the instance back, so the framing is applied on the next frame — and
    // again once the streamed model has replaced itself.
    requestAnimationFrame(() => fitToFrame(scene));
    setTimeout(() => fitToFrame(scene), 1400);
  } catch (error) {
    console.error('The 3D view failed to start', error);
    canvas.remove();
    host.appendChild(posterCard(model, world));
    window.WingViewer.poster = true;
    if (onReady) onReady();
  }
}

// Background warmup of terrain computations and 3D models during idle time
function warmup() {
  try {
    preloadMoonGround();
    setTimeout(() => { try { preloadMarsGround(); } catch (e) {} }, 1200);
  } catch (e) {}

  const sequence = ['lm', 'surveyor', 'viking', 'sojourner', 'mer', 'curiosity', 'perseverance', 'insight', 'phoenix', 'near', 'dawn'];
  let idx = 0;
  function next() {
    if (idx >= sequence.length) return;
    const m = sequence[idx++];
    preloadModel(m)
      .catch(() => null)
      .finally(() => {
        setTimeout(next, 600);
      });
  }
  setTimeout(next, 1800);
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    setTimeout(warmup, 500);
  } else {
    window.addEventListener('load', () => setTimeout(warmup, 500));
  }
}

window.WingViewer = { mount, unmount, preloadModel, preloadMoonGround, preloadMarsGround };
window.dispatchEvent(new Event('wing:viewer-ready'));

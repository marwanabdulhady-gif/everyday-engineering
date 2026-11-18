/* The machine viewer, taken from the archive's detail page: the same lighting,
 * the same ground under the hardware, the same drag to turn it around. */
import { DetailScene, preloadModel, preloadMoonGround, preloadMarsGround } from './detail-viewer.js?v=5.6';

let scene = null;
let host = null;

function unmount() {
  if (window.SolvixDual) window.SolvixDual.detach();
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

function mount(model, world, onReady) {
  host = document.getElementById('machine-host');
  if (!host) return;
  unmount();

  const canvas = document.createElement('canvas');
  canvas.className = 'machine-canvas';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Interactive 3D model of the machine');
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
    window.SolvixViewer.instance = scene;
    if (window.SolvixDual) window.SolvixDual.attach(scene, model);
    // The first frame is drawn inside the constructor, before this function
    // has the instance back, so the framing is applied on the next frame — and
    // again once the streamed model has replaced itself.
    requestAnimationFrame(() => fitToFrame(scene));
    setTimeout(() => fitToFrame(scene), 1400);
  } catch (error) {
    console.error('The 3D view failed to start', error);
    const note = document.createElement('p');
    note.className = 'machine-fallback';
    note.textContent = 'This browser could not open the 3D view. The pages below still work.';
    host.appendChild(note);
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

window.SolvixViewer = { mount, unmount, preloadModel, preloadMoonGround, preloadMarsGround };
window.dispatchEvent(new Event('solvix:viewer-ready'));

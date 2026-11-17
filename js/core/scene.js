// Everyday Engineering — scene harness (v2)
// Mounts one of the 36 interactive models into a DOM element, handles camera,
// lighting, resize, lazy activation, pointer-picking and the animation clock.
//
// v2 adds: view presets, a live selection outline, x-ray mode, snapshots,
// pointer events for the HUD, soft contact shadows, richer light rigs, and a
// single material-clone ledger so tint / isolate / x-ray can no longer fight
// over the same shared material instances.
import { THREE, OrbitControls, PALETTE, mat } from './toolkit.js';
import { EXPLOSIONS } from '../data/explosions.js';

const LIGHTS = {
  studio: [
    { type: 'hemi', sky: 0xffffff, ground: 0xcfd6c8, intensity: 1.0 },
    { type: 'dir', color: 0xfff4e2, intensity: 1.55, pos: [7, 12, 8], shadow: true, size: 26 },
    { type: 'dir', color: 0xcfe0ff, intensity: 0.62, pos: [-8, 6, -7] },
    { type: 'dir', color: 0xffe9c9, intensity: 0.32, pos: [-3, 4, -11] },
    { type: 'amb', color: 0xffffff, intensity: 0.2 }
  ],
  dusk: [
    { type: 'hemi', sky: 0xf3d7b5, ground: 0x64686a, intensity: 0.68 },
    { type: 'dir', color: 0xffc08a, intensity: 1.55, pos: [10, 7, 9], shadow: true, size: 30 },
    { type: 'dir', color: 0x7c9cc7, intensity: 0.72, pos: [-9, 8, -8] },
    { type: 'dir', color: 0xffd3a0, intensity: 0.3, pos: [-2, 3, -10] },
    { type: 'amb', color: 0xffffff, intensity: 0.28 }
  ],
  blue: [
    { type: 'hemi', sky: 0xdff0ff, ground: 0xd9d6c3, intensity: 1.1 },
    { type: 'dir', color: 0xffffff, intensity: 1.4, pos: [8, 13, 10], shadow: true, size: 26 },
    { type: 'dir', color: 0x9dc6e0, intensity: 0.72, pos: [-10, 7, -6] },
    { type: 'dir', color: 0xd6ecff, intensity: 0.28, pos: [-2, 5, -10] },
    { type: 'amb', color: 0xffffff, intensity: 0.2 }
  ],
  night: [
    { type: 'hemi', sky: 0x8fa9c4, ground: 0x2c332e, intensity: 0.48 },
    { type: 'dir', color: 0xbcd2ee, intensity: 0.9, pos: [-6, 12, 7], shadow: true, size: 30 },
    { type: 'dir', color: 0x8fb0e0, intensity: 0.35, pos: [4, 5, -10] },
    { type: 'amb', color: 0xffffff, intensity: 0.26 },
    { type: 'point', color: 0xffcf9a, intensity: 22, pos: [0, 3, 0], dist: 16 }
  ],
  /* v3.1 · museum rig reviewed against the Behance C4D prop renders and the
     Google Arts & Culture 3D object viewer: one warm key, a cool rim, a low
     amber fill from below and a tight spotlight for polished brass. */
  gallery: [
    { type: 'hemi', sky: 0xf4e4c8, ground: 0x2a2622, intensity: 0.62 },
    { type: 'dir', color: 0xffd7a0, intensity: 2.05, pos: [7, 11, 8], shadow: true, size: 28 },
    { type: 'dir', color: 0x9dc4e8, intensity: 0.95, pos: [-9, 7, -7] },
    { type: 'dir', color: 0xffb974, intensity: 0.42, pos: [2, 3, -10] },
    { type: 'point', color: 0xffc98a, intensity: 20, pos: [0, 4.2, 2.4], dist: 18 },
    { type: 'amb', color: 0xffffff, intensity: 0.18 }
  ]
};

const EXPOSURE = { studio: 1.06, dusk: 1.0, blue: 1.05, night: 0.98, gallery: 1.02 };

/* ---------------------------------------------------------------------------
   v3.1 · Procedural studio environment.
   Metals with metalness > 0.6 look flat and almost black without something to
   reflect. We paint a tiny equirectangular light probe (cool sky, warm horizon,
   dark floor, three soft boxes) on a canvas and hand it to scene.environment;
   three.js prefilters it to PMREM per renderer, so brass, copper, gold and
   glass finally pick up believable highlights. No files, no network, no HDRIs.
   --------------------------------------------------------------------------- */
let ENV_TEXTURE = null;
function studioEnvironment() {
  if (ENV_TEXTURE) return ENV_TEXTURE;
  const c = document.createElement('canvas');
  /* v4.3: probe doubled to 1024×512 and given five softboxes (sun through
     haze, cool counter-window, overhead strip, warm bounce) so metals and
     glass pick up crisper, more varied highlights. */
  c.width = 1024; c.height = 512;
  const x = c.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0.00, '#dbe6ee');
  sky.addColorStop(0.32, '#b9c8ce');
  sky.addColorStop(0.49, '#f2d7ad');
  sky.addColorStop(0.53, '#a98863');
  sky.addColorStop(0.74, '#4a4038');
  sky.addColorStop(1.00, '#201d1a');
  x.fillStyle = sky; x.fillRect(0, 0, 1024, 512);
  const softbox = (cx, cy, rx, ry, color, alpha) => {
    x.save();
    x.translate(cx, cy);
    x.scale(rx, ry);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(0.45, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalAlpha = alpha;
    x.fillStyle = g;
    x.beginPath(); x.arc(0, 0, 1, 0, Math.PI * 2); x.fill();
    x.restore();
  };
  softbox(240, 124, 156, 96, '#fffaf0', 0.98);
  softbox(744, 148, 108, 72, '#e8f2ff', 0.82);
  softbox(536, 80, 192, 40, '#fff2dc', 0.7);
  softbox(940, 256, 60, 112, '#ffd9a8', 0.45);
  softbox(180, 236, 88, 30, '#ffdf9e', 0.9);
  softbox(880, 120, 46, 88, '#cfe4ff', 0.75);
  softbox(512, 28, 320, 22, '#ffffff', 0.85);
  softbox(820, 300, 90, 40, '#e8c896', 0.35);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  ENV_TEXTURE = tex;
  return tex;
}

const VIEWS = {
  iso:   [0.62, 0.40, 0.90],
  front: [0.00, 0.18, 1.00],
  side:  [1.00, 0.18, 0.00],
  top:   [0.08, 1.00, 0.18],
  back:  [0.00, 0.20, -1.00],
  left:  [-0.97, 0.30, -0.18],
  right: [0.97, 0.30, -0.18]
};

let activeScenes = [];

export class SceneMount {
  constructor({ container, build, zoom = 1, palette = 'studio', ground = true, autoRotate = false,
                name = '', hotspots = true, onReady }) {
    this.container = container;
    this.name = name;
    this.zoom = zoom;
    this.paletteName = palette;
    this.ground = ground;
    this.autoRotate = autoRotate;
    this.hotspots = hotspots !== false;
    this.onReady = onReady;
    this.clock = new THREE.Clock();
    this.visible = true;
    this.paused = false;
    this.ready = false;
    this.disposed = false;
    this.lastDownAt = 0;
    this.selectStrength = 0.16;
    this.fadeMode = 'none';

    const scene = new THREE.Scene();
    this.scene = scene;
    /* v3.1: give every PBR surface something to reflect (brass, copper, gold). */
    try { scene.environment = studioEnvironment(); } catch (e) { /* optional enhancement */ }
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 420;
    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 800);
    this.renderer = new THREE.WebGLRenderer({
      antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true
    });
    /* v3.5 · a conservative quality tier: small viewports get a lower pixel
       ratio and no real-time shadow pass. Desktop keeps the full treatment. */
    this.quality = this.qualityFor(w, h);
    this.applyQuality();
    this.renderer.setSize(w, h, false);
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = EXPOSURE.studio;
    if ('outputColorSpace' in this.renderer) this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.canvas = this.renderer.domElement;

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.minDistance = 1.2;
    this.controls.maxDistance = 90;
    this.controls.maxPolarAngle = Math.PI * 0.52;
    this.controls.autoRotate = autoRotate;
    this.controls.autoRotateSpeed = 0.55;

    this.applyLights(palette);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pickables = [];
    this.hovered = null;
    this.selected = null;
    this.partsList = [];
    this._matState = new Map();

    /* a technical-looking bounding-box outline that follows the selected part */
    this.outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
      new THREE.LineBasicMaterial({ color: 0xe96b42, transparent: true, opacity: 0.62, depthTest: false })
    );
    this.outline.renderOrder = 30;
    this.outline.visible = false;
    this.outline.frustumCulled = false;
    scene.add(this.outline);

    /* v3.2: a second, cooler outline that tracks the hovered part. Selection
       and hover now read as two different states instead of one tint. */
    this.hoverOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
      new THREE.LineBasicMaterial({ color: 0x2f8f7a, transparent: true, opacity: 0.48, depthTest: false })
    );
    this.hoverOutline.renderOrder = 29;
    this.hoverOutline.visible = false;
    this.hoverOutline.frustumCulled = false;
    scene.add(this.hoverOutline);

    /* v3.2: universal exploded view + label visibility, available to every
       one of the 50 models without editing a single model file.
       v3.3: the exploded view is now a technical drawing — proportional
       separation, a staggered opening, dashed leaders back to each part's
       original position, anchor dots, part badges and a fitted camera. */
    this.explode = 0;
    this.explodeScale = 1;
    this.explodeItems = [];
    this.explodeFit = 1;
    this.explodeCentre = null;
    this.explodeGuides = null;
    this.explodeAnchors = null;
    this.explodeAnchorTex = null;
    this.explodeGhosts = null;
    this.explodeTargetGhosts = null;
    this.explodeAxisLine = null;
    this.explodeGhostOpacity = 0.2;
    this.explodeSpec = null;
    this.explodeSteps = [];
    this.explodeStepCount = 0;
    this.explodeStep = 0;
    this.explodeAxis = null;
    this.explodeMicro = [];
    this.explodeBaseDist = null;
    this.explodePrevWant = undefined;
    this.explodePrevTarget = null;
    this.explodeTarget = null;
    this.explodeCamActive = false;
    this.explodeTargetGhosts = null;
    this.explodeTargetGhostOpacity = 0.18;
    this.explodeHomeRegistry = [];
    this.explodeCollisionInfo = { pairsBefore: 0, remaining: 0, adjusted: 0, passes: 0 };
    this.explodeStageProgress = [];
    this.labelsOn = true;

    this.api = {
      THREE,
      scene,
      mount: this,
      add: (o) => { scene.add(o); return o; },
      pick: (object, data = {}) => {
        object.userData.pick = { ...data };
        this.pickables.push(object);
        return object;
      },
      clearPick: () => this.pickables.splice(0, this.pickables.length),
      onSelect: null,
      onHover: null,
      /** pointer coords (canvas-local) + the part under the cursor, every move */
      onPointer: null,
      /** Every tagged part in build order, deduped by id. */
      parts: () => this.partsList.slice(),
      /** Programmatic selection, e.g. from a chip in the page. */
      select: (id) => this.selectById(id),
      clearSelection: () => this.select(null),
      spin: (on) => { this.controls.autoRotate = !!on; this.spinning = !!on; },
      /** Story mode prefers the caption over the model's own pinned labels. */
      labels: (on) => this.setLabelsVisible(on),
      /** Dim everything except the selected part. */
      isolate: (on) => this.setIsolate(on),
      /** Make the whole assembly translucent so internal parts are legible. */
      xray: (on) => this.setXray(on),
      /** Named camera presets: iso, front, side, top, back. */
      setView: (name) => this.setView(name),
      /** PNG data URL of the current frame. */
      snapshot: () => this.snapshot(),
      /** World-space point at the centre of a part, for DOM callouts. */
      centre: (o) => this.partCentre(o),
      reset: () => this.resetView(),
      palette: (p) => this.applyLights(p),
      setPaused: (p) => { this.paused = p; },
      /** Models register a handler for each slider declared in the lecture data. */
      param: (id, fn) => { this.handlers[id] = fn; },
      setParam: (id, value) => {
        if (typeof this.handlers[id] === 'function') this.handlers[id](Number(value));
      },
      params: (obj) => {
        Object.entries(obj).forEach(([k, v]) => { if (typeof this.handlers[k] === 'function') this.handlers[k](Number(v)); });
      },
      /** v3.2 audit hook: which sliders actually have a live handler. */
      paramIds: () => Object.keys(this.handlers),
      /** v3.2 universal exploded view: separate every pickable part radially. */
      explode: (v) => this.setExplode(v),
      explodeValue: () => this.explode,
      /** v3.3: read-only geometry summary for the HUD and EE_AUDIT(). */
      explodeInfo: () => ({
        count: this.explodeItems.length,
        scale: Number(this.explodeScale.toFixed(3)),
        fit: Number((this.explodeFit || 1).toFixed(3)),
        guides: !!this.explodeGuides,
        lines: this.explodeGuides ? this.explodeGuides.geometry.drawRange.count : 0,
        anchors: this.explodeAnchors ? this.explodeAnchors.geometry.drawRange.count : 0,
        guideOpacity: this.explodeGuides ? Number(this.explodeGuides.material.opacity.toFixed(2)) : 0,
        camDist: Number(this.camera.position.distanceTo(this.controls.target).toFixed(2)),
        spec: this.explodeSpec ? this.explodeSpec.title : null,
        steps: this.explodeStepCount,
        step: this.explodeStep,
        ghosts: !!this.explodeGhosts,
        targetGhosts: !!this.explodeTargetGhosts,
        micro: this.explodeMicro.length,
        axis: this.explodeAxis ? this.explodeAxis.toArray().map((n) => Number(n.toFixed(2))) : [0, 1, 0],
        provisional: !!(this.explodeSpec && this.explodeSpec.provisional),
        basis: this.explodeSpec ? this.explodeSpec.basis : null,
        homeRegistry: this.explodeHomeRegistry.length,
        appliedResidual: this.explodeAppliedResidual(),
        collisions: { ...this.explodeCollisionInfo },
        quality: this.quality
      }),
      /** v3.4: the ordered per-model disassembly plan for the HUD. */
      explodePlan: () => this.explodeSteps.map((s) => ({
        label: s.label, partIds: s.partIds.slice(), leafCount: s.leafCount
      })),
      /** v3.5: per-stage local progress, for the stage track and audit. */
      stageProgress: () => this.explodeStageProgress.slice(),
      homeResidual: () => this.explodeAppliedResidual(),
      labelsValue: () => this.labelsOn
    };
    this.handlers = {};

    try {
      this.root = build(this.api) || new THREE.Group();
      scene.add(this.root);
      /* v3.1: tame the probe so reflections enrich rather than wash out colour.
         This walks shared cached materials too, so it applies to all models. */
      this.root.traverse((o) => {
        if (!o.isMesh || !o.material || Array.isArray(o.material)) return;
        if ('envMapIntensity' in o.material && o.material.isMeshStandardMaterial) {
          o.material.envMapIntensity = 0.72;
          o.material.needsUpdate = true;
        }
      });
      this.collectPickables();
      this.buildHotspots();
      const bbox = new THREE.Box3();
      /* v3.1: hidden assemblies (the Then → Now echo, cutaway-only interiors)
         must not inflate the framing box. Otherwise every model is pushed back
         to make room for geometry the visitor cannot see. */
      const isShown = (o) => {
        let c = o;
        while (c && c !== this.scene) { if (!c.visible) return false; c = c.parent; }
        return true;
      };
      this.root.traverse((o) => {
        if (o.isMesh && !o.isSprite && o.geometry && isShown(o)) {
          o.updateWorldMatrix(true, false);
          const g = o.geometry;
          if (!g.boundingBox) g.computeBoundingBox();
          if (!g.boundingBox) return;
          const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
          if (isFinite(bb.min.x) && isFinite(bb.max.x)) bbox.union(bb);
        }
      });
      if (bbox.isEmpty()) bbox.set(new THREE.Vector3(-2, 0, -2), new THREE.Vector3(2, 2, 2));
      this.home = this.computeHome(bbox);
      this.buildExplode(bbox);
      if (this.ground) this.addGround(Math.max(bbox.getSize(new THREE.Vector3()).length(), 3), bbox.min.y - 0.012);
      this.camera.position.copy(this.home.pos);
      this.controls.target.copy(this.home.target);
      this.controls.minDistance = this.home.dist * 0.28;
      this.controls.maxDistance = this.home.dist * 3.2;
      this.controls.update();
    } catch (err) {
      console.error('[scene ' + name + ']', err);
    }

    this.bindEvents();
    this.ready = true;
    onReady && onReady(this);
    activeScenes.push(this);
    if (activeScenes.length === 1) startLoop();
    this.loopUnsub = null;
    this.renderOnce();
  }

  computeHome(bbox) {
    const center = bbox.getCenter(new THREE.Vector3());
    const size = bbox.getSize(new THREE.Vector3());
    const tanV = Math.tan((this.camera.fov * Math.PI) / 180 / 2);
    const tanH = tanV * Math.max(0.8, this.camera.aspect || 1.5);
    // The camera looks down at ~30 degrees, so the ground plan projects wide.
    const plan = Math.hypot(size.x, size.z);
    const projectedW = Math.max(size.x * 1.06, plan * 0.94);
    const projectedH = size.y * 0.9 + plan * 0.2;
    const distH = (projectedW * 0.5) / tanH;
    const distV = (projectedH * 0.5) / tanV;
    const dist = Math.max(distH, distV) * 1.3 * this.zoom;
    const dir = new THREE.Vector3(0.62, 0.40, 0.90).normalize();
    const pos = center.clone().add(dir.multiplyScalar(dist));
    return { pos, target: center, dist };
  }

  qualityFor(w, h) {
    /* Tier by the *device viewport*, not the panel's CSS height: a short
       desktop sidebar should keep full shadows, while a phone does not. */
    const vw = window.innerWidth || w;
    const vh = window.innerHeight || h;
    const compact = Math.min(vw, vh) < 480 ||
      (window.matchMedia && window.matchMedia('(max-width: 640px)').matches);
    return compact ? 'optimized' : (window.devicePixelRatio > 1.5 ? 'high' : 'balanced');
  }

  applyQuality() {
    const cap = this.quality === 'optimized' ? 1.25 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    this.renderer.shadowMap.enabled = this.quality !== 'optimized';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  applyLights(name) {
    this.paletteName = name;
    const conf = LIGHTS[name] || LIGHTS.studio;
    if (this.lightGroup) {
      this.lightGroup.traverse((o) => { if (o.isLight) o.dispose?.(); });
      this.scene.remove(this.lightGroup);
    }
    const g = new THREE.Group();
    conf.forEach((L) => {
      let l;
      if (L.type === 'hemi') l = new THREE.HemisphereLight(L.sky, L.ground, L.intensity);
      else if (L.type === 'dir') {
        l = new THREE.DirectionalLight(L.color, L.intensity);
        l.position.set(...L.pos);
        if (L.shadow) {
          l.castShadow = true;
          const s = L.size || 24;
          l.shadow.camera.left = -s; l.shadow.camera.right = s;
          l.shadow.camera.top = s; l.shadow.camera.bottom = -s;
          l.shadow.camera.near = 0.5; l.shadow.camera.far = 90;
          l.shadow.mapSize.set(2048, 2048);
          l.shadow.bias = -0.0009;
          l.shadow.normalBias = 0.02;
          l.shadow.radius = 4;
        }
      } else if (L.type === 'amb') l = new THREE.AmbientLight(L.color, L.intensity);
      else if (L.type === 'point') { l = new THREE.PointLight(L.color, L.intensity, L.dist, 2); l.position.set(...L.pos); }
      if (l) g.add(l);
    });
    this.lightGroup = g;
    this.scene.add(g);
    this.renderer.toneMappingExposure = EXPOSURE[name] || EXPOSURE.studio;
  }

  addGround(span, y = 0) {
    const size = Math.min(120, Math.max(16, span * 3.2));
    const div = Math.round(size / Math.max(0.5, span / 8));
    const grid = new THREE.GridHelper(size, div, 0xa9b8a6, 0xbfccbb);
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    grid.material.depthWrite = false;
    grid.position.y = y;
    this.grid = grid;
    this.scene.add(grid);

    /* soft contact shadow: a radial gradient that reads as ambient occlusion
       even when the real shadow map is too soft to describe the footprint */
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    const grd = x.createRadialGradient(128, 128, 8, 128, 128, 126);
    grd.addColorStop(0, 'rgba(37,50,43,0.36)');
    grd.addColorStop(0.45, 'rgba(37,50,43,0.13)');
    grd.addColorStop(1, 'rgba(37,50,43,0)');
    x.fillStyle = grd;
    x.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    const contact = new THREE.Mesh(
      new THREE.PlaneGeometry(size * 1.05, size * 1.05),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.85 })
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = y + 0.004;
    contact.renderOrder = 1;
    this.scene.add(contact);
    this.contactMesh = contact;
    this.contactTexture = tex;

    const shadowCatcher = new THREE.Mesh(
      new THREE.PlaneGeometry(size * 2.4, size * 2.4),
      new THREE.ShadowMaterial({ opacity: 0.13 })
    );
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.position.y = y;
    shadowCatcher.receiveShadow = true;
    this.scene.add(shadowCatcher);
    this.groundMesh = shadowCatcher;
  }

  bindEvents() {
    this.onResize = () => this.resize();
    window.addEventListener('resize', this.onResize);
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.container);
    }
    this.canvas.addEventListener('pointermove', (e) => this.handleMove(e));
    this.canvas.addEventListener('pointerdown', (e) => {
      this.downAt = { x: e.clientX, y: e.clientY };
      this.hotspotsHidden = true;
      this.lastDownAt = performance.now();
    });
    this.canvas.addEventListener('pointerup', (e) => {
      const d = this.downAt ? Math.hypot(e.clientX - this.downAt.x, e.clientY - this.downAt.y) : 0;
      if (d < 6) this.handleClick(e);
    });
    this.canvas.addEventListener('dblclick', (e) => {
      const h = this.hit(e);
      if (h) { this.select(h.object, h.data); this.focusOn(h.object); }
    });
    this.canvas.addEventListener('pointerleave', () => {
      this.hovered = null;
      this.canvas.style.cursor = 'grab';
      this.api.onHover && this.api.onHover(null);
      this.api.onPointer && this.api.onPointer(null);
    });
    if (window.IntersectionObserver) {
      this.io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { this.visible = en.isIntersecting; });
      }, { rootMargin: '120px' });
      this.io.observe(this.container);
    }
  }

  hit(e) {
    const r = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    if (!this.pickables.length) return null;
    const hits = this.raycaster.intersectObjects(this.pickables, true);
    for (const h of hits) {
      let o = h.object;
      while (o && !o.userData.pick) o = o.parent;
      if (o) return { object: o, data: o.userData.pick, point: h.point };
    }
    return null;
  }

  handleMove(e) {
    this.canvas.style.cursor = this.pickables.length ? 'default' : 'grab';
    const h = this.hit(e);
    if (h) {
      this.canvas.style.cursor = 'pointer';
      if (this.hovered !== h.object) {
        if (this.hovered && this.hovered !== this.selected) this.setTint(this.hovered, 0);
        this.hovered = h.object;
        if (this.hovered !== this.selected) this.setTint(this.hovered, 0.35, 0x2f6f5a);
        this.api.onHover && this.api.onHover(h.data, h.object);
      }
    } else if (this.hovered) {
      if (this.hovered !== this.selected) this.setTint(this.hovered, 0);
      this.hovered = null;
      this.canvas.style.cursor = 'grab';
      this.api.onHover && this.api.onHover(this.selected ? this.selected.userData.pick : null, this.selected);
    }
    if (this.api.onPointer) {
      const r = this.canvas.getBoundingClientRect();
      this.api.onPointer(h ? {
        x: e.clientX - r.left, y: e.clientY - r.top,
        data: h.data, object: h.object, point: h.point
      } : {
        x: e.clientX - r.left, y: e.clientY - r.top, data: null, object: null
      });
    }
  }

  /** Animate the camera to an arbitrary position / target. */
  flyTo(pos, target, duration = 0.82) {
    this.fly = {
      t: 0, dur: duration,
      fromPos: this.camera.position.clone(), toPos: pos.clone(),
      fromTarget: this.controls.target.clone(), toTarget: target.clone()
    };
  }

  /** Named orthographic-feeling presets, still freely orbitable afterwards. */
  setView(name) {
    if (!this.home) return;
    const d = VIEWS[name] || VIEWS.iso;
    const dir = new THREE.Vector3(...d).normalize();
    const dist = this.home.dist * (name === 'top' ? 1.08 : 1);
    this.flyTo(this.home.target.clone().add(dir.multiplyScalar(dist)), this.home.target.clone(), 0.9);
  }

  /** Fly the camera to a part; used by double-click, chips and story beats. */
  focusOn(object, scale = 1, opts = {}) {
    if (!object) return;
    const box = this.objectBox(object);
    if (!box) return;
    const centre = box.getCenter(new THREE.Vector3());
    const radius = Math.max(0.35, box.getSize(new THREE.Vector3()).length() * 0.5);
    let dir = this.camera.position.clone().sub(this.controls.target).normalize();
    if (opts.dir) {
      dir.lerp(new THREE.Vector3(...opts.dir).normalize(), opts.mix ?? 1).normalize();
    }
    const wanted = Math.min(this.home ? this.home.dist * 1.05 : radius * 4.4,
                            Math.max(radius * 3.6, radius * 2.2 + 1.9) * scale);
    this.flyTo(centre.clone().add(dir.multiplyScalar(wanted)), centre, opts.duration ?? 0.9);
  }

  /** Back to the framing the model was designed for. */
  resetView(animated = true) {
    if (!this.home) return;
    if (!animated) {
      this.camera.position.copy(this.home.pos);
      this.controls.target.copy(this.home.target);
      this.controls.update();
      this.fly = null;
      return;
    }
    this.flyTo(this.home.pos, this.home.target, 0.85);
  }

  handleClick(e) {
    const h = this.hit(e);
    if (h) {
      this.select(h.object, h.data);
      if (window.EE_BUS) window.EE_BUS.emit('model:select', { scene: this.name, data: h.data });
    } else {
      this.select(null);
    }
  }

  resize() {
    if (this.disposed) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    const nextQuality = this.qualityFor(w, h);
    if (nextQuality !== this.quality) { this.quality = nextQuality; this.applyQuality(); }
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  /* ---------------------------------------------------------------- picking */
  /* Models tag parts with `object.userData.pick = {id,title,text}`. Every
     tagged object is pickable — including a tray that also contains five
     separately tagged instruments. The ray resolves to the *nearest tagged
     ancestor* of the mesh it hit, so a click on the tray slab selects the tray
     while a click on a scalpel selects the scalpel. Duplicate ids (a truss
     with sixteen posts) are all pickable and all disassemble. */
  collectPickables() {
    const tagged = [];
    this.root.traverse((o) => { if (o.userData && o.userData.pick && o.isObject3D) tagged.push(o); });
    this.pickables = tagged.slice();
    this.registerHomeTransforms();
    const seen = new Set();
    this.partsList = [];
    tagged.forEach((o) => {
      const id = o.userData.pick.id || o.name || ('part-' + this.partsList.length);
      if (seen.has(id)) return;
      seen.add(id);
      this.partsList.push({ id, title: o.userData.pick.title || 'Part', text: o.userData.pick.text || '', object: o });
    });
  }

  /* Small pulsing dots over each part, so a visitor can see what is clickable.
     Only for models with a handful of parts; a 76-member truss needs no dots. */
  buildHotspots() {
    const n = this.partsList.length;
    if (!this.hotspots || n < 2 || n > 14) return;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    x.beginPath(); x.arc(32, 32, 15, 0, Math.PI * 2);
    x.fillStyle = 'rgba(233,107,66,0.95)'; x.fill();
    x.beginPath(); x.arc(32, 32, 25, 0, Math.PI * 2);
    x.strokeStyle = 'rgba(233,107,66,0.55)'; x.lineWidth = 4; x.stroke();
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    this.hotspotTexture = tex;
    this.hotspotsList = this.partsList.map((p, i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
      sp.scale.setScalar(0.16);
      sp.renderOrder = 20;
      sp.userData.phase = i * 0.7;
      this.scene.add(sp);
      return { sprite: sp, object: p.object, offset: this.localCentre(p.object) };
    });
    /* drop dots that would sit on top of each other: nested or coincident parts
       (a wall assembly's layers, say) have no distinct place to point at */
    const centres = this.hotspotsList.map((h) => ({ h, p: h.object.localToWorld(h.offset.clone()) }));
    const size = new THREE.Box3().setFromPoints(centres.map((c) => c.p)).getSize(new THREE.Vector3()).length() || 1;
    const minGap = Math.max(0.3, size * 0.13);
    const kept = [];
    centres.forEach(({ h, p }) => {
      if (kept.some((k) => k.distanceTo(p) < minGap)) return;
      kept.push(p); h.keep = true;
    });
    this.hotspotsList.forEach((h) => { if (!h.keep) { h.sprite.visible = false; h.dead = true; } });
    this.hotspotsList = this.hotspotsList.filter((h) => h.keep);
    if (this.hotspotsList.length < 2) {
      this.hotspotsList.forEach(({ sprite }) => this.scene.remove(sprite));
      this.hotspotsList = null;
    }
  }

  /** World-space bounding box of an object's meshes. Cached for one frame:
      the HUD's leader line and the selection outline both ask for it. */
  objectBox(object) {
    if (this._boxCache && this._boxCache.has(object)) return this._boxCache.get(object);
    const box = new THREE.Box3();
    let any = false;
    object.updateWorldMatrix(true, true);
    object.traverse((o) => {
      if (!o.isMesh || o.isSprite || !o.geometry) return;
      const g = o.geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      if (!g.boundingBox) return;
      const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
      if (isFinite(bb.min.x)) { box.union(bb); any = true; }
    });
    const result = any ? box : null;
    if (this._boxCache) this._boxCache.set(object, result);
    return result;
  }

  /** Centre of an object's meshes, expressed in that object's own space, so it
      tracks the part when a slider moves it. */
  localCentre(object) {
    const box = new THREE.Box3();
    object.updateWorldMatrix(true, true);
    object.traverse((o) => {
      if (!o.isMesh || o.isSprite || !o.geometry) return;
      const g = o.geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      if (!g.boundingBox) return;
      const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
      if (isFinite(bb.min.x)) box.union(bb);
    });
    if (box.isEmpty()) return new THREE.Vector3();
    const world = box.getCenter(new THREE.Vector3());
    return object.worldToLocal(world);
  }

  /** World-space centre of a part, for callout lines in the page. */
  partCentre(object) {
    if (!object) return null;
    const box = this.objectBox(object);
    if (box) return box.getCenter(new THREE.Vector3());
    const v = new THREE.Vector3();
    object.getWorldPosition(v);
    return v;
  }

  updateHotspots(t) {
    if (!this.hotspotsList) return;
    const show = !this.selected && !this.hovered && !this.hotspotsHidden;
    const v = new THREE.Vector3();
    this.hotspotsList.forEach(({ sprite, object, offset }) => {
      if (!show || !object.visible) { sprite.visible = false; return; }
      v.copy(offset || new THREE.Vector3());
      object.localToWorld(v);
      sprite.visible = true;
      sprite.position.copy(v);
      const k = 0.13 + Math.sin(t * 2.4 + sprite.userData.phase) * 0.022;
      sprite.scale.setScalar(k);
    });
  }

  /* ---------------------------------------------------- material ledger */
  /* mat() hands out shared instances. One clone per mesh, one record of its
     original values — tint, isolate and x-ray all read and write that record,
     so toggling one can no longer silently undo another. */
  ensureClone(o) {
    if (!o.isMesh || o.isSprite || !o.material || Array.isArray(o.material)) return null;
    if (!this._matState.has(o)) {
      const clone = o.material.clone();
      o.material = clone;
      this._matState.set(o, {
        opacity: clone.opacity,
        transparent: clone.transparent,
        depthWrite: clone.depthWrite,
        side: clone.side,
        color: clone.color ? clone.color.clone() : null,
        emissive: clone.emissive ? clone.emissive.clone() : null
      });
    }
    return this._matState.get(o);
  }

  restoreMaterial(o) {
    const base = this._matState.get(o);
    if (!base || !o.material) return;
    o.material.opacity = base.opacity;
    o.material.transparent = base.transparent;
    o.material.depthWrite = base.depthWrite;
    o.material.side = base.side;
    o.material.needsUpdate = true;
  }

  setIsolate(on) {
    this.fadeMode = on ? 'isolate' : (this.fadeMode === 'isolate' ? 'none' : this.fadeMode);
    this.applyFade();
  }

  setXray(on) {
    this.fadeMode = on ? 'xray' : (this.fadeMode === 'xray' ? 'none' : this.fadeMode);
    this.applyFade();
  }

  applyFade() {
    const selectedMeshes = new Set();
    if (this.selected) this.selected.traverse((o) => { if (o.isMesh && !o.isSprite) selectedMeshes.add(o); });
    this.root.traverse((o) => {
      if (!o.isMesh || o.isSprite || !o.material || Array.isArray(o.material)) return;
      if (o.userData && o.userData.isLabel) return;
      const base = this.ensureClone(o);
      if (!base) return;
      if (this.fadeMode === 'none') { this.restoreMaterial(o); return; }
      const isSel = selectedMeshes.has(o);
      o.material.transparent = true;
      o.material.depthWrite = false;
      if (this.fadeMode === 'isolate') {
        o.material.opacity = isSel ? base.opacity : 0.1;
        o.material.side = base.side;
      } else {
        o.material.opacity = isSel ? Math.max(base.opacity, 0.82) : 0.28;
        o.material.side = THREE.DoubleSide;
      }
      o.material.needsUpdate = true;
    });
  }

  setLabelsVisible(on) {
    this.labelsOn = !!on;
    this.root.traverse((o) => { if (o.userData && o.userData.isLabel) o.visible = this.labelsOn; });
  }

  /* ------------------------------------------------------- exploded view */
  /* v3.5 · assembly-fidelity pass. EXPLOSIONS (data/explosions.js) gives each
     of the 50 machines its own ordered removal sequence. The plans are flagged
     provisional: directions come from part vocabulary and world centres, not
     from measured service drawings. SceneMount adds the engineering safeguards
     the brief asks for — an immutable assembled-transform registry, two-phase
     extraction paths, deterministic collision clearance, destination ghosts,
     per-stage progress and exact, drift-free reassembly.

     All offsets remain *deltas* applied after each model's own animation. A
     piston that rewrites its position every tick still explodes, and returning
     to 0 removes exactly the delta that was added rather than resetting the
     model's own animation to a stale snapshot. */

  /** Immutable assembled-transform registry, captured once after build. */
  registerHomeTransforms() {
    this.root.updateWorldMatrix(true, true);
    this.explodeHomeRegistry = this.pickables.map((o, idx) => ({
      id: (o.userData && o.userData.pick && o.userData.pick.id) || o.name || ('part-' + idx),
      object: o,
      position: o.position.clone(),
      quaternion: o.quaternion.clone(),
      scale: o.scale.clone(),
      matrixWorld: o.matrixWorld.clone()
    }));
  }

  /** Every tagged object -> the semantic part id it belongs to. */
  explodePartsById() {
    const byId = new Map();
    this.pickables.forEach((o, idx) => {
      const id = (o.userData && o.userData.pick && o.userData.pick.id) || o.name || ('part-' + idx);
      if (!byId.has(id)) byId.set(id, []);
      byId.get(id).push(o);
    });
    return byId;
  }

  /** Tagged objects with no tagged descendants: the innermost components,
      used for second-level micro-detail so a child mesh is never fanned twice. */
  explodeTaggedLeaves() {
    const tagged = new Set(this.pickables);
    return this.pickables.filter((o) => {
      let nested = false;
      o.traverse((c) => { if (c !== o && tagged.has(c)) nested = true; });
      return !nested;
    });
  }

  buildExplode(bbox) {
    const centre = bbox.getCenter(new THREE.Vector3());
    const span = bbox.getSize(new THREE.Vector3()).length();
    const q = new THREE.Quaternion();
    const byId = this.explodePartsById();
    const m = /(\d+)/.exec(this.name || '');
    const num = m ? Number(m[1]) : null;
    const spec = (num && EXPLOSIONS[num]) ? EXPLOSIONS[num] : null;

    this.explodeSpec = spec;
    this.explodeCentre = centre.clone();
    this.explodeScale = Math.min(2.6, Math.max(0.75, span * 0.22));
    this.explodeAxis = new THREE.Vector3(...(spec ? spec.axis : [0, 1, 0])).normalize();

    /* Resolve the spec's ordered steps into leaf groups. Anything the plan
       does not name goes into a catch-all step so no piece stays behind. */
    const claimed = new Set();
    const claimedIds = new Set();
    let plan = [];
    if (spec) {
      plan = spec.steps.map((s) => {
        const leaves = [];
        s.parts.forEach((id) => {
          claimedIds.add(id);
          (byId.get(id) || []).forEach((o) => {
            if (!claimed.has(o)) { claimed.add(o); leaves.push(o); }
          });
        });
        return {
          label: s.label,
          dir: new THREE.Vector3(...s.dir).normalize(),
          travel: s.travel, fan: !!s.fan,
          leaves, ids: s.parts.slice()
        };
      });
    }
    const rest = this.pickables.filter((o) => !claimed.has(o));
    if (rest.length) {
      plan.push({
        label: 'Expose the remaining parts',
        dir: new THREE.Vector3(0, 1, 0), travel: 0.72, fan: true,
        leaves: rest, ids: [...byId.keys()].filter((id) => !claimedIds.has(id))
      });
    }
    if (!plan.length) {
      plan.push({
        label: 'Expose the remaining parts',
        dir: new THREE.Vector3(0, 1, 0), travel: 0.72, fan: true,
        leaves: this.pickables.slice(), ids: [...byId.keys()]
      });
    }
    this.explodeSteps = plan.map((s) => ({ label: s.label, partIds: s.ids.slice(), leafCount: s.leaves.length }));
    this.explodeStepCount = plan.length;
    this.explodeStep = 0;
    this.explodeStageProgress = new Array(plan.length).fill(0);

    /* Per-leaf travel. The step direction dominates; a lateral component keeps
       each part in its place in the assembly; a golden-angle fan separates
       parts that would otherwise travel along the same line. A waypoint at 35%
       of the insertion travel makes the path read as "withdraw, then fan out"
       instead of a straight diagonal drift. */
    const u = new THREE.Vector3(), v = new THREE.Vector3();
    this.explodeItems = [];
    plan.forEach((s, si) => {
      u.set(1, 0, 0);
      if (Math.abs(s.dir.dot(u)) > 0.85) u.set(0, 0, 1);
      u.cross(s.dir).normalize();
      v.copy(s.dir).cross(u).normalize();
      s.leaves.forEach((o, li) => {
        const homeBox = new THREE.Box3().setFromObject(o);
        const c = homeBox.isEmpty() ? o.getWorldPosition(new THREE.Vector3()) : homeBox.getCenter(new THREE.Vector3());
        const d = c.clone().sub(centre);
        const pushWorld = s.dir.clone().multiplyScalar(this.explodeScale * s.travel);
        const lateral = d.clone().addScaledVector(s.dir, -d.dot(s.dir));
        if (lateral.lengthSq() > 1e-8) pushWorld.add(lateral.normalize().multiplyScalar(this.explodeScale * 0.16));
        if (s.fan) {
          const a = li * 2.39996 + si * 0.7;
          pushWorld.addScaledVector(u, Math.cos(a) * this.explodeScale * 0.42 * s.travel);
          pushWorld.addScaledVector(v, Math.sin(a) * this.explodeScale * 0.42 * s.travel);
        }
        pushWorld.addScaledVector(d, 0.08);
        const waypointWorld = s.dir.clone().multiplyScalar(this.explodeScale * s.travel * 0.35);
        const push = pushWorld.clone();
        const waypoint = waypointWorld.clone();
        if (o.parent) {
          o.parent.getWorldQuaternion(q).invert();
          push.applyQuaternion(q);
          waypoint.applyQuaternion(q);
        }
        const anchor = this.localCentre(o);
        this.explodeItems.push({
          o, push, pushWorld, waypoint, waypointWorld,
          step: si, stepDirWorld: s.dir.clone(),
          homeBox, anchor,
          homeWorld: o.localToWorld(anchor.clone()),
          adjustment: new THREE.Vector3(),
          applied: new THREE.Vector3()
        });
      });
    });

    /* Deterministic collision clearance: compare the predicted full-separation
       boxes and nudge the later component along the centre-to-centre vector
       (or its own insertion axis when centres coincide). No randomness. */
    this.resolveExplodeCollisions();

    /* Recompute the opened bounding box AFTER clearance adjustments. */
    const explodedBox = bbox.clone();
    for (const it of this.explodeItems) {
      if (!it.homeBox.isEmpty()) explodedBox.union(it.homeBox.clone().translate(it.pushWorld));
    }
    const explodedHome = this.computeHome(explodedBox);
    this.explodeTarget = explodedHome.target.clone();
    /* v3.5 · raise the aim slightly: the earlier downward bias cleared the
       bottom tool row but pushed tall assemblies out of the top of the frame. */
    this.explodeTarget.y += span * 0.04;
    this.explodeFit = this.home
      ? Math.min(2.05, Math.max(1.04, 1.22 * explodedHome.dist / Math.max(this.home.dist, 0.001)))
      : 1.25;
    this.buildExplodeGuides();
    this.buildExplodeGhosts();
    this.buildExplodeAxis(centre, span);
    this.buildExplodeMicro(spec);
  }

  /** Bounding-box clearance is an approximation, so it is deliberately gentle:
      only deep overlaps are nudged, each part has a bounded adjustment budget,
      and the pass count is fixed. The audit reports what remains unresolved. */
  resolveExplodeCollisions() {
    const items = this.explodeItems;
    const n = items.length;
    const margin = this.explodeScale * 0.10;
    const boxes = items.map((it) => it.homeBox.clone().translate(it.pushWorld));
    const overlap = new THREE.Box3();
    const sz = new THREE.Vector3();
    const ci = new THREE.Vector3(), cj = new THREE.Vector3();
    const dir = new THREE.Vector3(), vi = new THREE.Vector3(), vj = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const deep = (a, b) => {
      overlap.copy(a).intersect(b);
      if (overlap.isEmpty()) return false;
      overlap.getSize(sz);
      return sz.x > margin && sz.y > margin && sz.z > margin;
    };
    const count = () => {
      let c = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (deep(boxes[i], boxes[j])) c++;
      return c;
    };
    const apply = (it, v) => {
      if (v.lengthSq() < 1e-12) return false;
      it.pushWorld.add(v);
      it.adjustment.add(v);
      if (it.o.parent) {
        it.o.parent.getWorldQuaternion(q).invert();
        it.push.add(v.clone().applyQuaternion(q));
      } else it.push.add(v);
      return true;
    };
    const pairsBefore = count();
    let adjusted = 0, passes = 0;
    /* v3.5 · separate along the axis of least penetration, splitting the move
       between both boxes. This clears thin, wide or interlocking parts in
       fewer passes while every adjustment stays deterministic and bounded. */
    const axis = ['x', 'y', 'z'];
    const budget = this.explodeScale * 0.8;
    for (; passes < 6; passes++) {
      let touched = 0;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          if (!deep(boxes[i], boxes[j])) continue;
          /* Refresh the overlap: deep() left it in the shared scratch box. */
          overlap.copy(boxes[i]).intersect(boxes[j]);
          overlap.getSize(sz);
          let a = 0;
          if (sz.y < sz[axis[a]]) a = 1;
          if (sz.z < sz[axis[a]]) a = 2;
          const key = axis[a];
          boxes[i].getCenter(ci); boxes[j].getCenter(cj);
          const cd = cj[key] - ci[key];
          const sign = Math.abs(cd) > 1e-6 ? Math.sign(cd) : Math.sign(items[j].stepDirWorld[key] || 1);
          const sep = Math.min(this.explodeScale * 0.22, sz[key] + margin * 0.75);
          dir.set(0, 0, 0);
          dir[key] = sign * sep;
          const itI = items[i], itJ = items[j];
          const roomI = Math.max(0, budget - itI.adjustment.length());
          const roomJ = Math.max(0, budget - itJ.adjustment.length());
          if (roomI + roomJ < sep * 0.5) continue;
          let di = Math.min(sep * 0.5, roomI);
          let dj = Math.min(sep * 0.5, roomJ);
          const extra = sep - di - dj;
          if (extra > 1e-6) {
            if (roomI - di > 0) di += Math.min(extra, roomI - di);
            else if (roomJ - dj > 0) dj += Math.min(extra, roomJ - dj);
          }
          vi.copy(dir).multiplyScalar(-di / sep);
          vj.copy(dir).multiplyScalar(dj / sep);
          if (apply(itI, vi)) { boxes[i].translate(vi); adjusted++; touched++; }
          if (apply(itJ, vj)) { boxes[j].translate(vj); adjusted++; touched++; }
        }
      }
      if (!touched) break;
    }
    this.explodeCollisionInfo = {
      pairsBefore, remaining: count(), adjusted, passes
    };
  }

  /** One dynamic dashed-line buffer (coloured per step) + one point buffer. */
  buildExplodeGuides() {
    const n = this.explodeItems.length;
    if (!n) return;
    const palette = [0x1f6b58, 0xc0562f, 0x2f6690, 0x7c5a8e, 0x8a7a2f, 0x2f8f7a, 0xa04f6b, 0x4f6f9f, 0x6a7b3a];
    const col = new Float32Array(n * 6);
    const tmpC = new THREE.Color();
    this.explodeItems.forEach((it, i) => {
      tmpC.setHex(palette[it.step % palette.length]);
      for (let k = 0; k < 2; k++) {
        col[i * 6 + k * 3] = tmpC.r;
        col[i * 6 + k * 3 + 1] = tmpC.g;
        col[i * 6 + k * 3 + 2] = tmpC.b;
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('lineDistance', new THREE.BufferAttribute(new Float32Array(n * 2), 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setDrawRange(0, 0);
    this.explodeGuides = new THREE.LineSegments(geo, new THREE.LineDashedMaterial({
      color: 0xffffff, vertexColors: true, dashSize: 0.18, gapSize: 0.12,
      transparent: true, opacity: 0, depthTest: false, depthWrite: false
    }));
    this.explodeGuides.renderOrder = 18;
    this.explodeGuides.frustumCulled = false;
    this.explodeGuides.visible = false;
    this.scene.add(this.explodeGuides);

    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const grad = x.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.42, 'rgba(255,255,255,0.92)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = grad;
    x.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    this.explodeAnchorTex = tex;
    const ageo = new THREE.BufferGeometry();
    ageo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    ageo.setDrawRange(0, 0);
    this.explodeAnchors = new THREE.Points(ageo, new THREE.PointsMaterial({
      map: tex, color: 0xb95332, size: 0.16, sizeAttenuation: true,
      transparent: true, opacity: 0, alphaTest: 0.02, depthTest: false, depthWrite: false
    }));
    this.explodeAnchors.renderOrder = 19;
    this.explodeAnchors.frustumCulled = false;
    this.explodeAnchors.visible = false;
    this.scene.add(this.explodeAnchors);
  }

  /** Wireframe box edges for a set of world-space AABBs. */
  makeBoxLines(boxes, color, dashed) {
    const corners = [[0,0,0],[1,0,0],[1,0,1],[0,0,1],[0,1,0],[1,1,0],[1,1,1],[0,1,1]];
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const pos = new Float32Array(boxes.length * 12 * 6);
    let k = 0;
    const mn = new THREE.Vector3(), mx = new THREE.Vector3();
    const pa = new THREE.Vector3(), pb = new THREE.Vector3();
    for (const bb of boxes) {
      mn.copy(bb.min); mx.copy(bb.max);
      const pt = (i, out) => out.set(
        corners[i][0] ? mx.x : mn.x,
        corners[i][1] ? mx.y : mn.y,
        corners[i][2] ? mx.z : mn.z);
      for (const [a, b] of edges) {
        pt(a, pa); pt(b, pb);
        pos[k++] = pa.x; pos[k++] = pa.y; pos[k++] = pa.z;
        pos[k++] = pb.x; pos[k++] = pb.y; pos[k++] = pb.z;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = dashed
      ? new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.09, transparent: true, opacity: 0, depthTest: false, depthWrite: false })
      : new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    const line = new THREE.LineSegments(geo, mat);
    if (dashed) line.computeLineDistances();
    line.frustumCulled = false;
    line.visible = false;
    return line;
  }

  /** Home ghosts show where each part came from; destination ghosts (on models
      with a manageable part count) preview where it is going. */
  buildExplodeGhosts() {
    const homeBoxes = this.explodeItems.map((it) => it.homeBox).filter((b) => !b.isEmpty() && isFinite(b.min.x));
    if (!homeBoxes.length) return;
    this.explodeGhostOpacity = homeBoxes.length > 24 ? 0.1 : 0.22;
    this.explodeGhosts = this.makeBoxLines(homeBoxes, 0x7f9b91, false);
    this.explodeGhosts.renderOrder = 17;
    this.scene.add(this.explodeGhosts);
    if (homeBoxes.length <= 24) {
      const targetBoxes = this.explodeItems.map((it) => it.homeBox.clone().translate(it.pushWorld))
        .filter((b) => !b.isEmpty() && isFinite(b.min.x));
      this.explodeTargetGhosts = this.makeBoxLines(targetBoxes, 0xe96b42, true);
      this.explodeTargetGhosts.renderOrder = 17;
      this.scene.add(this.explodeTargetGhosts);
    }
  }

  /** A dashed centre line along the model's dominant removal direction. */
  buildExplodeAxis(centre, span) {
    const len = Math.max(span * 0.62, 1.4);
    const a = centre.clone().addScaledVector(this.explodeAxis, -len);
    const b = centre.clone().addScaledVector(this.explodeAxis, len);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([a.x,a.y,a.z, b.x,b.y,b.z]), 3));
    geo.setAttribute('lineDistance', new THREE.BufferAttribute(new Float32Array([0, len * 2]), 1));
    this.explodeAxisLine = new THREE.Line(geo, new THREE.LineDashedMaterial({
      color: 0xe96b42, dashSize: 0.11, gapSize: 0.09,
      transparent: true, opacity: 0, depthTest: false, depthWrite: false
    }));
    this.explodeAxisLine.renderOrder = 16;
    this.explodeAxisLine.frustumCulled = false;
    this.explodeAxisLine.visible = false;
    this.scene.add(this.explodeAxisLine);
  }

  /** Second level of detail: the child meshes INSIDE each part fan out a
      little at high separation, revealing how that component is built. */
  buildExplodeMicro(spec) {
    this.explodeMicro = [];
    if (!spec || !spec.micro) return;
    const q = new THREE.Quaternion();
    const u = new THREE.Vector3(1, 0, 0), v = new THREE.Vector3(0, 0, 1);
    this.explodeTaggedLeaves().forEach((part, i) => {
      const meshes = [];
      part.traverse((c) => {
        if (c === part || !c.isMesh || c.isInstancedMesh || c.isSprite || c.userData?.isLabel) return;
        if (meshes.length < 10) meshes.push(c);
      });
      meshes.forEach((mesh, j) => {
        const a = j * 2.39996 + i * 0.4;
        const dir = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a));
        dir.y += 0.35;
        dir.normalize();
        if (mesh.parent) { mesh.parent.getWorldQuaternion(q).invert(); dir.applyQuaternion(q); }
        this.explodeMicro.push({ o: mesh, dir, applied: new THREE.Vector3() });
      });
    });
  }

  stageProgressAt(g) {
    const N = Math.max(1, this.explodeStepCount);
    const out = new Array(N);
    for (let i = 0; i < N; i++) {
      const start = (i / N) * 0.55;
      out[i] = Math.max(0, Math.min(1, (g - start) / 0.45));
    }
    return out;
  }

  explodeAppliedResidual() {
    let max = 0;
    for (const it of this.explodeItems) max = Math.max(max, it.applied.length());
    for (const it of this.explodeMicro) max = Math.max(max, it.applied.length());
    return Number(max.toFixed(5));
  }

  setExplode(v) {
    this.explode = Math.max(0, Math.min(1, Number(v) || 0));
    const n = Math.max(1, this.explodeStepCount);
    this.explodeStep = Math.min(n - 1, Math.floor(this.explode * n));
    /* Apply synchronously: a throttled tab must not leave stale leaders at 0%
       or an unopened assembly at 85%. applyExplode() is idempotent. */
    this.applyExplode();
  }

  applyExplode() {
    if (!this.explodeItems || !this.explodeItems.length) return;
    const g = this.explode;
    const N = Math.max(1, this.explodeStepCount);
    this.explodeStep = Math.min(N - 1, Math.floor(g * N));
    this.explodeStageProgress = this.stageProgressAt(g);
    const smooth = (x) => x * x * (3 - 2 * x);
    const tmp = new THREE.Vector3();
    for (const it of this.explodeItems) {
      const start = (it.step / N) * 0.55;
      const k = Math.max(0, Math.min(1, (g - start) / 0.45));
      /* Two-phase path: withdraw along the insertion axis to the waypoint,
         then fan out to the collision-cleared destination. */
      if (k <= 0) tmp.set(0, 0, 0);
      else if (k < 0.42) tmp.copy(it.waypoint).multiplyScalar(smooth(k / 0.42));
      else tmp.copy(it.waypoint).lerp(it.push, smooth((k - 0.42) / 0.58));
      it.o.position.add(tmp).sub(it.applied);
      it.applied.copy(tmp);
    }
    const mt = Math.max(0, Math.min(1, (g - 0.45) / 0.55));
    const me = smooth(mt);
    for (const it of this.explodeMicro) {
      tmp.copy(it.dir).multiplyScalar(this.explodeScale * 0.11 * me);
      it.o.position.add(tmp).sub(it.applied);
      it.applied.copy(tmp);
    }
    if (g > 0.001 && !this.explodeCamActive) {
      this.explodeBaseDist = this.camera.position.distanceTo(this.controls.target);
      this.explodeCamActive = true;
    }
    this.updateExplodeCamera(g);
    if (g <= 0.001) this.explodeCamActive = false;
    this.updateExplodeGuides();
    this.updateExplodeOverlays();
  }

  updateExplodeOverlays() {
    const g = this.explode;
    const fade = Math.min(1, g * 2.2);
    const on = g > 0.015;
    if (this.explodeGhosts) {
      this.explodeGhosts.visible = on;
      this.explodeGhosts.material.opacity = this.explodeGhostOpacity * fade;
    }
    if (this.explodeTargetGhosts) {
      const preview = g > 0.06 && g < 0.985;
      this.explodeTargetGhosts.visible = preview;
      this.explodeTargetGhosts.material.opacity = preview
        ? this.explodeTargetGhostOpacity * Math.min(1, g * 4) * Math.min(1, (1 - g) * 6)
        : 0;
    }
    if (this.explodeAxisLine) {
      this.explodeAxisLine.visible = on;
      this.explodeAxisLine.material.opacity = 0.42 * fade;
    }
  }

  updateExplodeGuides() {
    if (!this.explodeGuides || !this.explodeAnchors) return;
    const on = this.explode > 0.015;
    this.explodeGuides.visible = on;
    this.explodeAnchors.visible = on;
    const fade = Math.min(1, this.explode * 2.2);
    const nItems = this.explodeItems.length;
    const density = nItems > 60 ? 0.28 : nItems > 30 ? 0.42 : nItems > 16 ? 0.68 : 1;
    this.explodeGuides.material.opacity = 0.75 * fade * density;
    this.explodeAnchors.material.opacity = 0.8 * fade * density;
    if (!on) {
      this.explodeGuides.geometry.setDrawRange(0, 0);
      this.explodeAnchors.geometry.setDrawRange(0, 0);
      return;
    }
    const gp = this.explodeGuides.geometry.attributes.position;
    const gd = this.explodeGuides.geometry.attributes.lineDistance;
    const ap = this.explodeAnchors.geometry.attributes.position;
    const p = new THREE.Vector3();
    const off = new THREE.Vector3();
    for (let i = 0; i < this.explodeItems.length; i++) {
      const it = this.explodeItems[i];
      const home = it.homeWorld;
      it.o.localToWorld(p.copy(it.anchor));
      off.copy(p).sub(home);
      ap.setXYZ(i, home.x, home.y, home.z);
      gp.setXYZ(i * 2, home.x, home.y, home.z);
      gp.setXYZ(i * 2 + 1, p.x, p.y, p.z);
      gd.setX(i * 2, 0);
      gd.setX(i * 2 + 1, off.length());
    }
    gp.needsUpdate = true;
    gd.needsUpdate = true;
    ap.needsUpdate = true;
    this.explodeGuides.geometry.setDrawRange(0, this.explodeItems.length * 2);
    this.explodeAnchors.geometry.setDrawRange(0, this.explodeItems.length);
  }

  /** Camera distance follows the separation factor itself, so the framing
      stays in lockstep with the parts. Only the *increment* is applied, which
      means a visitor who orbits or zooms mid-disassembly keeps their view. */
  updateExplodeCamera(g) {
    if (!this.home) return;
    const base = this.explodeBaseDist || this.home.dist;
    const want = base * (1 + ((this.explodeFit || 1) - 1) * g);
    const wantTarget = this.home.target.clone().lerp(this.explodeTarget || this.home.target, g);
    if (this.explodePrevWant === undefined) this.explodePrevWant = want;
    if (!this.explodePrevTarget) this.explodePrevTarget = this.home.target.clone();
    const delta = want - this.explodePrevWant;
    const deltaT = wantTarget.clone().sub(this.explodePrevTarget);
    this.explodePrevWant = want;
    this.explodePrevTarget.copy(wantTarget);
    if (this.fly) return;
    if (deltaT.lengthSq() > 1e-8) {
      this.camera.position.add(deltaT);
      this.controls.target.add(deltaT);
    }
    if (Math.abs(delta) < 1e-4) return;
    const dir = this.camera.position.clone().sub(this.controls.target);
    if (dir.lengthSq() < 1e-8) return;
    this.camera.position.addScaledVector(dir.normalize(), delta);
  }

  /** Tintable meshes under a picked object. */
  tintTargets(obj) {
    const list = this._tintCache?.get(obj);
    if (list) return list;
    if (!this._tintCache) this._tintCache = new Map();
    const out = [];
    obj.traverse((o) => {
      if (!o.isMesh || o.isSprite || !o.material || Array.isArray(o.material)) return;
      if (o.userData.isLabel || !o.material.color) return;
      const base = this.ensureClone(o);
      if (!base) return;
      out.push({ mesh: o, baseColor: base.color, baseEmissive: base.emissive });
    });
    this._tintCache.set(obj, out);
    return out;
  }

  setTint(obj, amount, tone) {
    if (!obj) return;
    this.tintTargets(obj).forEach(({ mesh, baseColor, baseEmissive }) => {
      if (mesh.material.isMeshBasicMaterial) return;
      if (amount <= 0) {
        if (baseColor) mesh.material.color.copy(baseColor);
        if (baseEmissive && mesh.material.emissive) mesh.material.emissive.copy(baseEmissive);
      } else {
        /* a light wash, not a repaint: the part should still read as itself */
        const k = amount * (this.selectStrength ?? 0.16);
        if (baseColor) mesh.material.color.copy(baseColor.clone().lerp(new THREE.Color(tone), k));
        if (mesh.material.emissive) {
          mesh.material.emissive.copy(baseEmissive || new THREE.Color(0x000000)).lerp(new THREE.Color(tone), k * 1.35);
        }
      }
    });
  }

  /** Orange technical bounding box around the current selection. */
  updateOutline(t = 0) {
    const size = new THREE.Vector3(), centre = new THREE.Vector3();
    const place = (line, obj, pulse) => {
      if (!obj) { line.visible = false; return; }
      const box = this.objectBox(obj);
      if (!box) { line.visible = false; return; }
      box.getSize(size); box.getCenter(centre);
      line.position.copy(centre);
      line.scale.set(Math.max(size.x, 0.06) * 1.06, Math.max(size.y, 0.06) * 1.06, Math.max(size.z, 0.06) * 1.06);
      line.visible = true;
      if (pulse) line.material.opacity = 0.5 + Math.sin(t * 3.1) * 0.12;
    };
    place(this.outline, this.selected, true);
    place(this.hoverOutline, this.hovered && this.hovered !== this.selected ? this.hovered : null, false);
    this.hoverOutline.material.opacity = 0.42 + Math.sin(t * 2.2) * 0.10;
  }

  selectById(id) {
    if (!id) { this.select(null, null); return; }
    const part = this.partsList.find((p) => p.id === id);
    if (part) this.select(part.object, part.object.userData.pick);
  }

  select(object, data) {
    if (this.selected === object) return;
    if (this.selected) this.setTint(this.selected, 0);
    this.selected = object || null;
    if (this.selected) this.setTint(this.selected, 1, 0xe96b42);
    if (this.fadeMode !== 'none') this.applyFade();
    this.updateOutline();
    this.canvas.style.cursor = this.selected ? 'pointer' : 'grab';
    const payload = object ? { ...(data || object.userData.pick || {}), id: (data || object.userData.pick || {}).id } : null;
    this.api.onSelect && this.api.onSelect(payload, object || null);
    this.api.onHover && this.api.onHover(payload, object || null);
  }

  /** Screen position of a part, for callout lines in the page. */
  project(object) {
    const v = this.partCentre(object);
    if (!v) return null;
    v.project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return { x: (v.x * 0.5 + 0.5) * r.width, y: (-v.y * 0.5 + 0.5) * r.height, behind: v.z > 1 };
  }

  snapshot() {
    this.renderOnce();
    try { return this.canvas.toDataURL('image/png'); }
    catch (e) { console.warn('snapshot unavailable', e); return null; }
  }

  renderOnce() {
    if (!this.ready || this.disposed) return;
    this.renderer.render(this.scene, this.camera);
  }

  tick(dt, t) {
    if (this.disposed) return;
    this._boxCache = new Map();
    if (this.hotspotsHidden && performance.now() - this.lastDownAt > 2400) this.hotspotsHidden = false;
    if (this.fly) {
      this.fly.t = Math.min(1, this.fly.t + dt / (this.fly.dur || 0.8));
      const k = this.fly.t < 0.5 ? 4 * this.fly.t ** 3 : 1 - (-2 * this.fly.t + 2) ** 3 / 2;
      this.camera.position.lerpVectors(this.fly.fromPos, this.fly.toPos, k);
      this.controls.target.lerpVectors(this.fly.fromTarget, this.fly.toTarget, k);
      if (this.fly.t >= 1) this.fly = null;
    }
    this.controls.update();
    if (!this.paused) this.scene.traverse((o) => { if (o.userData && o.userData.update) o.userData.update(dt, t); });
    this.applyExplode();
    this.updateHotspots(t);
    this.updateOutline(t);
    this.renderer.render(this.scene, this.camera);
    if (this.onFrame) this.onFrame(dt, t);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('resize', this.onResize);
    this.ro && this.ro.disconnect();
    this.io && this.io.disconnect();
    (this.hotspotsList || []).forEach(({ sprite }) => { sprite.material.dispose(); this.scene.remove(sprite); });
    this.hotspotsList = null;
    this.hotspotTexture && this.hotspotTexture.dispose();
    [this.outline, this.hoverOutline, this.grid, this.contactMesh, this.groundMesh,
     this.explodeGuides, this.explodeAnchors, this.explodeGhosts, this.explodeTargetGhosts,
     this.explodeAxisLine].forEach((o) => {
      if (!o) return;
      o.geometry && o.geometry.dispose();
      o.material && o.material.dispose();
      this.scene.remove(o);
    });
    this.contactTexture && this.contactTexture.dispose();
    this.explodeAnchorTex && this.explodeAnchorTex.dispose();
    this.explodeGuides = null;
    this.explodeAnchors = null;
    this.explodeGhosts = null;
    this.explodeAxisLine = null;
    this.explodeItems = [];
    this.explodeMicro = [];
    this.root && this.root.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    this.renderer.dispose();
    this.canvas.remove();
    const i = activeScenes.indexOf(this);
    if (i >= 0) activeScenes.splice(i, 1);
  }
}

let looping = false;
function startLoop() {
  if (looping) return;
  looping = true;
  const clock = new THREE.Clock();
  let t = 0;
  const frame = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    activeScenes.forEach((s) => {
      if (s.visible && s.ready && !s.disposed) s.tick(dt, t);
    });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/** Convenience: mount a model described by a lecture record. */
export function mountModel(container, modelFactory, opts = {}) {
  return new SceneMount({
    container,
    build: modelFactory.build,
    zoom: modelFactory.zoom ?? 1,
    palette: modelFactory.palette ?? 'studio',
    ground: modelFactory.ground !== false,
    name: opts.name || modelFactory.id,
    ...opts
  });
}

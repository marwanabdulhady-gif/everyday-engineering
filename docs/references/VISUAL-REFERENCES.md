# Visual Reference Dossier — Heritage Collection v3.1

Reviewed 2026-11-15 (AST). These are the reference sites supplied for the
"improve the 3D visuals" pass. They are **inspiration and historical/mechanical
reference only** — every mesh in this project is procedural Three.js geometry
built in `js/models/`. No third-party 3D asset, texture, or model file is
embedded or downloaded into the site.

| # | Source | What it contributed |
| --- | --- | --- |
| 1 | [Sketchfab — `tag:1001` models](https://sketchfab.com/search?q=tag%3A1001&sort_by=-likeCount&type=models) | Community 3D conventions: turntable framing, PBR metal reads, annotated parts. |
| 2 | [Google Arts & Culture — 3D reproduction of Al-Jazari's Elephant Clock](https://artsandculture.google.com/asset/3d-reproduction-of-al-jazari-s-elephant-clock/vgHCGJE1zV5feA?hl=en) | Primary fidelity target for model 101. Confirms the clock is an assembly of cross-cultural parts: Indian timer + elephant, Egyptian phoenix, Greek hydraulics, Chinese dragons, Arabian figurines. Water-powered; original source 1001 Inventions. |
| 3 | [Behance — 3D props made for the 1001 Inventions animation (Dave Davidson)](https://www.behance.net/gallery/11048549/3D-props-made-for-the-1001-inventions-animation) | Cinematic warm-key / cool-rim studio lighting, polished brass, dark museum backdrop, high-detail prop silhouettes. |
| 4 | [Google Arts & Culture — 1001 Inventions collection](https://artsandculture.google.com/explore/collections/1001-inventions?c=assets) | 196 items incl. manuscript plates, the huge Elephant Clock replica, renderings of Al-Jazari's suction pump and Taqi al-Din's six-cylinder pump. Informed the "reference plates" section and the new models 113–114. |
| 5 | [1001 Inventions — 5 Amazing Mechanical Devices](https://www.1001inventions.com/devices/) | Mechanism detail used in the models: al-Jazari's twin-cylinder reciprocating pump (crank → reciprocating motion, two suction pipes, copper pistons, clack valves); Taqi al-Din's six-cylinder monobloc pump (camshaft, cylinder block, non-return valves); Sistan vertical windmills (two storeys, 6–12 cloth/palm-leaf sails on a vertical shaft, NE opening); Hama norias (≈20 m wheel, 120 rim compartments, head tank + aqueduct); al-Jazari's third water-raising device (sindi wheel, belt of buckets, camshaft, four scoops, wooden animal on the rotating disc). |
| 6 | [CGTrader — inventor 3D models](https://www.cgtrader.com/3d-models/inventor) | Marketplace reference for surface quality: bevelled edges, brushed metal, believable wear. |
| 7 | [Google Arts & Culture — 10 Leonardo Inventions in 3D](https://artsandculture.google.com/story/10-leonardo-inventions-in-3d/gAVBE11yxc4Nag?hl=en) | Presentation pattern: "Load 3D Model" cards, zoom +/−, one invention per story beat, museum captions. Echoed in the reference-plate captions and the gallery light rig. |
| 8 | [Meshy — invention 3D models](https://www.meshy.ai/tags/invention) | Reference for clean single-object framing and neutral studio ground. |
| 9 | [Free3D — invention models](https://free3d.com/premium-3d-models/inventor) | Reference for silhouette readability at thumbnail size. |

Also consulted alongside the supplied links:

- [Google Arts & Culture — "Al-Jazari's Elephant Clock: an amazing feat of early engineering"](https://artsandculture.google.com/story/al-jazari-s-elephant-clock-an-amazing-feat-of-early-engineering-1001-inventions/pAXRB_VVgvZHKw?hl=en) — the seven-step half-hour sequence (sinking bowl → scribe → ball from castle → phoenix → dial → sultan/falcon → dragon pivot → vase/cymbal), plus the scribe clock's tapered beaker, float and pulley, and the suction pump's 12 m lift.
- The supplied PDF, *1001 Inventions: Muslim Heritage in Our World* (2nd ed.), and the 372-item website archive in Google Drive.

## What changed in v3.1 because of this review

- **Physically based reflections.** `js/core/scene.js` paints a small equirectangular studio probe on a canvas and assigns it to `scene.environment`; the renderer prefilters it for PBR, so every brass, copper and gold surface reflects a real light rig instead of reading as flat colour. A new `gallery` light rig (warm key, cool rim, amber fill) is the default for heritage models — the Camera Obscura alone keeps its dark-room rig. No third-party HDRI or texture file is downloaded.
- **Ornament vocabulary.** `js/models/heritage-parts.js` gained cached canvas-generated girih / brocade / dial textures, engraved bands, domed pavilions, pointed-arch niches, robed figurines, dragon pivots, floating dust motes and inlaid museum plinths.
- **Model 101 rebuilt** around the Google Arts & Culture reproduction: octagonal pavilion, arcade of figurine niches, silver-and-black 24-division dial, domed roof with phoenix finial, dragon pivots, brocade elephant caparison, ball race, vase and cymbal. Original part ids and sliders preserved.
- **Two new models** sourced from the supplied sites: `113` Taqi al-Din's six-cylinder monobloc pump (camshaft, six copper cylinders, pistons, clack valves, delivery header) and `114` al-Jazari's scribe clock (tapered beaker, float, pulley, pen and graduated arc). Two catalog rows were added for them, bringing the rows to 103 and the built models to 14.
- **Reference plates** on the Heritage page: six inline-SVG drafting plates credit each supplied source with the detail it contributed, plus a link row for the four model libraries. No external image is loaded in the preview.
- **Counts and documentation.** `index.html`, `js/app.js`, `README.md`, `CHANGELOG.md` and this dossier now say 50 models / 14 heritage models, with all on-page counts derived from `HERITAGE.length`, `CATALOG.length` and `CHAPTER_PANELS.length`.

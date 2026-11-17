// 1001 Inventions — Heritage Collection data (v3)
// A second collection inside Everyday Engineering. The 36 original lectures
// are untouched; these fourteen records reuse the exact same lecture/story/model
// shape, so every interaction the site already has applies to them as well.
//
// Sources:
//   * 1001 Inventions: Muslim Heritage in Our World, 2nd ed., ed. Salim T. S.
//     Al-Hassani (FSTC, 2007) — the PDF supplied by the reader.
//   * "1001 Inventions – Full Website Archive" Google Drive folder
//     (372 site items, 37 site PDFs, chapter exhibition panels a1-*-eng-01.pdf).
//   * Internet Archive OCR of the same second edition for the scanned pages.
// Page numbers below are the printed book pages, not PDF page indices.

export const HERITAGE_SOURCE = {
  book: '1001 Inventions: Muslim Heritage in Our World, Second Edition',
  editor: 'Chief Editor: Professor Salim T. S. Al-Hassani',
  publisher: 'Foundation for Science, Technology and Civilisation (FSTC), 2007',
  archive: 'https://drive.google.com/drive/folders/1j4IO_xGhXFj7UlUDWNIvXiCx2wWkRqBh',
  pdf: 'https://muqith.wordpress.com/wp-content/uploads/2012/06/1001inventions-muslimheritageinourworld.pdf',
  note: 'Models are interpretive teaching reconstructions, not measured replicas. Every entry cites its chapter and printed page; the fourteen built through v3.1 are marked below, and the rest of the book\'s sections are listed as a working backlog.'
};

/* The seven chapter panels from the website archive, for further reading. */
export const CHAPTER_PANELS = [
  { chapter: 'Home', file: 'a1-home-eng-01.pdf', id: '1pYl0d9CpXEQEDixIfZScbcICJCiLbNFH' },
  { chapter: 'School', file: 'a1-school-eng-01.pdf', id: '1dVXkHjsSBuahnFNGLL0OQ3Jl4AY0DpSJ' },
  { chapter: 'Market', file: 'a1-market-eng-01.pdf', id: '1VqtWlngcjmjy62ihjSfZZJ6UnvmWtVvm' },
  { chapter: 'Hospital', file: 'a1-hospital-eng-01.pdf', id: '1wQasFedy713pbUdWhsLaxaPq_MA4eD3Y' },
  { chapter: 'Town', file: 'a1-town-eng-01.pdf', id: '17n3xV3tLdFSSj_iNXd0ChOYuI_dJuSwU' },
  { chapter: 'World', file: 'a1-world-eng-01.pdf', id: '1abCX_bFn8Wh4lPqv66PYz0GfrI6G6bta' },
  { chapter: 'Universe', file: 'a1-universe-eng-01.pdf', id: '1vDum6FeWhgqTZHkJF6FFzOr-y4_l1PqG' }
];

/* Every one of the three controls is wired in the model files. `motion` is a
   continuous 0..1 driver, `cutaway` opens the assembly, `thenNow` crossfades
   in a modern descendant of the same idea. */
const controls = (motion, cutaway = 'Open the mechanism') => ([
  { id: 'motion', label: motion, min: 0, max: 1, step: 0.01, value: 0.55, unit: '' },
  { id: 'cutaway', label: cutaway, min: 0, max: 1, step: 0.01, value: 0, unit: '' },
  { id: 'thenNow', label: 'Then → Now · modern descendant', min: 0, max: 1, step: 0.01, value: 0, unit: '' }
]);

/* ------------------------------------------------------------------ 101 */
const H101 = {
  n: 101, index: 1, heritage: true,
  slug: 'elephant-clock', domain: 'Chapter 1 · Home', chapter: 'Home',
  era: '1206 CE · Diyarbakir',
  title: "Al-Jazari's Elephant Clock",
  subtitle: 'A water clock that assembled half the world into one machine.',
  hero: { a: 'Time, told by ', b: 'thirty falling balls.' },
  lede: 'In 1206 the engineer al-Jazari finished the Book of Knowledge of Ingenious Mechanical Devices: fifty machines in six categories. Its most famous clock put an Indian elephant, an Egyptian phoenix, Chinese dragons, a Persian carpet and Arabian figures on one frame — a deliberate portrait of a connected world.',
  story: [
    { era: 'Before 1500 BCE', head: 'Time begins as a leak', text: 'The clepsydra was a marked vase that let water escape through a small spout. India had the ghatika-yantra: a perforated copper bowl floating in a pot, slowly filling until it sank with a thud. A timekeeper lifted it out and started the interval again.' },
    { era: '1206 CE', head: 'Al-Jazari writes the machine down', text: 'Working for the Artuqid king Nasir al-Din in Diyarbakir, al-Jazari was asked to gather his peerless devices into one book. He described fifty mechanisms with instructions for design, manufacture and assembly — an engineering manual, not a cabinet of wonders.' },
    { era: 'Every half hour', head: 'A ball starts a chain of events', text: 'Inside the castle on the elephant\'s back sat thirty balls. A perforated bowl sinking in the elephant released one: it rolled into the falcon\'s head, out of its beak, into the mouth of a descending dragon, and finally into a vase. Each arrival moved the mahout, the scribe and the phoenix.' },
    { era: 'The dial', head: 'A scribe writes the minutes', text: 'The scribe rotated over each half hour, his pen marking the passing time on a dial, before resetting. The clock was therefore both an analogue display and a sequence controller: one slow water timer drove a whole programme of faster motions.' },
    { era: 'Today', head: 'The first robots, in brass', text: 'A seven-metre reconstruction stands in Dubai\'s Ibn Battuta Mall. Historians of engineering read the clock as an early programmable automaton — the same logic as a cam timer, a washing-machine controller, or a theme-park show, eight centuries early.' }
  ],
  thinking: {
    idea: 'A machine can store a sequence in its geometry; the program does not have to live in a person\'s head.',
    moves: [
      { t: 'Find the metronome', d: 'Every automatic machine needs one slow, reliable oscillator. Here it is a bowl filling with water; in a watch it is a balance wheel; in a computer it is a quartz crystal.' },
      { t: 'Let one event trigger the next', d: 'The falling ball is a mechanical message. Each stage both performs a motion and releases the next stage — a cascade, not a central controller.' },
      { t: 'Design for the reset', d: 'A machine that runs once is a toy. Al-Jazari designed the return: the scribe resets, the dragon rises, the bowl is lifted, the thirty balls are re-loaded.' }
    ],
    tradeoff: 'Water is beautifully slow and hopelessly temperature-dependent: viscosity, evaporation and a speck of dirt all change the interval. Precision came later with escapements, at the cost of losing the gentle continuous motion that made the clock a performance.',
    question: 'If you had only one slow input and had to entertain a crowd every half hour, what sequence would you build?'
  },
  how: [
    { t: 'The timer', d: 'A perforated bowl inside the elephant sinks in water at a fixed rate — the ghati principle.' },
    { t: 'The memory', d: 'Thirty balls held in the castle; one released per half hour.' },
    { t: 'The programme', d: 'Falcon → dragon → vase → mahout → scribe → phoenix, each motion triggered by the previous one.' },
    { t: 'The display', d: 'A rotating scribe and a graduated dial show hours and half hours.' }
  ],
  failure: { name: 'The clock that needed a keeper', year: '13th century', text: 'The sinking bowl had to be lifted and the balls re-loaded by hand. Water clocks drifted with temperature and sediment, and none could run unattended for long.', lesson: 'Automation always has a boundary: the moment a human must re-arm the system is the moment the machine stops being automatic.' },
  numbers: [
    { v: '50', l: 'devices in al-Jazari\'s six-category book' },
    { v: '30', l: 'balls stored in the castle, one per half hour' },
    { v: '7 m', l: 'height of the modern Dubai reconstruction' }
  ],
  today: 'Every timed sequence — from a traffic-light controller to an animation timeline — is a descendant of the idea that a slow, regular input can release a stored programme of faster events.',
  quiz: [
    { q: 'What actually measures time inside the Elephant Clock?', o: ['The dragon', 'A perforated bowl sinking in water', 'The phoenix song', 'The elephant\'s trunk'], a: 1, why: 'The bowl is the metronome; everything else is output driven by it.' },
    { q: 'Why did al-Jazari combine Indian, Egyptian, Chinese, Persian and Arabian figures?', o: ['They were the only parts available', 'To celebrate the diversity of the world Islam then spanned', 'To hide the mechanism', 'Because brass was scarce'], a: 1, why: 'The book describes the clock as a deliberate celebration of a connected world.' },
    { q: 'The thirty balls are best understood as:', o: ['Ballast', 'A stored sequence of events', 'Decorative rivets', 'Fuel'], a: 1, why: 'One ball per half hour triggers a fixed chain of motions — a mechanical programme.' }
  ],
  source: { chapter: 'Clocks', page: 14, also: 'Trick Devices, p. 24' },
  legacy: { title: 'The programmable timer', text: 'Cam timers, washing-machine programmers, sequencers and show-control systems all keep the Elephant Clock\'s logic: one clock, a stored programme, and outputs that fire in order.' },
  beats: ['bowl', 'castle', 'falcon', 'dragons', 'dial', 'phoenix', 'elephant'],
  quizBeats: [1, 3],
  model: { name: 'Elephant Clock — half-hour sequence', hint: 'Drag to orbit · open the elephant to see the sinking bowl · slide Then → Now for the descendant.', controls: controls('Half-hour sequence', 'Open the elephant / show the timer') }
};

/* ------------------------------------------------------------------ 102 */
const H102 = {
  n: 102, index: 2, heritage: true,
  slug: 'camera-obscura', domain: 'Chapter 1 · Home', chapter: 'Home',
  era: '10th–11th century · Cairo & Basra',
  title: 'The Camera Obscura and the Book of Optics',
  subtitle: 'The dark room that proved light travels in straight lines.',
  hero: { a: 'Vision is light ', b: 'arriving, not leaving.' },
  lede: 'Greek scholars had argued that rays came out of the eye. Al-Kindi questioned it; Ibn al-Haitham (Alhazen) settled it with experiments: we see because light reflects off an object and enters the eye. His dark room, the camera obscura, made the geometry visible.',
  story: [
    { era: '9th century', head: 'Al-Kindi breaks the visual cone into a volume', text: 'Al-Kindi argued that vision was not a few discrete rays shooting from the eye, but a continuous volume of radiation. He wrote on straight-line propagation, mirrors, distance, angle and optical illusion — work later used by Roger Bacon and Witelo.' },
    { era: '10th century', head: 'Ibn Sahl and the bending of light', text: 'In Baghdad, Ibn Sahl studied refraction through lenses before Ibn al-Haitham. The book is careful to say we do not know whether Ibn al-Haitham had seen that work: priority and influence are different claims.' },
    { era: 'c. 1020', head: 'The experiment that changed optics', text: 'Ibn al-Haitham\'s Book of Optics states that light issues in all directions from every illuminated body, and that when the eye faces such an object, light from it comes to the eye\'s surface. Vision is reception, not emission. George Sarton called him the greatest Muslim physicist of optics.' },
    { era: 'The dark room', head: 'A pinhole writes the world upside down', text: 'In a sealed chamber with one small aperture, light from each point of a bright scene travels in a straight line to the opposite wall. The rays cross at the hole, so the image is inverted and reversed. Make the hole smaller and the image sharpens but dims — the first documented aperture trade-off.' },
    { era: '16th century → now', head: 'From a room to a sensor', text: 'The book credits Ibn al-Haitham with inventing the camera obscura long before Leonardo\'s developed design, and traces the line through Kepler\'s correct theory of the instrument to the photographic camera and the phone in your pocket.' }
  ],
  thinking: {
    idea: 'Build the apparatus that makes an invisible claim visible — then let the apparatus argue for you.',
    moves: [
      { t: 'State the rival hypotheses', d: 'Either light leaves the eye, or light enters it. A good experiment is one in which the two predictions differ.' },
      { t: 'Constrain the path', d: 'A single small aperture removes almost all possible routes. What appears on the screen can only have come through the hole.' },
      { t: 'Name the trade-off', d: 'A smaller hole gives a sharper, dimmer image; a bigger hole a brighter, blurred one. Engineering lives on that curve.' }
    ],
    tradeoff: 'Sharpness versus brightness is not a defect to be removed; it is a coupled pair. You can buy more of one only by spending the other, or by changing the whole system with a lens.',
    question: 'What invisible assumption in your own work could be settled by one small hole and a white wall?'
  },
  how: [
    { t: 'Aperture', d: 'A small opening admits a narrow bundle of rays from each point of the scene.' },
    { t: 'Straight-line propagation', d: 'Rays do not bend in air, so the geometry of the projection is pure similar triangles.' },
    { t: 'Inversion', d: 'Rays cross at the aperture: the image on the screen is upside down and left-right reversed.' },
    { t: 'Screen / sensor', d: 'A surface catches the light. Replace parchment with film or a CMOS array and the chamber becomes a camera.' }
  ],
  failure: { name: 'The emission theory of sight', year: 'c. 350 BCE → 1000 CE', text: 'For centuries the idea that rays left the eye survived because it was never put under a decisive test; it even explained why you cannot see in the dark, but for the wrong reason.', lesson: 'A theory can be plausible, widely taught, and still wrong. Instruments, not elegance, decide.' },
  numbers: [
    { v: '7', l: 'books in Ibn al-Haitham\'s optics tradition cited by the book' },
    { v: '1', l: 'aperture needed to invert an entire scene' },
    { v: '1000 yr', l: 'between the Book of Optics and the phone camera' }
  ],
  today: 'Every camera, projector, eye exam and ray-traced image still runs on the same rule: light travels in straight lines from the object to the receiver.',
  quiz: [
    { q: 'What did Ibn al-Haitham establish about vision?', o: ['Rays leave the eye', 'Light reflects from objects and enters the eye', 'The eye emits a visual cone', 'Sight is purely spiritual'], a: 1, why: 'The Book of Optics replaced emission with reception, backed by experiment.' },
    { q: 'Why is the camera obscura image inverted?', o: ['The screen is curved', 'Rays cross at the small aperture', 'Light bends in air', 'The object is upside down'], a: 1, why: 'Straight-line rays from top and bottom cross as they pass through the hole.' },
    { q: 'Making the aperture smaller gives:', o: ['A brighter, sharper image', 'A sharper, dimmer image', 'No image', 'A coloured image'], a: 1, why: 'Less blur from overlapping rays, but less light overall — the aperture trade-off.' }
  ],
  source: { chapter: 'Vision and Cameras', page: 26, also: 'Word Power, p. 486; European leading minds, p. 322' },
  legacy: { title: 'The digital camera', text: 'A lens replaces the pinhole, a sensor replaces the wall, and software flips the image — but the light path is the one drawn in the Book of Optics.' },
  beats: ['object', 'aperture', 'rays', 'chamber', 'screen', 'eye'],
  quizBeats: [2, 3],
  model: { name: 'Camera obscura — rays, aperture and inverted image', hint: 'Change the aperture to see the sharpness/brightness trade-off · open the chamber · slide Then → Now.', controls: controls('Aperture · sharp ↔ bright', 'Open the dark chamber') }
};

/* ------------------------------------------------------------------ 103 */
const H103 = {
  n: 103, index: 3, heritage: true,
  slug: 'astrolabe', domain: 'Chapter 7 · Universe', chapter: 'Universe',
  era: '9th–10th century · Baghdad',
  title: 'The Planispheric Astrolabe',
  subtitle: 'A two-dimensional model of the sky that fit in a palm.',
  hero: { a: 'The heavens, ', b: 'flattened into brass.' },
  lede: 'Prayer times are astronomically determined and change every day. Muslim astronomers developed and vastly expanded the astrolabe: an analogue computer that projected the celestial sphere onto the plane of the equator, then solved problems of time, altitude and direction with engraved brass.',
  story: [
    { era: '4th–6th century CE', head: 'Greek origins, then a long silence', text: 'Theon of Alexandria wrote on the astrolabe in the 4th century and the earliest preserved Greek treatise is from the 6th. The instrument\'s true development came later, in the Islamic world, where daily practice demanded precision.' },
    { era: 'Early 9th century', head: 'New treatises in Baghdad', text: 'MashaAllah, Ali ibn Isa and al-Khwarizmi wrote on the instrument. The earliest surviving Islamic astrolabe dates from the mid-10th century, made by an apprentice of Ali ibn Isa in Baghdad.' },
    { era: 'The instrument', head: 'A sky you can hold', text: 'A mater (body) carries a graduated limb; interchangeable plates are engraved for a latitude; above them the rete is an openwork map of the ecliptic and bright stars; an alidade on the back sights the Sun or a star. Rotate the rete and you rotate the sky.' },
    { era: 'Daily use', head: 'Time, prayer and the qibla', text: 'The book calls it the most important astronomical calculating device before digital computers. It took solar altitudes, told time by day or night, found sunrise, sunset or a star\'s culmination, and helped determine the direction of Mecca. Some were palm-sized; others metres across.' },
    { era: '12th century → 1800', head: 'The knowledge crosses into Europe', text: 'With the Muslim presence in Spain from the 8th century, Islamic learning seeped into western Europe; the earliest surviving western instruments are 13th century onward. Astrolabes remained in use in the Islamic world until about 1800.' }
  ],
  thinking: {
    idea: 'A model is useful not because it is complete, but because it preserves exactly the relationships you need to compute with.',
    moves: [
      { t: 'Choose the projection', d: 'Projecting the celestial sphere onto the equator\'s plane turns a 3D problem into rotations of flat engraved discs.' },
      { t: 'Separate the fixed from the variable', d: 'The plate encodes place (latitude); the rete encodes the sky; the rule encodes the moment. Change one, keep the others.' },
      { t: 'Put the tables on the back', d: 'Calendars, trigonometric scales, time-conversion curves and 360-degree graduations travel with the instrument: documentation as hardware.' }
    ],
    tradeoff: 'A planispheric projection preserves angles but distorts areas, and a plate is cut for one latitude. Portability buys you a local, not universal, sky.',
    question: 'Which three variables of your own problem would you engrave into brass, and which would you let the user rotate?'
  },
  how: [
    { t: 'Mater & limb', d: 'The body holds everything and carries a 360-degree scale.' },
    { t: 'Plates (tympans)', d: 'Latitude-specific engravings of horizon, altitude and azimuth circles.' },
    { t: 'Rete', d: 'An openwork star map and ecliptic ring that rotates over the plate.' },
    { t: 'Alidade & rule', d: 'A sighting arm on the back and a rotating pointer on the front for reading the scales.' }
  ],
  failure: { name: 'Three to six months per instrument', year: 'Medieval', text: 'The book notes a good astrolabe can take three to six months: extensive geometrical calculation and precision engraving. One scribe\'s error makes every subsequent reading wrong.', lesson: 'An analogue computer is only as good as the care taken in manufacturing its data.' },
  numbers: [
    { v: '360°', l: 'graduation of the limb' },
    { v: '3–6 mo', l: 'to calculate and engrave a fine instrument' },
    { v: '~1800', l: 'year astrolabes fell out of use in the Islamic world' }
  ],
  today: 'The planisphere in a planetarium app, the star map in a telescope mount and the coordinate transforms in a GPS receiver are all descendants of the same projection idea.',
  quiz: [
    { q: 'Which part of an astrolabe is cut for a particular latitude?', o: ['The rete', 'The throne', 'The plate / tympan', 'The alidade'], a: 2, why: 'Plates carry the local horizon and altitude circles; the rete carries the sky.' },
    { q: 'The astrolabe is described in the book as…', o: ['A decorative calendar', 'The most important astronomical calculating device before digital computers', 'A navigation compass', 'A water clock'], a: 1, why: 'It solved position, time and altitude problems mechanically.' },
    { q: 'Why did Muslim astronomers invest so much in the instrument?', o: ['For astrology only', 'Prayer times and the direction of Mecca are astronomically determined', 'To measure rainfall', 'To weigh coins'], a: 1, why: 'Religious practice created a daily, precise, public demand for astronomy.' }
  ],
  source: { chapter: 'Astrolabe', page: 294, also: 'Astronomical Instruments, p. 290; Navigation, p. 262' },
  legacy: { title: 'Satellite navigation', text: 'A receiver still converts a sky of signal sources into a position and a time — the astrolabe\'s job, done with atomic clocks instead of engraved brass.' },
  beats: ['throne', 'mater', 'plates', 'rete', 'alidade', 'rule'],
  quizBeats: [2],
  model: { name: 'Planispheric astrolabe — layers, rete and alidade', hint: 'Rotate the sky with the slider · lift the layers apart · slide Then → Now for satellite navigation.', controls: controls('Rotate the sky (rete)', 'Lift the layers apart') }
};

/* ------------------------------------------------------------------ 104 */
const H104 = {
  n: 104, index: 4, heritage: true,
  slug: 'sistan-windmill', domain: 'Chapter 3 · Market', chapter: 'Market',
  era: '7th century · Sistan, Persia',
  title: 'The Vertical-Axis Windmill of Sistan',
  subtitle: 'A tower with four vents that turned desert wind into flour.',
  hero: { a: 'Wind, funnelled ', b: 'into work.' },
  lede: 'Where seasonal streams ran dry, the deserts of Arabia and Persia still had wind — and it blew from a constant direction for about one hundred and twenty days. The answer was a two-storey mill with a vertical shaft, fabric-covered sails below and millstones above.',
  story: [
    { era: '634–644 CE', head: 'A Persian offers the Caliph a mill', text: 'The book recounts that a Persian came to the second Caliph Umar and claimed he could build a mill operated by wind; the Caliph ordered one built. Whether or not the anecdote is literal, it places wind power in the 7th-century Persian world.' },
    { era: '10th century', head: '"Country of wind and sand"', text: 'The geographer al-Masudi described Sistan as a land where the power of the wind drove pumps for watering gardens. Wind was not a curiosity there; it was the reliable local energy source.' },
    { era: 'The machine', head: 'Two storeys, one shaft', text: 'The upper storey held the millstones. Below, six or twelve fabric-covered sails turned a vertical wooden shaft about half a metre wide and three-and-a-half to four metres high. Four vents in the lower chamber walls, narrower toward the interior, funnelled and accelerated the wind onto the sails.' },
    { era: '12th century', head: 'The idea travels west', text: 'Most historians believe crusaders introduced windmills to Europe in the 12th century. The European horizontal-axis sail tower is a different geometry, but the insight — a renewable source driving a millstone — is the same.' },
    { era: 'Then and now', head: 'The first mechanical engineers', text: 'The book notes that building and maintaining mills created new trades; miller and apprentice were predecessors of today\'s mechanical engineers. A modern wind farm keeps the vertical/horizontal debate alive with horizontal-axis turbines and vertical-axis designs.' }
  ],
  thinking: {
    idea: 'Use the climate you actually have, not the one the previous machine was designed for.',
    moves: [
      { t: 'Characterise the resource', d: 'A steady directional wind for 120 days is a resource with a duty cycle. Design for that, not for the average day.' },
      { t: 'Shape the flow before the rotor', d: 'The vent walls are a nozzle: narrowing the passage increases wind speed at the sails. The building is part of the machine.' },
      { t: 'Put the load above the driver', d: 'A vertical shaft carries torque straight up to the millstones: short, stiff, and aligned with the available space.' }
    ],
    tradeoff: 'A vertical-axis rotor accepts wind from any direction without yawing, but only part of the rotor is driven at once; the horizontal-axis turbine extracts more power but must continually point into the wind.',
    question: 'What free, repeating energy source is your own design ignoring because the usual solution assumes something else?'
  },
  how: [
    { t: 'Vents', d: 'Four tapered openings face the prevailing wind and accelerate it into the lower chamber.' },
    { t: 'Sails', d: 'Six or twelve bundles of brush or palm leaves, covered with fabric, fixed to the vertical shaft.' },
    { t: 'Shaft & millstones', d: 'The rotating shaft turns the upper millstone against a fixed lower stone.' },
    { t: 'Grain path', d: 'Grain feeds between the stones; flour leaves at the rim — continuous process, not a batch.' }
  ],
  failure: { name: 'A wind that stops', year: 'Seasonal', text: 'When the 120-day wind ended, the mill stopped. Windmills and watermills were complementary, not universal, and communities kept animal power and storage as backup.', lesson: 'Renewable supply is a schedule as much as a quantity; storage and diversity are part of the design.' },
  numbers: [
    { v: '120 days', l: 'of regular, same-direction wind each year' },
    { v: '6–12', l: 'fabric-covered sails on the vertical rotor' },
    { v: '4', l: 'tapered vents in the lower chamber' }
  ],
  today: 'Modern wind farms still trade rotor geometry against wind direction, and vertical-axis turbines are revisited for turbulent urban sites — the Sistan trade-off, 1,300 years later.',
  quiz: [
    { q: 'What made the Sistan windmill work in a dry region?', o: ['Underground water', 'A steady seasonal wind from a constant direction', 'Steam', 'Animal power only'], a: 1, why: 'The book describes about 120 days of regular wind in a land without reliable streams.' },
    { q: 'What did the four tapered vents do?', o: ['Ventilate the miller', 'Direct and speed up wind onto the sails', 'Dry the grain', 'Hold the roof up'], a: 1, why: 'The narrower interior end accelerates the flow — a nozzle built into the building.' },
    { q: 'The millstones were:', o: ['Below the sails', 'Above the sails, on the same vertical shaft', 'Outside the tower', 'Driven by water'], a: 1, why: 'Two storeys: sails below, stones above, one shaft between.' }
  ],
  source: { chapter: 'Windmills', page: 124, also: 'Water Management, p. 112' },
  legacy: { title: 'The wind turbine', text: 'A three-blade horizontal-axis turbine, a gearbox and a generator replace fabric sails and stone, but the energy chain — wind → rotor → shaft → useful work — is unchanged.' },
  beats: ['vents', 'wind', 'sails', 'shaft', 'millstones', 'grain', 'tower'],
  quizBeats: [2],
  model: { name: 'Sistan windmill — vents, rotor and millstones', hint: 'Turn up the wind · cut the tower open to see the shaft · slide Then → Now for a turbine.', controls: controls('Wind strength', 'Cut the tower open') }
};

/* ------------------------------------------------------------------ 105 */
const H105 = {
  n: 105, index: 5, heritage: true,
  slug: 'reciprocating-pump', domain: 'Chapter 3 · Market', chapter: 'Market',
  era: '13th century · al-Jazari',
  title: "Al-Jazari's Reciprocating Pump",
  subtitle: 'The first crank that turned a wheel\'s rotation into a piston\'s push.',
  hero: { a: 'Rotation in. ', b: 'Water up.' },
  lede: 'Al-Jazari designed five water-raising machines. His water-driven pump used cogwheels, copper pistons, suction and delivery pipes and one-way clack valves to lift water about twelve metres — an early double-acting machine, with one piston sucking while the other delivered.',
  story: [
    { era: 'c. 1180', head: 'An engineer optimises', text: 'Employed by the Artuqid king of Diyarbakir, al-Jazari worked on improving mechanical devices — the same instinct a modern engineer calls optimisation. The book points readers from his water-raising machines to his clocks in the Home chapter.' },
    { era: 'The breakthrough', head: 'The crank appears in a manuscript', text: 'He was the first person known to use a crank in a crank-connecting-rod system, translating rotary motion into linear motion. The book notes the crank as part of a machine did not appear in Europe until the 15th century, when it started an engineering revolution.' },
    { era: 'The pump', head: 'Two pistons, two valves, one river', text: 'Built beside a flowing river with half its paddle in the current, the wheel drove internal gearing. Pistons moved along copper cylinders; on the pull stroke water was sucked in through the inlet valve while the outlet stayed shut; on the push stroke water was forced out through the delivery valve.' },
    { era: 'Why it mattered', head: 'Double-acting, sealed, one-way', text: 'Al-Jazari perfected piston seals and the one-way valve. One piston sucking while the other delivers smooths the flow; check valves make the direction of water irreversible. The book calls it a very early example of the double-acting principle.' },
    { era: 'Today', head: 'Cranks everywhere', text: 'British engineer Donald Hill called al-Jazari\'s work impossible to over-emphasise for its design, manufacture and assembly instructions. Cranks are now in car engines, locomotives, pumps and toys — the same conversion of rotary to linear motion.' }
  ],
  thinking: {
    idea: 'The valuable invention is often the conversion between two kinds of motion, not either machine on its own.',
    moves: [
      { t: 'Name the two motions', d: 'A river gives rotation; a piston needs reciprocation. The missing piece is a kinematic converter.' },
      { t: 'Make direction irreversible', d: 'One-way valves turn an oscillating pressure into net flow in a single direction — rectification, applied to water.' },
      { t: 'Pair the strokes', d: 'Two pistons out of phase halve the pulsation. Almost every smooth machine uses symmetry this way.' }
    ],
    tradeoff: 'A crank gives a sinusoidal piston velocity with dead centres at each end; torque demand is uneven. Gear ratios, flywheels or a second piston buy smoothness at the cost of parts.',
    question: 'In your system, which two useful motions are irreconcilable until you invent one small interface?'
  },
  how: [
    { t: 'Paddle wheel', d: 'The river turns a wheel with half the paddle in the current.' },
    { t: 'Gear train & crank', d: 'Gearing drives a crank whose connecting rods push and pull the pistons.' },
    { t: 'Cylinders & seals', d: 'Copper pistons in cylinders, sealed so suction is not lost to air leaks.' },
    { t: 'Clack valves', d: 'Inlet opens on the pull stroke, outlet on the push stroke; gravity and position keep the other shut.' }
  ],
  failure: { name: 'Air in the suction line', year: 'Medieval', text: 'A piston that leaks air cannot lift water: the suction stroke simply draws air through the seal. Al-Jazari\'s painstaking piston seals were not a detail but the enabling technology.', lesson: 'In a fluid machine, the seal is part of the principle. A leak converts a pump into a noise-maker.' },
  numbers: [
    { v: '5', l: 'water-raising machines designed by al-Jazari' },
    { v: '12 m', l: 'lift of the water-driven pump, per the book' },
    { v: '2', l: 'pistons working in opposite phase' }
  ],
  today: 'Every reciprocating engine, compressor and metering pump is a descendant. The slider-crank remains one of the most reused mechanisms in engineering.',
  quiz: [
    { q: 'What does the crank convert in al-Jazari\'s pump?', o: ['Heat into work', 'Rotary motion into linear motion', 'Water into steam', 'Linear motion into electricity'], a: 1, why: 'The book calls it the first use of the crank in a crank-connecting rod system.' },
    { q: 'What do the one-way clack valves ensure?', o: ['Constant temperature', 'Water flows only toward the outlet', 'The wheel spins faster', 'The pistons never touch'], a: 1, why: 'They rectify the oscillating pressure into a net one-directional flow.' },
    { q: 'Why two pistons?', o: ['For symmetry only', 'One sucks while the other delivers, smoothing the output', 'To double the height', 'To balance the boat'], a: 1, why: 'The book identifies the double-acting principle in this machine.' }
  ],
  source: { chapter: 'Raising Water', page: 114, also: 'Dams, p. 120; Clocks, p. 14' },
  legacy: { title: 'The centrifugal pump', text: 'Modern pumps mostly throw water with an impeller instead of pushing it with a piston — but the crank, the motor and the check valve in the pipeline are the same vocabulary.' },
  beats: ['paddle', 'gears', 'crank', 'pistons', 'valves', 'pipes', 'water'],
  quizBeats: [1, 3],
  model: { name: 'Reciprocating pump — crank, pistons and check valves', hint: 'Speed up the wheel · expose the valves · slide Then → Now for a centrifugal pump.', controls: controls('Wheel speed', 'Expose the valves and pipes') }
};

/* ------------------------------------------------------------------ 106 */
const H106 = {
  n: 106, index: 6, heritage: true,
  slug: 'noria', domain: 'Chapter 3 · Market', chapter: 'Market',
  era: 'Medieval · al-Andalus & Syria',
  title: 'The Noria: a Wheel that Lifts a River',
  subtitle: 'Eight thousand waterwheels, one gradient, and a field above the bank.',
  hero: { a: 'The river ', b: 'pumps itself.' },
  lede: 'Muslim engineers were expert at raising water. In the Valencia region around 8,000 norias carried water to rice plantations; in Syria and al-Andalus, huge timber wheels with pots on their rim lifted river water into an aqueduct without any external power but the current itself.',
  story: [
    { era: 'Antiquity → medieval', head: 'A wheel with jars on its rim', text: 'A noria is a large vertical wheel with buckets, pots or compartments fixed around the rim. The current pushes paddles; the wheel turns; each pot fills at the bottom and empties at the top into a flume.' },
    { era: 'The agricultural revolution', head: 'Water is the limiting input', text: 'The book\'s Market chapter lists four drivers of the agricultural boom: global scientific knowledge, new crops, irrigation, and new land ownership. Irrigation required correctly calculated levels, and Muslim surveyors used triangulation to measure height accurately.' },
    { era: 'Al-Andalus', head: 'Eight thousand wheels', text: 'In Valencia, norias fed rice plantations; the book calls the Spanish Muslim agricultural system the most complex, most scientific, most perfect ever devised by the ingenuity of man. Astronomical tables from 11th-century Toledo even set planting and harvesting times.' },
    { era: 'The design problem', head: 'Height versus torque', text: 'A bigger wheel lifts higher but needs more torque from a slow river, and the weight of water on the rising side is never fully balanced. The wheel is a continuous trade between diameter, flow, timber strength and the gradient of the aqueduct.' },
    { era: 'Today', head: 'Still turning', text: 'Working norias survive at Hama in Syria and in heritage landscapes across the Mediterranean. Modern irrigation replaces the wheel with a pump and a pipe, but keeps the same accounting: lift height, flow rate, and energy per cubic metre.' }
  ],
  thinking: {
    idea: 'The cheapest power source is often the one already flowing past the problem.',
    moves: [
      { t: 'Read the site', d: 'River speed, bank height, field level and channel gradient are the given geometry. Design around them.' },
      { t: 'Let the machine be its own meter', d: 'Each pot is a fixed volume; wheel revolutions become a flow rate. The pump and the flow meter are the same object.' },
      { t: 'Minimise conversions', d: 'Current → wheel → bucket → flume: no gearing, no fuel, no attendant. Every extra conversion is a loss and a maintenance job.' }
    ],
    tradeoff: 'A noria is silent, self-powered and low-maintenance, but its lift is capped by its diameter and it cannot be moved or throttled. A pumped pipeline is flexible but needs energy forever.',
    question: 'What energy or information is already passing through your site, unused, that could do the work directly?'
  },
  how: [
    { t: 'Paddles', d: 'The current pushes broad paddles on the wheel rim.' },
    { t: 'Buckets / pots', d: 'Containers scoop water at the lowest point and carry it up.' },
    { t: 'Tipping at the crown', d: 'At the top each container tips into a fixed flume or aqueduct.' },
    { t: 'Aqueduct', d: 'A carefully surveyed gradient delivers water to fields above the river bank.' }
  ],
  failure: { name: 'A wheel too tall for its river', year: 'Medieval', text: 'A wheel that lifts above what the current can torque simply stops. Timber weight, bearing friction and splash losses all grow faster than the useful lift.', lesson: 'Free energy is not unlimited power: the resource has a maximum rate, and the machine must be sized to it.' },
  numbers: [
    { v: '~8,000', l: 'norias around medieval Valencia, per the book' },
    { v: '4', l: 'drivers of the agricultural revolution listed in the book' },
    { v: 'Δh', l: 'the whole design is a lift-height calculation' }
  ],
  today: 'Hydropower, drip irrigation and canal automation still balance lift height against available head. The noria is the simplest possible answer to that equation.',
  quiz: [
    { q: 'What powers a noria?', o: ['Animals', 'The river current itself', 'Wind', 'Steam'], a: 1, why: 'Paddles in the current turn the wheel; no external prime mover is needed.' },
    { q: 'Why did accurate surveying matter so much for irrigation?', o: ['For decoration', 'Channel levels had to be calculated so water actually reached the fields', 'To set taxes', 'To align the wheel with the stars'], a: 1, why: 'The book credits triangulation for accurate height measurement.' },
    { q: 'The main limit of a noria is:', o: ['The number of pots', 'Lift height is capped by wheel diameter and river torque', 'Water temperature', 'The colour of the timber'], a: 1, why: 'Diameter sets the lift; the current sets the available torque.' }
  ],
  source: { chapter: 'Water Management', page: 112, also: 'Raising Water, p. 114; Agricultural Revolution, p. 102' },
  legacy: { title: 'Pumped irrigation', text: 'A centrifugal pump, a buried main and drip emitters deliver water on demand — but the budget is still lift × flow ÷ efficiency.' },
  beats: ['channel', 'paddle', 'buckets', 'axle', 'aqueduct', 'water', 'field'],
  quizBeats: [1],
  model: { name: 'Noria — pots, paddles and the aqueduct', hint: 'Turn the river on · lift the buckets out to inspect them · slide Then → Now.', controls: controls('River speed', 'Lift the buckets out') }
};

/* ------------------------------------------------------------------ 107 */
const H107 = {
  n: 107, index: 7, heritage: true,
  slug: 'alembic', domain: 'Chapter 3 · Market', chapter: 'Market',
  era: '8th century · Jabir ibn Hayyan',
  title: 'The Alembic Still and the Birth of Distillation',
  subtitle: 'Boil, cool, collect: the process behind rosewater, perfumes and petrol.',
  hero: { a: 'Separate by ', b: 'boiling point.' },
  lede: 'Distillation separates liquids by their boiling points. Known to Muslim chemists since the 8th century, its first celebrated products were rosewater and essential oils; Jabir ibn Hayyan developed the alembic still — from Arabic al-anbiq, "the head of the still" — whose cooling and collecting logic is still used in laboratories.',
  story: [
    { era: '8th century', head: 'Chemistry becomes systematic', text: 'The book credits Muslim chemists of eleven hundred years ago with a systematic approach that led to a process affecting every person on earth. Jabir described a cooling technique for distillation and noted flammable vapours from boiling wine and salt.' },
    { era: 'The apparatus', head: 'Two retorts and a tube', text: 'The alembic still has two retorts connected by a tube. Vapour rises from the heated cucurbit into the head, is cooled in the condenser, and drips into a receiver. Al-Kindi wrote the Book of the Chemistry of Perfume and Distillations in the 9th century.' },
    { era: '10th–14th century', head: 'From rosewater to industry', text: 'The book shows 14th-century manuscripts with hemispherical vessels of rose and water on a fire feeding eight external alembics and eight receiving tasks. Distilled alcohol and mashes were used for acids, medicines, perfumes and inks.' },
    { era: 'A caution in the manuscripts', head: 'Store it buried in sand', text: 'Military treatises describe distilled old grape-wine as an ingredient in fires, with warnings that such distillates ignite easily and should be stored in containers buried in sand. Process knowledge arrived together with safety knowledge.' },
    { era: 'Today', head: 'Four thousand uses of naft', text: 'Without distillation of crude oil there would be no petrol, kerosene, asphalt or plastics. The book points to a modern Malaysian refinery as the direct descendant of the alembic: same phase change, vastly larger scale.' }
  ],
  thinking: {
    idea: 'Separation is a design problem: find one physical difference, then build an apparatus that amplifies it.',
    moves: [
      { t: 'Find the lever', d: 'Different boiling points are the lever. Heat just enough to take the volatile fraction, no more.' },
      { t: 'Close the loop on heat', d: 'The condenser removes the heat you just added. Boiling and cooling are one continuous machine, not two steps.' },
      { t: 'Respect the hazard', d: 'Flammable vapour plus an open flame is a risk the medieval manuscripts already wrote down. Scale makes it worse, not new.' }
    ],
    tradeoff: 'More heat increases throughput but drags less-volatile components into the vapour and lowers purity. Refineries buy purity with tall columns, reflux and energy.',
    question: 'What single physical difference in your mixture could you amplify instead of filtering everything by hand?'
  },
  how: [
    { t: 'Cucurbit', d: 'A heated vessel holding the mixture — water and rose petals, or crude oil.' },
    { t: 'Alembic head', d: 'The "head of the still" gathers vapour and channels it toward the tube.' },
    { t: 'Condenser', d: 'A cooled coil or water bath removes heat so vapour returns to liquid.' },
    { t: 'Receiver', d: 'A separate flask collects the distillate; fractions can be swapped as boiling points change.' }
  ],
  failure: { name: 'The flammable vapour', year: '14th century', text: 'Distillates ignited easily; manuscripts advised burying containers in sand. A leak in a sealed still under heat is a fire, not a spill.', lesson: 'The first safety rule for a new process must be written in the same document as the recipe.' },
  numbers: [
    { v: '8', l: 'external alembics in the illustrated rosewater manuscript' },
    { v: '4000+', l: 'uses of crude oil enabled by distillation, per the book' },
    { v: 'al-anbiq', l: 'Arabic root of the word "alembic"' }
  ],
  today: 'Fractionating columns, condensers and reflux drums in every refinery, distillery and laboratory are the alembic still repeated a thousand times with instrumentation.',
  quiz: [
    { q: 'What physical difference does distillation exploit?', o: ['Colour', 'Boiling point', 'Density only', 'Magnetism'], a: 1, why: 'The book defines it as separating liquids through differences in boiling points.' },
    { q: 'What does "alembic" mean?', o: ['The cooling bath', 'The head of the still', 'The receiver', 'The fire'], a: 1, why: 'From Arabic al-anbiq — the head of the still.' },
    { q: 'The book\'s first renowned application of distillation was:', o: ['Petrol', 'Rosewater and essential oils', 'Steel', 'Glass'], a: 1, why: 'Perfumes and rosewater came first; crude-oil refining came much later.' }
  ],
  source: { chapter: 'Commercial Chemistry', page: 130, also: 'Chemistry, p. 72; Glass Industry, p. 142' },
  legacy: { title: 'The fractionating column', text: 'A refinery tower is a stack of alembics: repeated boil–cool–collect stages that split crude oil by boiling range.' },
  beats: ['flame', 'cucurbit', 'alembic', 'vapour', 'condenser', 'receiver', 'product'],
  quizBeats: [1, 2],
  model: { name: 'Alembic still — heat, vapour and condensate', hint: 'Turn up the heat · open the vessels · slide Then → Now for a refinery column.', controls: controls('Heat under the cucurbit', 'Open the vessels') }
};

/* ------------------------------------------------------------------ 108 */
const H108 = {
  n: 108, index: 8, heritage: true,
  slug: 'idrisi-globe', domain: 'Chapter 6 · World', chapter: 'World',
  era: '1154 CE · Palermo, Sicily',
  title: "Al-Idrisi's Silver Globe and the Book of Roger",
  subtitle: 'A round Earth, drawn for a Norman king by a Muslim geographer.',
  hero: { a: 'The world, ', b: 'in silver.' },
  lede: 'Al-Idrisi was commissioned by Roger II of Sicily to make a map. He produced an atlas of seventy maps — the Book of Roger — and a silver globe to stress that the Earth was round. He depicted Europe, Asia and Africa north of the equator two centuries before Marco Polo.',
  story: [
    { era: '12th century', head: 'A crossroads of information', text: 'Al-Idrisi worked in Sicily, then the great Mediterranean crossroads: a Christian court, a Muslim scholar, and a melting pot of travellers\' reports. His work combined earlier authors with information gathered first-hand.' },
    { era: '1154', head: 'Seventy maps and a globe', text: 'The Book of Roger is called in the book the greatest single work of geography in the medieval era. The atlas is drawn with south at the top, which is why the Arabic appears upside down to a modern reader. Al-Idrisi also made a silver globe to stress the Earth\'s roundness.' },
    { era: 'The numbers', head: '22,900 miles around', text: 'He calculated the Earth\'s circumference as 22,900 miles — not bad against about 24,902 at the equator — and described it as stable in space "like the yolk of an egg", with accounts of hemispheres, climates, seas and gulfs.' },
    { era: 'Afterward', head: 'Coordinates for every place', text: 'The 13th-century traveller Yaqut al-Hamawi\'s Dictionary of Countries summed up medieval knowledge of the globe and gave coordinates for places, with details of monuments, economy, history and population. Geography became a database.' },
    { era: 'Today', head: 'From globe to GIS', text: 'Rageh Omar, quoted in the book, notes the map and travel guide stayed surprisingly accurate for 350 years before Columbus. Every digital globe, atlas layer and coordinate reference system repeats al-Idrisi\'s move: put a round world into a queryable representation.' }
  ],
  thinking: {
    idea: 'A map is an argument about the world, and its orientation is part of the argument.',
    moves: [
      { t: 'Pick the model', d: 'A sphere preserves the shape of the Earth; flat sheets preserve portability. Al-Idrisi made both so each could check the other.' },
      { t: 'Set the convention', d: 'South at the top is not an error — it is a convention. Declaring it is what makes the map usable.' },
      { t: 'Attach attributes', d: 'Climates, seas, gulfs, towns, routes and distances turn a picture into a dataset.' }
    ],
    tradeoff: 'Any flat map must distort area, shape, distance or direction. A globe avoids this but cannot be folded into a book or printed on a page.',
    question: 'Which convention in your own data is invisible to you because everybody you work with shares it?'
  },
  how: [
    { t: 'Globe', d: 'A silver sphere engraved with lands and the seven climate bands.' },
    { t: 'Meridian stand', d: 'A ring and base let the sphere be turned and read at a chosen latitude.' },
    { t: 'Seventy sheets', d: 'A sectional atlas: the round world divided into queryable rectangular maps.' },
    { t: 'Coordinates & text', d: 'Travel distances, climates, seas and cities recorded alongside the drawing.' }
  ],
  failure: { name: 'The flat-world assumption', year: 'Medieval Europe', text: 'The book notes Arab scientists had long known the Earth was round while Europeans still clung to a flat belief. A wrong model of the world can survive centuries when it is never tested against distance and travel.', lesson: 'Models persist because they are convenient, not because they are true; a globe is an inconvenient object that keeps correcting you.' },
  numbers: [
    { v: '70', l: 'maps in the Book of Roger' },
    { v: '22,900 mi', l: 'al-Idrisi\'s circumference (actual ≈ 24,902)' },
    { v: '7', l: 'classical climate bands described' }
  ],
  today: 'Satellite imagery, GPS coordinates and web map tiles are the Book of Roger with live data: a round Earth, partitioned, attributed and searched.',
  quiz: [
    { q: 'Why does the Arabic on al-Idrisi\'s map look upside down?', o: ['A printing error', 'The map is drawn with south at the top', 'It was copied backwards', 'The globe was tilted'], a: 1, why: 'The book explains that people in those days looked up South.' },
    { q: 'What did the silver globe emphasise?', o: ['The weight of silver', 'That the Earth is round', 'The king\'s wealth', 'Trade routes only'], a: 1, why: 'Al-Idrisi made it to stress the point of a spherical Earth.' },
    { q: 'Al-Idrisi worked in Sicily because:', o: ['It was isolated', 'It was a Mediterranean crossroads of trends, ideas and information', 'Paper was made there', 'It was the Caliphate capital'], a: 1, why: 'The book calls Sicily the place to be, a real melting pot of global knowledge.' }
  ],
  source: { chapter: 'Maps', page: 252, also: 'Geography, p. 248; Planet Earth, p. 238' },
  legacy: { title: 'GIS and the digital globe', text: 'Layers, coordinate systems and satellite basemaps still partition a spherical Earth into searchable sheets — the Book of Roger, live.' },
  beats: ['stand', 'globe', 'climates', 'continents', 'map', 'compass'],
  quizBeats: [1],
  model: { name: 'Silver globe — climates, continents and map sheets', hint: 'Rotate the globe · unroll the seventy map sheets · slide Then → Now for a digital globe.', controls: controls('Rotate the globe', 'Unroll the map sheets') }
};

/* ------------------------------------------------------------------ 109 */
const H109 = {
  n: 109, index: 9, heritage: true,
  slug: 'pointed-arch', domain: 'Chapter 5 · Town', chapter: 'Town',
  era: '9th century → Gothic Europe',
  title: 'The Pointed Arch and the Ribbed Vault',
  subtitle: 'Two curves meeting at a point changed what a wall could do.',
  hero: { a: 'Thrust, ', b: 'steered downward.' },
  lede: 'The pointed arch reached Europe from Egypt\'s Ibn Tulun mosque in Cairo via Sicily and Amalfitan merchants. It let builders escape the limits of the semicircular arch: by raising the apex you reduce the outward thrust, so walls can be taller, thinner and full of windows.',
  story: [
    { era: 'Romanesque', head: 'The semicircle pushes outward', text: 'A round arch is half a circle: its height is fixed by its span, and the horizontal thrust at the springing is large. Walls must be massive, buttressed, and mostly solid.' },
    { era: '9th century', head: 'Two arcs meet at a point', text: 'A pointed arch is built from two circular arcs with centres offset from the span midpoint. Raise the centres and the apex climbs without widening the opening. Muslim builders used horseshoe and pointed forms across Spain, Egypt and the Near East.' },
    { era: 'Toledo & Córdoba', head: 'Ribs become a skeleton', text: 'The book notes the gothic ribs of the Toledo and Córdoba mosque vaults inspired European architects and patrons to adopt them in Romanesque and Gothic movements. Ribs concentrate the load into lines; the spaces between them can be light infill.' },
    { era: '12th century →', head: 'Gothic height', text: 'With pointed arches, ribbed vaults and flying buttresses, European cathedrals turned the wall into a frame for glass. The book also traces the pairing of dome and minaret into later architecture, including Wren\'s St Paul\'s.' },
    { era: 'Today', head: 'Load paths are still drawn', text: 'Structural engineers still sketch thrust lines and funicular shapes; a steel portal frame and a cable-stayed roof are modern answers to the same question: where does the force go?' }
  ],
  thinking: {
    idea: 'Change the geometry of the load path and you change everything the building is allowed to be.',
    moves: [
      { t: 'Draw the thrust', d: 'For a given span and load, follow the resultant compression line. It must stay inside the masonry.' },
      { t: 'Trade thrust for height', d: 'A steeper pointed profile turns more of the force downward, into the pier, and less sideways into the wall.' },
      { t: 'Skeletonise', d: 'Once ribs carry the load, the web between them is no longer structural — it can be glass, or nothing.' }
    ],
    tradeoff: 'Pointed arches reduce lateral thrust but introduce a sharp apex and more complex centring during construction. Save material in the wall, spend skill in the formwork.',
    question: 'Where in your design is a thick, expensive element only there to resist a force you could redirect?'
  },
  how: [
    { t: 'Voussoirs', d: 'Wedge-shaped stones, each carrying compression to the next.' },
    { t: 'Springing', d: 'Where the arch leaves the pier — the point of maximum horizontal thrust.' },
    { t: 'Apex', d: 'The pointed crown; raising it steepens the thrust line.' },
    { t: 'Ribbed vault', d: 'Intersecting arches carry the roof load along defined lines to the piers.' }
  ],
  failure: { name: 'Thrust outside the wall', year: 'Medieval', text: 'If the line of compression leaves the masonry, the arch hinges at the intrados or extrados and opens a crack; many a tall wall failed by spreading at the springing.', lesson: 'Geometry is structure: a slender, elegant profile that pushes outward needs a designed resisting path.' },
  numbers: [
    { v: '2', l: 'circular arcs in a pointed arch' },
    { v: 'H', l: 'the outward thrust you are trying to shrink' },
    { v: '200', l: 'printed page of the Arches chapter' }
  ],
  today: 'Finite-element analysis draws the same thrust lines numerically; shells, gridshells and cable nets all chase the pointed arch\'s goal — material only where the force is.',
  quiz: [
    { q: 'What is the main structural advantage of a pointed arch over a semicircular one?', o: ['It uses more stone', 'It reduces outward thrust for a given span', 'It needs no foundation', 'It is always wider'], a: 1, why: 'A steeper profile turns more force downward into the piers.' },
    { q: 'What did the ribs of Toledo and Córdoba vaults inspire?', o: ['Concrete', 'Romanesque and Gothic rib vaulting in Europe', 'Windmills', 'Paper making'], a: 1, why: 'The book credits those ribs for European adoption of ribbed vaults.' },
    { q: 'Once ribs carry the load, the wall between them can be:', o: ['Thicker', 'Glass or light infill', 'Removed only at night', 'Solid stone only'], a: 1, why: 'Load is concentrated into lines, freeing the rest of the wall.' }
  ],
  source: { chapter: 'Arches', page: 200, also: 'Vaults, p. 204; The Dome, p. 208' },
  legacy: { title: 'The steel portal frame', text: 'A rigid steel frame redirects loads through columns and joints in exactly the spirit of the ribbed vault: a skeleton, with infill that carries nothing.' },
  beats: ['springing', 'voussoirs', 'apex', 'thrust', 'ribs', 'round'],
  quizBeats: [1],
  model: { name: 'Pointed arch — voussoirs, ribs and thrust lines', hint: 'Raise the arch · show the load paths · slide Then → Now for a steel frame.', controls: controls('Raise the apex', 'Show the thrust lines') }
};

/* ------------------------------------------------------------------ 110 */
const H110 = {
  n: 110, index: 10, heritage: true,
  slug: 'ibn-firnas-flight', domain: 'Chapter 7 · Universe', chapter: 'Universe',
  era: '9th century · Córdoba',
  title: "Abbas ibn Firnas's Flying Machine",
  subtitle: 'Silk, eagle feathers, a hill — and the discovery of the tail.',
  hero: { a: 'He flew, then ', b: 'diagnosed the landing.' },
  lede: 'About twelve hundred years ago, a nearly seventy-year-old Abbas ibn Firnas built a machine of large wings from silk and eagle feathers, and launched himself from a hill near Córdoba before a crowd. He flew, hung in the air, and crashed — then worked out why.',
  story: [
    { era: 'Earlier attempt', head: 'A parachute jump', text: 'The book records an earlier trial that ended in injuries, at least one of the earliest examples of a parachute jump. Western sources later garbled his name as "Armen Firman". Ibn Firnas learned from experience and improved the next design.' },
    { era: 'c. 875 CE', head: 'The machine of feathers', text: 'Eyewitness and manuscript accounts describe large wings made of silk covered with eagle feathers, tightened with fine stripes of silk, fitted to his arms. He explained with a piece of paper how he planned to guide the wings up and down and ascend like the birds.' },
    { era: 'Jabal al-arus', head: 'The flight', text: 'At the Rusala area outside Córdoba, near the mountain then called Jabal al-arus or Mountain of the Bride, a crowd gathered. He flew to a significant height and hung in the air for over ten minutes before plummeting, breaking the wings and a vertebra.' },
    { era: 'The diagnosis', head: 'Birds land on their tails', text: 'A witness wrote that he forgot to provide himself with a tail, not knowing birds alight upon theirs. Ibn Firnas told friends he had observed birds landing and realised a tail was needed for an accurate landing. The book notes all modern aeroplanes land on their rear wheels first.' },
    { era: 'Centuries later', head: 'Ornithopters and gliders', text: 'Roger Bacon described an ornithopter in 1260; Leonardo drew flying machines; the Wright brothers flew in 1903. The book mentions that Ibn Firnas may have guided an apprentice to a newer version, but injury prevented further experiments himself.' }
  ],
  thinking: {
    idea: 'A failed test is only expensive if you do not extract the reason from it.',
    moves: [
      { t: 'Instrument the failure', d: 'He did not say "flying is impossible"; he identified one missing subsystem — the tail — from observing birds.' },
      { t: 'Separate flight from landing', d: 'Staying airborne and arriving safely are different engineering problems with different control surfaces.' },
      { t: 'Copy the principle, not the feathers', d: 'Wings give lift; a tail gives pitch stability and a controlled flare. Materials can change completely.' }
    ],
    tradeoff: 'Flapping wings promise both lift and thrust, but demand power-to-weight ratios a human body cannot supply. Gliding accepts no thrust and buys duration and control instead.',
    question: 'Which part of your prototype failed for a reason you could name precisely, and have you written that reason down?'
  },
  how: [
    { t: 'Wings', d: 'Silk over a frame, covered with eagle feathers and stiffened with silk strips.' },
    { t: 'Harness & arms', d: 'The pilot\'s arms guide the wings up and down — an ornithopter, not a fixed wing.' },
    { t: 'Launch hill', d: 'Height above the ground buys time and airspeed before the first stroke.' },
    { t: 'Tail (missing)', d: 'A tail surface stabilises pitch and lets a bird — or an aircraft — flare before touchdown.' }
  ],
  failure: { name: 'The hard landing', year: '9th century', text: 'He flew a considerable distance as if he had been a bird, but in alighting his back was much hurt: he had forgotten the tail. The wings and a vertebra broke.', lesson: 'Stability and control are not optional extras to be added after lift works; they are half of the vehicle.' },
  numbers: [
    { v: '10+ min', l: 'reported time hanging in the air' },
    { v: '~70', l: 'his age at the flight, per the book' },
    { v: '1', l: 'missing subsystem: the tail' }
  ],
  today: 'Every aircraft carries a horizontal stabiliser; every aeroplane lands on its rear wheels first. Ibn Firnas\'s post-crash diagnosis is still taught in flight mechanics.',
  quiz: [
    { q: 'What did Ibn Firnas conclude after his crash?', o: ['Wings are useless', 'Birds land on their tails, and he had no tail', 'Silk is too heavy', 'A crowd causes drag'], a: 1, why: 'The book quotes the eyewitness and his own remark about birds alighting on their tails.' },
    { q: 'His machine is best described as:', o: ['A hot-air balloon', 'An ornithopter with feathered wings fitted to the arms', 'A glider with a fixed wing', 'A rocket'], a: 1, why: 'Accounts describe large wings guided up and down — flapping flight.' },
    { q: 'The story is an engineering lesson because:', o: ['He never failed', 'He extracted a specific subsystem failure from a crash', 'He used expensive materials', 'He flew without witnesses'], a: 1, why: 'Diagnosing the missing tail turned a failure into a design rule.' }
  ],
  source: { chapter: 'Flight', page: 308, also: 'Personalities from the Past, p. 316' },
  legacy: { title: 'The stabilised aircraft', text: 'A modern airliner keeps lift, thrust, stability and landing control as separate engineered subsystems — the four problems Ibn Firnas met in one afternoon.' },
  beats: ['hill', 'wings', 'harness', 'pilot', 'air', 'tail'],
  quizBeats: [3],
  model: { name: 'Ornithopter — wings, harness and the missing tail', hint: 'Beat the wings · add the tail he discovered · slide Then → Now for a modern aircraft.', controls: controls('Wing beat', 'Add the tail he discovered') }
};

/* ------------------------------------------------------------------ 111 */
const H111 = {
  n: 111, index: 11, heritage: true,
  slug: 'surgical-instruments', domain: 'Chapter 4 · Hospital', chapter: 'Hospital',
  era: '10th century · al-Zahrawi, Córdoba',
  title: 'Instruments of Perfection',
  subtitle: 'Two hundred surgical tools, drawn so that others could make them.',
  hero: { a: 'A tool for ', b: 'every incision.' },
  lede: 'Al-Zahrawi (936–1013) introduced more than 200 surgical instruments that revolutionised medical science. His illustrated catalogue turned surgical knowledge into reproducible hardware — and the book\'s Hospital chapter places it inside a whole system of teaching hospitals, pharmacies and medical texts.',
  story: [
    { era: '8th–13th century', head: 'The hospital becomes an institution', text: 'The book\'s Hospital chapter covers hospital development, teaching hospitals, surgery, blood circulation, bone fractures, the notebook of the oculist, vaccination, herbal medicine and pharmacy. Medicine was organised, taught and documented — not practised in isolation.' },
    { era: '10th century', head: 'Al-Zahrawi draws his tools', text: 'More than 200 instruments were described and illustrated. A drawing with a name and an indication is a specification: another maker in another city can produce the same tool, and another surgeon can learn the same procedure.' },
    { era: 'The tray', head: 'Shape follows the task', text: 'A scalpel needs a keen edge and a controlled grip; forceps need spring and a serrated bite; a cautery iron holds heat; a hook retracts without tearing; a catheter must be smooth and hollow. Each is a small answer to a specific tissue and a specific motion.' },
    { era: '13th–17th century', head: 'Texts cross into Europe', text: 'The Canon of Ibn Sina was printed in Rome in 1593 and became a staple of the European medical curriculum. The book also notes Ibn al-Nafis described pulmonary circulation around 1210, centuries before William Harvey\'s 1628 account.' },
    { era: 'Today', head: 'From tray to robot', text: 'Modern instrument sets are still organised by procedure, still drawn and catalogued, still sterilised in a tray. Robotic surgery adds articulation and a console — but the end effector is a direct descendant of the forceps and the scalpel.' }
  ],
  thinking: {
    idea: 'A drawn, named, indicated tool is a piece of knowledge that survives its inventor.',
    moves: [
      { t: 'Specify the interface', d: 'The surgeon\'s hand, the tissue and the motion define the geometry — not the other way round.' },
      { t: 'Catalogue by procedure', d: 'Grouping tools by what they do makes the set checkable before and after an operation.' },
      { t: 'Design for sterilisation', d: 'A reusable instrument must survive heat, cleaning and inspection; smooth surfaces are a safety feature.' }
    ],
    tradeoff: 'A specialised tool is precise and fast in expert hands but multiplies inventory, training and sterilisation load. General-purpose tools are cheaper and slower.',
    question: 'Which piece of know-how in your team exists only in someone\'s hands, and what would its "drawing" look like?'
  },
  how: [
    { t: 'Cut', d: 'Scalpels and lancets: a controlled edge for incision and drainage.' },
    { t: 'Grip', d: 'Forceps and tenacula: spring tension plus a non-slip bite.' },
    { t: 'Seal', d: 'Cautery irons: heat to stop bleeding, before ligatures and electrocautery.' },
    { t: 'Access', d: 'Hooks, specula, catheters and cannulae: reach, retract and drain.' }
  ],
  failure: { name: 'Knowledge without a drawing', year: 'Medieval → early modern', text: 'The book records that Ibn al-Nafis\'s pulmonary circulation was described in 1210 yet Harvey explained the circulatory system in 1628 without mentioning him. Ideas that are not transmitted cannot accumulate.', lesson: 'Documentation, illustration and citation are engineering controls on knowledge, not paperwork.' },
  numbers: [
    { v: '200+', l: 'surgical instruments introduced by al-Zahrawi' },
    { v: '1593', l: 'year the Canon of Ibn Sina was printed in Rome' },
    { v: '1210 → 1628', l: 'Ibn al-Nafis to Harvey on circulation' }
  ],
  today: 'Procedure trays, instrument catalogues, and robotic end effectors all keep al-Zahrawi\'s insight: name the tool, draw it, state the indication, and make it reproducible.',
  quiz: [
    { q: 'Why did illustrating the instruments matter so much?', o: ['For decoration', 'It made tools and procedures reproducible in other places', 'To increase their price', 'Because paper was new'], a: 1, why: 'A drawing plus an indication is a specification anyone can manufacture and teach.' },
    { q: 'Which instrument uses heat rather than an edge?', o: ['Scalpel', 'Cautery iron', 'Forceps', 'Catheter'], a: 1, why: 'Cautery seals bleeding with heat.' },
    { q: 'The Hospital chapter treats surgery as part of:', o: ['An isolated craft', 'A system of hospitals, teaching, texts and pharmacy', 'Architecture only', 'Astronomy'], a: 1, why: 'Chapters on teaching hospitals, pharmacy and European medicine surround it.' }
  ],
  source: { chapter: 'Instruments of Perfection', page: 160, also: 'Surgery, p. 164; Notebook of the Oculist, p. 174' },
  legacy: { title: 'Robotic surgery', text: 'A console, a wristed end effector and a catalogued instrument set: the same tray, with motors between the hand and the tissue.' },
  beats: ['manuscript', 'tray', 'scalpel', 'forceps', 'cautery', 'hook', 'catheter'],
  quizBeats: [1],
  model: { name: 'Instrument tray — cut, grip, seal, access', hint: 'Rotate the tray · lift the instruments out · slide Then → Now for robotic surgery.', controls: controls('Rotate the tray', 'Lift the instruments out') }
};

/* ------------------------------------------------------------------ 112 */
const H112 = {
  n: 112, index: 12, heritage: true,
  slug: 'trick-devices', domain: 'Chapter 1 · Home', chapter: 'Home',
  era: '9th century · Banu Musa brothers, Baghdad',
  title: 'Trick Devices: the Self-Switching Fountain',
  subtitle: 'A fountain that changes its own jets, with no hand on the valve.',
  hero: { a: 'A machine that ', b: 'decides when to switch.' },
  lede: 'The Banu Musa brothers — mathematicians who funded translations of Greek scientific treatises — published the Book of Ingenious Devices around 850. Their trick devices used floats, siphons and valves to make water behave unexpectedly: precursors, some say, of executive toys, and ancestors of automatic control.',
  story: [
    { era: 'c. 850', head: 'Kitab al-Hiyal', text: 'The book records the Banu Musa brothers publishing their most renowned engineering treatise, the Book of Ingenious Devices. It describes self-operating fountains, lamps and vessels that appear to violate common sense — but obey hydraulics exactly.' },
    { era: 'The trick', head: 'Two jets, one at a time', text: 'A header tank feeds a basin. A float chamber slowly fills; at a threshold it tips or opens a valve, diverting supply from one jet to the other. The water level then falls, the float returns, and the cycle restarts. The fountain alternates without an operator.' },
    { era: 'The principle', head: 'Feedback in brass', text: 'A float senses level; a valve is an actuator; the tank is the plant. Sense → decide → act → sense again is a feedback loop. The book also describes fabulous fountains in the Town chapter, and notes Muslim engineers built water clocks and automated machines.' },
    { era: '1354 →', head: 'Water-powered clocks and shows', text: 'The Lion Fountain, a water-powered clock, was built in the Alhambra in 1354; al-Jazari\'s clocks used the same habit of storing a sequence in physical parts. Public water displays were both engineering and civic theatre.' },
    { era: 'Today', head: 'Programmed water', text: 'Modern musical fountains use pumps, solenoid valves and a controller — a PLC runs the pattern. The control logic is unchanged: a state, a threshold, and an output that changes the state.' }
  ],
  thinking: {
    idea: 'A machine that reacts to its own state is a different kind of thing from a machine that simply runs.',
    moves: [
      { t: 'Find the state variable', d: 'Here it is water level in a float chamber. Everything else is triggered by it.' },
      { t: 'Set a threshold', d: 'A float at a chosen height converts a continuous level into a discrete decision.' },
      { t: 'Close the loop', d: 'Switching the jet changes the level that caused the switch, so the system oscillates: a relaxation oscillator in water.' }
    ],
    tradeoff: 'Purely mechanical feedback is robust and needs no electricity, but cycle time is set by tank sizes and flows and is slow to reconfigure. A controller is flexible but depends on power and software.',
    question: 'What is the one variable in your system that, if sensed, could switch the whole behaviour without a central controller?'
  },
  how: [
    { t: 'Header tank', d: 'A constant head supplies pressure to the pipes and jets.' },
    { t: 'Float chamber', d: 'Slowly fills from a bleed; its level is the system\'s memory.' },
    { t: 'Self-switching valve', d: 'At the threshold, the float diverts flow from jet A to jet B.' },
    { t: 'Reset', d: 'The chamber drains through a siphon or bleed, returning the valve to its first state.' }
  ],
  failure: { name: 'A fountain that sticks', year: 'Medieval', text: 'A float that fouls, a siphon that loses prime, or a bleed clogged by sediment stops the cycle in one state. Automatic machines fail by getting stuck, not by stopping.', lesson: 'Design the reset as carefully as the trigger; a loop that cannot return is a one-shot device pretending to be automatic.' },
  numbers: [
    { v: '850', l: 'year of the Banu Musa treatise, per the book' },
    { v: '2', l: 'alternating jets in the classic trick fountain' },
    { v: '1354', l: 'year of the Alhambra\'s water-powered Lion Fountain' }
  ],
  today: 'Thermostats, float switches, washing-machine timers and PLC-controlled fountain shows are all descendants of the sense–threshold–act loop in the Book of Ingenious Devices.',
  quiz: [
    { q: 'What makes the trick fountain automatic?', o: ['A person turning a tap', 'A float sensing level and switching a valve', 'A windmill', 'A clock dial'], a: 1, why: 'A threshold on the state variable closes the feedback loop.' },
    { q: 'The Banu Musa brothers are described in the book as:', o: ['Only instrument makers', 'Mathematicians who funded translations and wrote the Book of Ingenious Devices', 'Physicians only', 'Architects of Córdoba'], a: 1, why: 'The book pairs their mathematical translation work with their ingenious devices.' },
    { q: 'A modern equivalent of the float-and-valve loop is:', o: ['A thermostat or PLC-controlled fountain', 'A fixed pipe', 'A brick wall', 'A sundial'], a: 1, why: 'Same sense → threshold → act → sense structure.' }
  ],
  source: { chapter: 'Trick Devices', page: 24, also: 'Fabulous Fountains, p. 232; Clocks, p. 14' },
  legacy: { title: 'The feedback controller', text: 'A sensor, a threshold and an actuator: the trick fountain is a control loop you can watch, and the same loop now runs buildings, factories and fountain shows.' },
  beats: ['tank', 'float', 'valve', 'jets', 'basin', 'water', 'pipes'],
  quizBeats: [1],
  model: { name: 'Trick fountain — float, valve and alternating jets', hint: 'Speed up the cycle · expose the hidden plumbing · slide Then → Now for a programmed show.', controls: controls('Cycle speed', 'Expose the hidden plumbing') }
};

/* ------------------------------------------------------------------ 113
   Taqi al-Din's six-cylinder "monobloc" pump. The 1001 Inventions devices
   page and the Google Arts & Culture collection both show a 3D rendering of
   this machine; the manuscript calls for a camshaft, a six-cylinder block,
   pistons and one-way clack valves. It is the clearest bridge between the
   two-cylinder pump in model 105 and a modern internal-combustion engine. */
const H113 = {
  n: 113, index: 13, heritage: true,
  slug: 'six-cylinder-pump', domain: 'Chapter 3 · Market', chapter: 'Market',
  era: '1551 · Taqi al-Din, Damascus / Cairo',
  title: "Taqi al-Din's Six-Cylinder Pump",
  subtitle: 'A camshaft, one cylinder block, six pistons and six one-way valves.',
  hero: { a: 'One shaft, ', b: 'six cylinders, continuous flow.' },
  lede: 'Three centuries after al-Jazari, Taqi al-Din described a water-raising machine with six cylinders cut into a single block. A water wheel turns a camshaft; six cams lift six pistons in sequence, each drawing water through a clack valve and pushing it up a shared delivery pipe. Overlapping strokes smooth the flow — the same idea behind a modern multi-cylinder engine.',
  story: [
    { era: '1206', head: 'Two cylinders', text: 'Al-Jazari\'s double-acting suction pump used a crank, two copper pistons, clack valves and a water-driven wheel. It was the first known machine to turn rotation into reciprocating motion with a crank — but the delivery still pulsed twice per turn.' },
    { era: 'c. 1551', head: 'Six cylinders, one block', text: 'Taqi al-Din arranges six cylinders in one monobloc casting, driven by a single camshaft. A cam lifts each piston; a weight or spring returns it. With strokes offset around the shaft, at least one cylinder is always delivering.' },
    { era: 'The valves', head: 'Clack valves', text: 'Each cylinder has a non-return flap on its suction pipe and another on the delivery pipe. These one-way valves make a piston a pump rather than a plunger: on the up-stroke a chamber fills; on the down-stroke it empties upward, never backward.' },
    { era: 'The drive', head: 'Cams replace cranks', text: 'A cam converts steady rotation into a timed up-and-down motion with a dwell at the top. Six lobes at staggered angles are a mechanical programme: their spacing is the firing order, long before camshafts timed engine valves.' },
    { era: 'Today', head: 'The six-cylinder layout', text: 'The in-line-six is still a benchmark for smooth power delivery, and the camshaft still times valves in most piston engines. A 16th-century water pump and a car engine share the same grammar: cylinder block, pistons, one-way valves, timed shaft.' }
  ],
  thinking: {
    idea: 'Smoothness is a scheduling problem: overlap several imperfect strokes and the sum becomes steady.',
    moves: [
      { t: 'Find the pulse', d: 'One piston delivers for only part of a revolution. The flow rises, falls, and stops.' },
      { t: 'Phase the strokes', d: 'Six cams at staggered angles shift the pulses so one is always near its peak.' },
      { t: 'Give direction to the flow', d: 'Non-return valves turn an oscillating piston into a one-way pump without any controller.' }
    ],
    tradeoff: 'Six cylinders smooth the output and raise capacity, but multiply the sealing surfaces, valve seats and machining tolerance. A single well-made piston is simpler and easier to keep watertight.',
    question: 'If you could only add more of one thing — cylinders, valves or shaft speed — which would most improve the smoothness of your output?'
  },
  how: [
    { t: 'Water wheel', d: 'The river turns the main shaft; no separate power source.' },
    { t: 'Camshaft', d: 'Six lobes at staggered angles lift the pistons in sequence.' },
    { t: 'Monobloc cylinders', d: 'Six copper cylinders bored into a single wooden or cast block.' },
    { t: 'Clack valves', d: 'One-way flaps on suction and delivery, so water can only travel upward.' },
    { t: 'Delivery header', d: 'Six outlets merge into one pipe, averaging the pulses.' }
  ],
  failure: { name: 'The pump that lost its prime', year: '16th century', text: 'A single warped flap or an air leak in one suction pipe lets a cylinder pump air instead of water. With six branches, one leaking valve quietly steals capacity while the other five keep the machine looking healthy.', lesson: 'In a parallel system, a partial failure can hide inside normal-looking output; instrument each branch, not just the header.' },
  numbers: [
    { v: '6', l: 'cylinders in one block, per the manuscript' },
    { v: '1', l: 'camshaft timing all six pistons' },
    { v: '2', l: 'one-way valves per cylinder (suction + delivery)' }
  ],
  today: 'Inline-six engines, multi-piston hydraulic pumps and reciprocating compressors still phase their strokes to smooth a pulsed output.',
  quiz: [
    { q: 'What makes the six-cylinder pump smoother than a single-cylinder one?', o: ['Higher water temperature', 'Overlapping, staggered piston strokes', 'A larger wheel', 'Fewer valves'], a: 1, why: 'Phasing the pulses keeps at least one cylinder delivering at all times.' },
    { q: 'What does a clack valve do?', o: ['Measures the flow', 'Allows water to travel in one direction only', 'Heats the cylinder', 'Turns the shaft'], a: 1, why: 'Non-return valves convert reciprocation into one-way flow.' },
    { q: 'The camshaft in this machine is most like a modern:', o: ['Radiator', 'Engine camshaft timing valve events', 'Tyre', 'Windscreen'], a: 1, why: 'Lobe angle sets the timing of each stroke.' }
  ],
  source: { chapter: 'Raising Water / Devices', page: 114, also: '1001inventions.com/devices; Google Arts & Culture 1001 Inventions collection' },
  legacy: { title: 'The multi-cylinder machine', text: 'One shaft, several timed pistons and one-way valves: the grammar of the inline engine, the hydraulic pump and the compressor is already complete here.' },
  beats: ['wheel', 'camshaft', 'cylinders', 'pistons', 'valves', 'header'],
  quizBeats: [2],
  model: { name: 'Six-cylinder monobloc pump — camshaft and clack valves', hint: 'Drag to orbit · slow the shaft to watch the stroke order · open the block to see the valves.', controls: controls('Shaft speed', 'Open the cylinder block') }
};

/* ------------------------------------------------------------------ 114
   Al-Jazari's scribe clock. The Google Arts story uses it as the second
   example of a water-driven display: a tapered beaker, a float, a pulley and
   a rotating scribe whose pen marks the passing hours. */
const H114 = {
  n: 114, index: 14, heritage: true,
  slug: 'scribe-clock', domain: 'Chapter 1 · Home', chapter: 'Home',
  era: '1206 · al-Jazari, Diyarbakir',
  title: "Al-Jazari's Scribe Clock",
  subtitle: 'A float, a pulley and a pen that writes the passing hour.',
  hero: { a: 'Time ', b: 'written by a machine.' },
  lede: 'Beside the famous Elephant Clock, al-Jazari built a quieter one: a robed scribe turning slowly above a graduated dial. A tapered beaker fills with water; a float rises, pulls a cord over a pulley, and rotates the scribe. The pen traces a scale — an analogue output whose shape can be calibrated by changing the profile of the vessel.',
  story: [
    { era: 'Before clocks', head: 'Water as a clock', text: 'Sundials need sun and candles burn unevenly. A controlled outflow of water gave an indoor, repeatable interval — provided someone accounted for the fact that a full vessel empties faster than an empty one.' },
    { era: '1206', head: 'The tapered beaker', text: 'Al-Jazari shapes a reservoir so that as the water level falls, the decreasing head is compensated by the changing cross-section. The float therefore rises at a nearly constant rate instead of slowing down.' },
    { era: 'The transmission', head: 'Float → cord → pulley', text: 'A cord from the float passes over a pulley and turns the scribe. A counterweight keeps the cord taut. Translation becomes rotation without gears: the same trick later appears in chart recorders and drum plotters.' },
    { era: 'The output', head: 'A written record', text: 'The scribe\'s pen crosses a graduated arc. Unlike a hand on a dial, a pen leaves a trace: it is both a display and a record of what the machine did, the ancestor of the chart recorder.' },
    { era: 'Today', head: 'Chart recorders and plotters', text: 'Pen-on-paper recorders, strip charts and X–Y plotters all convert a slowly varying signal into a spatial trace. The sensor changed; the idea of writing time as a line did not.' }
  ],
  thinking: {
    idea: 'A nonlinear physical effect can be cancelled by geometry instead of by a correction algorithm.',
    moves: [
      { t: 'Name the nonlinearity', d: 'Outflow slows as the water level drops, so a cylindrical tank is not a linear clock.' },
      { t: 'Shape the reservoir', d: 'A tapered profile changes the cross-section with height to hold the float\'s speed steady.' },
      { t: 'Convert the motion', d: 'A cord over a pulley turns a slow vertical rise into a slow rotation.' }
    ],
    tradeoff: 'A shaped vessel is beautifully simple and needs no maths at runtime, but it is calibrated for one flow, one fluid and one temperature. A quartz oscillator plus a digital display is far more accurate and far less legible as a mechanism.',
    question: 'What nonlinearity in your system could be designed out with a shape, rather than compensated for in software?'
  },
  how: [
    { t: 'Header reservoir', d: 'Supplies a steady, metered trickle into the lower vessel.' },
    { t: 'Tapered beaker', d: 'Its changing cross-section linearises the rising water level.' },
    { t: 'Float & counterweight', d: 'A float pulls a cord; a weight keeps it taut.' },
    { t: 'Pulley', d: 'Turns the cord\'s travel into rotation of the scribe.' },
    { t: 'Pen & graduated arc', d: 'Writes the elapsed hours as a visible trace.' }
  ],
  failure: { name: 'The clock that ran fast in summer', year: '13th century', text: 'Warmer water is less viscous and flows faster; a clogged orifice or a little sediment shifts the calibration. The shaped vessel is exact only for the flow it was cut for.', lesson: 'A mechanical calibration is a physical assumption. When the environment changes, the calibration drifts.' },
  numbers: [
    { v: '1206', l: 'year of al-Jazari\'s Book of Knowledge of Ingenious Mechanical Devices' },
    { v: '1', l: 'float and cord replacing a gear train' },
    { v: '15 h', l: 'daylight hours the graduated arc was designed to cover' }
  ],
  today: 'Chart recorders, drum plotters and any device that writes a signal as a line still use float-to-pulley logic in spirit.',
  quiz: [
    { q: 'Why is the beaker tapered rather than cylindrical?', o: ['It looks better', 'To compensate for slowing outflow and keep the float rising steadily', 'To hold more water', 'To stop evaporation'], a: 1, why: 'The changing cross-section cancels the falling head.' },
    { q: 'What converts the float\'s vertical motion into rotation?', o: ['A gear train', 'A cord over a pulley', 'A magnet', 'A cam'], a: 1, why: 'The cord and counterweight drive the scribe directly.' },
    { q: 'The scribe\'s pen is most like a modern:', o: ['Fuse', 'Chart recorder', 'Battery', 'Solar panel'], a: 1, why: 'It writes a continuous trace of a measured variable.' }
  ],
  source: { chapter: 'Clocks', page: 14, also: 'Google Arts & Culture — Al-Jazari\'s Elephant Clock, an amazing feat of early engineering' },
  legacy: { title: 'The chart recorder', text: 'A sensor, a calibrated geometry and a pen: the first instrument that both displayed a measurement and kept a record of it.' },
  beats: ['reservoir', 'beaker', 'float', 'pulley', 'scribe', 'arc'],
  quizBeats: [1],
  model: { name: 'Scribe clock — tapered beaker, float and pen', hint: 'Drag to orbit · open the vessel to watch the float · slide Then → Now for a chart recorder.', controls: controls('Clock speed', 'Open the vessel') }
};

export const HERITAGE = [H101, H102, H103, H104, H105, H106, H107, H108, H109, H110, H111, H112, H113, H114];


export const heritageByN = (n) => HERITAGE.find((h) => h.n === n) || null;

/* --------------------------------------------------------- book inventory */
/* The full contents of the second edition, plus two device-plate rows
   sourced from 1001inventions.com/devices. `n` marks the rows that have an
   interactive model in this release; the rest are the working backlog. */
const C = (chapter, title, page, n = null) => ({ chapter, title, page, n });

export const CATALOG = [
  C('Introduction', 'Introduction', 6),
  C('Home', 'On the Coffee Trail', 12),
  C('Home', 'Clocks', 14, 101),
  C('Home', 'The Scribe Clock', 15, 114),
  C('Home', 'Chess', 18),
  C('Home', 'Cleanliness', 20),
  C('Home', 'Trick Devices', 24, 112),
  C('Home', 'Vision and Cameras', 26, 102),
  C('Home', 'Fine Dining', 30),
  C('Home', 'Three-Course Menu', 32),
  C('Home', 'Sound System', 34),
  C('Home', 'Fashion and Style', 38),
  C('Home', 'Carpets', 40),
  C('School', 'House of Wisdom', 46),
  C('School', 'Schools', 50),
  C('School', 'Universities', 54),
  C('School', "The Professor's Chair", 58),
  C('School', 'Libraries', 60),
  C('School', 'Mathematics', 64),
  C('School', 'Trigonometry', 68),
  C('School', 'Chemistry', 72),
  C('School', 'Geometry', 76),
  C('School', 'Art and the Arabesque', 80),
  C('School', 'The Scribe', 82),
  C('School', 'Word Power', 86),
  C('School', 'Story Corner', 88),
  C('School', 'Translating Knowledge', 92),
  C('School', 'European Universities', 96),
  C('Market', 'Agricultural Revolution', 102),
  C('Market', 'Farming Manuals & Ecological Balance', 108),
  C('Market', 'Water Management', 112, 106),
  C('Market', 'Raising Water', 114, 105),
  C('Market', 'Six-Cylinder Pump', 116, 113),
  C('Market', 'Dams', 120),
  C('Market', 'Windmills', 124, 104),
  C('Market', 'Trade', 126),
  C('Market', 'Commercial Chemistry', 130, 107),
  C('Market', 'Textile Industry', 132),
  C('Market', 'Paper', 136),
  C('Market', 'Pottery', 138),
  C('Market', 'Glass Industry', 142),
  C('Market', 'Raw Jewels', 144),
  C('Market', 'Checkout · King Offa and the Golden Coin', 146),
  C('Hospital', 'Hospital Development', 154),
  C('Hospital', 'Teaching Hospitals', 158),
  C('Hospital', 'Instruments of Perfection', 160, 111),
  C('Hospital', 'Surgery', 164),
  C('Hospital', 'Blood Circulation', 168),
  C('Hospital', "Ibn Sina's Bone Fractures", 172),
  C('Hospital', 'Notebook of the Oculist', 174),
  C('Hospital', 'Vaccination', 178),
  C('Hospital', 'Herbal Medicine', 180),
  C('Hospital', 'Pharmacy', 184),
  C('Hospital', 'European Medicine', 188),
  C('Town', 'Town Planning', 194),
  C('Town', 'Architecture', 198),
  C('Town', 'Arches', 200, 109),
  C('Town', 'Vaults', 204),
  C('Town', 'The Dome', 208),
  C('Town', 'Sir Christopher Wren', 212),
  C('Town', 'The Spire Tower', 214),
  C('Town', 'Muslim Architecture in the World', 216),
  C('Town', 'Bookshops', 218),
  C('Town', 'Public Baths', 220),
  C('Town', 'The Tent', 224),
  C('Town', 'From Kiosk to Conservatory', 226),
  C('Town', 'Gardens', 228),
  C('Town', 'Fabulous Fountains', 232),
  C('World', 'Planet Earth', 238),
  C('World', 'Surveying', 240),
  C('World', 'Earth Science', 242),
  C('World', 'Natural Phenomena', 246),
  C('World', 'Geography', 248),
  C('World', 'Maps', 252, 108),
  C('World', 'Travellers and Explorers', 256),
  C('World', 'Navigation', 262),
  C('World', 'Sea Exploration', 264),
  C('World', 'Code Breaking and Cryptography', 268),
  C('World', 'Weaponry', 270),
  C('World', 'Castles and Keeps', 272),
  C('World', 'Social Science and Economy', 274),
  C('World', 'Post and Mail', 278),
  C('Universe', 'Astronomy', 282),
  C('Universe', 'Observatories', 286),
  C('Universe', 'Astronomical Instruments', 290),
  C('Universe', 'Astrolabe', 294, 103),
  C('Universe', 'Armillary Sphere', 298),
  C('Universe', 'Signs for Wise People', 300),
  C('Universe', 'The Moon', 302),
  C('Universe', 'Lunar Formations', 304),
  C('Universe', 'Stars', 306),
  C('Universe', 'Flight', 308, 110),
  C('Reference', 'Personalities from the Past', 316),
  C('Reference', "Europe's Leading Minds", 322),
  C('Reference', 'Timeline of Islamic and European Events', 324),
  C('Reference', 'Map of Major Muslim Contributions', 330),
  C('Reference', 'Authors and Treatises', 332),
  C('Reference', 'Further Reading', 344),
  C('Reference', 'A Thousand Years of Scholarship', 348),
  C('Reference', 'Glossary', 356),
  C('Reference', 'Index', 362),
  C('Reference', 'Image Credits', 374),
  C('Reference', 'Thanks and Acknowledgements', 376)
];

export const CHAPTERS = ['Introduction', 'Home', 'School', 'Market', 'Hospital', 'Town', 'World', 'Universe', 'Reference'];

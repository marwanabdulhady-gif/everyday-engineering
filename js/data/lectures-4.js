// Lectures 28–36: vehicles, roads, rail, waste and the future
export const LECTURES_4 = [
  {
    n: 28,
    slug: 'drivetrain',
    domain: 'Vehicles',
    era: '1900s → today',
    title: 'The Drivetrain',
    subtitle: 'Getting torque to two wheels without tearing anything apart.',
    hero: { a: 'From engine', b: 'to road.' },
    lede: 'The drivetrain is the chain of compromises between a spinning shaft and a car that must start, climb, cruise and turn — sometimes all in the same minute.',
    story: [
      { era: '1890s', head: 'Chains give way to shafts', text: 'Early cars used chains or belts; the propellor shaft, universal joint, and final drive reduced noise and maintenance. The modern layout — engine, clutch, gearbox, shaft, differential — became the template decades before the car itself was reliable.' },
      { era: '1902', head: 'The universal joint', text: 'A simple double-hinged coupling lets a rotating shaft work at an angle. It is a tiny mechanism that made suspension possible: the wheel can move while the shaft still transmits power. Nearly every car on the road relies on this ancient idea, refined.' },
      { era: '1930s', head: 'Front-wheel drive', text: 'Packaging an engine and gearbox into one unit driving the front wheels reduced weight and cost, and it improved traction in slippery conditions. It became the default for small cars worldwide, showing how consumer preference shapes mechanical layout.' },
      { era: '1980s', head: 'Electronics take command', text: 'Traction control, electronic differentials and automatic transmissions moved control decisions from metal to software. The drivetrain became a system that could sense slip and redistribute torque in milliseconds.' },
      { era: 'Now', head: 'One motor or four', text: 'Electric vehicles place motors at the axles or in the wheels, and torque vectoring becomes a per-wheel software problem. The mechanical chain shrinks; the control problem grows.' }
    ],
    thinking: {
      idea: 'Design the path from power source to contact patch, then make every joint in that path able to tolerate motion and misalignment.',
      moves: [
        { t: 'Follow the path', d: 'Engine → clutch → gearbox → shaft → differential → half-shaft → wheel. Every joint is a failure point and a design opportunity.' },
        { t: 'Allow for motion', d: 'Suspension moves the wheel; the drivetrain must transmit power anyway. Flexible joints cost energy and buy survivability.' },
        { t: 'Manage the differential', d: 'Wheels travel different distances in a turn. The differential lets them while still driving both.' }
      ],
      tradeoff: 'Fewer parts means efficiency and less to break, but less capability. Four-wheel drive adds traction, weight, and drag; the right answer depends on where the vehicle must go.',
      question: 'What is the shortest path between the engine in your car and the road?'
    },
    how: [
      { t: 'Clutch or torque converter', d: 'Connects and disconnects smoothly so an engine can idle while the wheels do not.' },
      { t: 'Gearbox', d: 'Selects the ratio matching engine speed to road speed and load.' },
      { t: 'Shafts and joints', d: 'Carry rotation across angles and distances with minimal loss.' },
      { t: 'Differential', d: 'Distributes torque to two wheels, allowing different speeds in turns.' }
    ],
    failure: { name: 'Joint and boot failures', year: 'ongoing', text: 'A split CV boot lets dirt into a joint, and a component designed for hundreds of thousands of kilometres fails within a year. Small environmental defences protect expensive mechanisms.', lesson: 'Seals and boots are cheap parts whose failure destroys expensive ones. Protection is engineering too.' },
    numbers: [
      { v: '~90%', l: 'typical drivetrain efficiency for a modern manual car' },
      { v: '2–4', l: 'number of universal joints in a rear-drive car' },
      { v: '~1 : 3.5', l: 'typical final-drive ratio' }
    ],
    today: 'The drivetrain is the best place to see how mechanical engineering is becoming controls engineering: same torque, far more intelligence about where it goes.',
    quiz: [
      { q: 'A differential exists because:', o: ['It increases power', 'Wheels in a turn travel different distances', 'It reduces weight', 'It cools the gearbox'], a: 1, why: 'It allows the outer wheel to rotate faster than the inner while driving both.' },
      { q: 'A universal joint is needed because:', o: ['Shafts must be flexible at angles', 'Engines are too powerful', 'It increases torque', 'It reduces noise only'], a: 0, why: 'It transmits rotation through an angle, letting the wheel move with suspension.' },
      { q: 'The main advantage of front-wheel drive is:', o: ['More power', 'Packaging efficiency and better traction in slippery conditions', 'Longer life', 'Better sound'], a: 1, why: 'Combining engine and transmission into one unit saves weight and space, and drives the steered wheels.' }
    ],
    guidebook: 'Lecture 28',
    model: {
      name: 'Engine to wheel',
      hint: 'Select each link in the drivetrain.',
      controls: [{ id: 'throttle', label: 'Throttle', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 29,
    slug: 'suspension-steering-braking',
    domain: 'Vehicles',
    era: '1900s → today',
    title: 'Suspension, Steering, and Braking',
    subtitle: 'The hardest part of a car is the part that happens when you are not driving straight.',
    hero: { a: 'Comfort, control,', b: 'and stopping.' },
    lede: 'Suspension keeps the wheels on the road, steering decides where they point, and brakes give the road the power to slow you down. All three are about contact, and contact is everything.',
    story: [
      { era: '1900s', head: 'From rigid to sprung', text: 'Early cars had stiff beam axles that transmitted every bump. Independent suspension let each wheel move separately, keeping the tyre pressed to the road while the body floated above it. Ride comfort and grip come from the same change.' },
      { era: '1920s', head: 'Hydraulic brakes', text: 'William Lockheed\'s hydraulic brake system transmitted force through fluid, so each wheel could be braked evenly. The car gained a stopping power that its engine had lacked for two decades — the safety system arrived after the danger.' },
      { era: '1930s', head: 'Rack and pinion', text: 'A simple gear converts rotation of the steering wheel into side-to-side motion of the wheels. Rack-and-pinion steering gave drivers direct feel of the road and became universal.' },
      { era: '1978', head: 'ABS', text: 'Anti-lock brakes sense a locking wheel and release pressure to keep it turning. A skidding wheel has less grip and no steering, so the benefit is orientation as much as distance. ABS put control back in the driver\'s hands — through a computer.' },
      { era: 'Now', head: 'Electronic everything', text: 'Electronic stability control, active suspension, and brake-by-wire make the car constantly correct itself. The mechanical system is now a sensor and an actuator for a software system — safer, but harder to feel.' }
    ],
    thinking: {
      idea: 'Grip is finite. Braking, steering, and acceleration all compete for the same tyre contact patch, so a driver who asks for two at once gets less of both.',
      moves: [
        { t: 'Respect the friction circle', d: 'A tyre can brake hard or turn hard. Combining them uses the same available grip, which is why fast cornering and hard braking is a formula for loss of control.' },
        { t: 'Keep the wheel on the ground', d: 'Suspension is a system for maintaining contact under load transfer, not just for comfort. Unsprung weight is the enemy.' },
        { t: 'Brake by transferring weight', d: 'Braking shifts load forward; that is why front brakes are larger, and why good braking starts with good suspension.' }
      ],
      tradeoff: 'A soft suspension is comfortable but rolls; a stiff one is precise but harsh. Every tuning decision is a negotiation between comfort and control, and different drivers genuinely need different answers.',
      question: 'How much distance does your car add between 30 and 60 km/h, and why does it grow so fast?'
    },
    how: [
      { t: 'Springs and dampers', d: 'Support the body and dissipate the energy of its motion.' },
      { t: 'Geometry and alignment', d: 'Camber, caster and toe decide how the tyre meets the road when loaded and turning.' },
      { t: 'Steering rack', d: 'Converts wheel rotation into the angle of the front wheels.' },
      { t: 'Brakes and ABS', d: 'Convert motion into heat, and prevent a wheel from locking and losing grip. ' }
    ],
    failure: { name: 'Brake fade', year: 'ongoing', text: 'Heavy repeated braking overheats pads and fluid, and stopping distances grow dramatically — often exactly when a driver needs them most, on a mountain descent.', lesson: 'A safety system has to work when it is hot, tired and being used constantly — not just on the first use.' },
    numbers: [
      { v: 'd ∝ v²', l: 'stopping distance grows with the square of speed' },
      { v: '×4', l: 'stopping distance at double the speed (same grip)' },
      { v: '~0.7 g', l: 'typical maximum deceleration on dry asphalt' }
    ],
    today: 'Suspension, steering and braking are now one integrated control system, and the next big change is removing the mechanical link between pedal and brake.',
    quiz: [
      { q: 'Stopping distance at double the speed becomes approximately:', o: ['Twice as long', 'Three times as long', 'Four times as long', 'Unchanged'], a: 2, why: 'Kinetic energy grows with v², so arresting it takes four times the distance.' },
      { q: 'ABS helps because:', o: ['It makes brakes stronger', 'It prevents wheel lock so steering control is retained', 'It shortens stopping distance on all surfaces', 'It cools the brakes'], a: 1, why: 'A locked wheel skids and cannot steer; ABS keeps the tyre rolling.' },
      { q: 'The friction circle describes:', o: ['Tyre wear patterns', 'The competition between braking, turning and accelerating for the same grip', 'Wheel geometry', 'Brake fluid behaviour'], a: 1, why: 'A tyre has finite grip; asking for braking and cornering together reduces both.' }
    ],
    guidebook: 'Lecture 29',
    model: {
      name: 'Grip, geometry, stopping',
      hint: 'Change speed and see the stopping distance respond.',
      controls: [{ id: 'speed', label: 'Vehicle speed', min: 10, max: 120, step: 1, value: 50, unit: 'km/h' }]
    }
  },
  {
    n: 30,
    slug: 'highway-engineering',
    domain: 'Roads',
    era: 'Roman → today',
    title: 'Highway Engineering',
    subtitle: 'A road is a layered structure designed to spread a wheel load into the ground.',
    hero: { a: 'A road is', b: 'a structure.' },
    lede: 'The pavement you drive on is a carefully built sandwich of materials, each with a different job, resting on soil that must not move.',
    story: [
      { era: '312 BCE', head: 'Rome builds a standard', text: 'Roman roads were built in four layers: a compacted sand foundation, stone base, gravel middle, and paved crown. The camber drained water away, the layers spread load, and the standards were so consistent that some roads still carry traffic. Engineering standards are why one engineer\'s work outlives one lifetime.' },
      { era: '1815', head: 'MacAdam\'s principle', text: 'John Loudon McAdam showed that a properly graded, compacted stone road without massive foundations could carry heavy loads, provided it drained. Modern "macadam" pavement is an evolution of that insight: stone, graded finer toward the surface, compacted by traffic.' },
      { era: '1854', head: 'The aluminium patent', text: 'Asphalt cement was patented as a paving material in the 19th century, and by the 1920s it was the dominant surface. Bitumen binds aggregate into a flexible pavement that deforms rather than cracks and can be milled and recycled.' },
      { era: '1956', head: 'The interstate highway system', text: 'The US federal highway act built a network of divided, limited-access motorways that reorganised cities, commerce and commuting. Highway engineering became inseparable from land-use planning — the road was a policy instrument whether designers admitted it or not.' },
      { era: 'Now', head: 'Durability, drainage, and carbon', text: 'Modern roads are designed around predicted traffic loads (ESALs), freeze–thaw cycles and drainage. Recycling milled asphalt and using warm-mix binders reduce the carbon of the largest piece of infrastructure any city owns.' }
    ],
    thinking: {
      idea: 'Loads transfer through layers, and water destroys all of them. Design the pavement as a structural sandwich with a roof.',
      moves: [
        { t: 'Design for the loads', d: 'A fully loaded truck does thousands of times the damage of a car — a 4th-power relationship makes heavy axles dominate the pavement design.' },
        { t: 'Drain the structure', d: 'A saturated subgrade loses most of its strength. Crown, shoulders and ditches protect the pavement more than thicker asphalt does.' },
        { t: 'Build the layers in order', d: 'Subgrade compaction, then base, then surface. Weakness below cannot be corrected above.' }
      ],
      tradeoff: 'Thicker asphalt lasts longer and costs more; thinner asphalt fails early and costs more in repairs. The trade is a lifecycle calculation, and roads are almost always managed on a budget cycle shorter than their design life.',
      question: 'What happens to the ground under a road when it freezes and thaws?'
    },
    how: [
      { t: 'Subgrade', d: 'The prepared soil: compacted, drained, and sometimes stabilised with lime or cement.' },
      { t: 'Base and sub-base', d: 'Crushed aggregate spreads load from the surface into the soil.' },
      { t: 'Surface course', d: 'Asphalt or concrete bears tyre wear and prevents water entry.' },
      { t: 'Drainage and geometry', d: 'Crown, cross-slope, kerbs and ditches remove water from the structure.' }
    ],
    failure: { name: 'Potholes after a freeze–thaw', year: 'every spring', text: 'Water enters a crack, freezes, expands, and breaks the asphalt surface; traffic then pries out the loose piece. A pothole is the routine consequence of a small defect plus water and repeated load.', lesson: 'Most road failures start as a crack, and every crack is a door for the real enemy.' },
    numbers: [
      { v: '4th power', l: 'approximate law relating axle load to pavement damage' },
      { v: '~80%', l: 'of the road structure that lies beneath the visible surface' },
      { v: '2.5%', l: 'typical road crown slope for drainage' }
    ],
    today: 'Road engineering is a lifecycle business: the cheap maintenance done early is worth far more than the expensive reconstruction done late.',
    quiz: [
      { q: 'A fully loaded truck damages the pavement far more than a car because damage scales with:', o: ['Speed', 'Axle load to roughly the fourth power', 'Vehicle length', 'Number of tyres'], a: 1, why: 'The classic fourth-power law means a doubling of axle load produces ~16 times the damage.' },
      { q: 'Water in the road structure is dangerous because:', o: ['It conducts electricity', 'It weakens the subgrade and expands on freezing', 'It rusts asphalt', 'It makes noise'], a: 1, why: 'Freeze–thaw and saturated soil strength loss are the main mechanisms of failure.' },
      { q: 'The purpose of road crown is to:', o: ['Improve appearance', 'Drain water to the edges', 'Speed vehicles up', 'Add strength'], a: 1, why: 'A slight camber pushes water to the shoulders, away from the structure.' }
    ],
    guidebook: 'Lecture 30',
    model: {
      name: 'Pavement layers',
      hint: 'Explode the layers and select each one to see what it carries.',
      controls: [{ id: 'explode', label: 'Separate the layers', min: 0, max: 1, step: 0.01, value: 0.2, unit: '' }]
    }
  },
  {
    n: 31,
    slug: 'traffic-engineering',
    domain: 'Roads',
    era: '1910s → today',
    title: 'Traffic Engineering',
    subtitle: 'Traffic jams are not caused by too many cars. They are caused by disagreement.',
    hero: { a: 'Making a', b: 'road behave.' },
    lede: 'Traffic engineering is the study of how vehicles behave as a fluid — and of how small rules, signs, and timings can keep that fluid from freezing.',
    story: [
      { era: '1868', head: 'The first signal', text: 'A gas-lit semaphore was installed in London outside Parliament to control horse traffic; it exploded within weeks. The idea of separating conflicting flows by time was correct and remained useful long after the hardware improved.' },
      { era: '1914', head: 'Electric signals', text: 'Cleveland installed the first electric traffic signal in 1914. As cars multiplied, traffic control moved from a police officer\'s judgement to a timed programme — standardising behaviour through infrastructure.' },
      { era: '1930s', head: 'Counting as science', text: 'Engineers began measuring volume, speed, and density, and the fundamental diagram of traffic flow appeared: capacity rises with density and then collapses. The insight that congestion is a phase change, not a simple shortage, still drives modern design.' },
      { era: '1963', head: 'Traffic modelling', text: 'Transportation planning with origin–destination models let planners forecast the effects of new roads before they were built. These models also made errors systematic, and the field has been arguing about their predictions ever since.' },
      { era: 'Now', head: 'Signals that think', text: 'Adaptive signals optimise green time in real time; congestion pricing manages demand; and micromobility has added new actors to the road. The engineering question has become a management question: how do you allocate scarce road space fairly and efficiently?' }
    ],
    thinking: {
      idea: 'Congestion is a queue problem. Manage the queue and the cause, or the jam returns as soon as a new road fills.',
      moves: [
        { t: 'Understand capacity and flow', d: 'A road carries the most vehicles at a moderate speed and density — push beyond it and throughput falls, the famous traffic collapse.' },
        { t: 'Reduce conflicts', d: 'Most delay comes from conflicting movements at intersections. Roundabouts and signal phasing exist to reduce the number of simultaneous disagreements.' },
        { t: 'Manage demand and inducement', d: 'More capacity attracts more trips. Pricing, lane management, and alternatives often beat widening.' }
      ],
      tradeoff: 'Smoother driving means higher speeds and worse consequences in crashes — the "risk compensation" effect. Separating pedestrians, cyclists and cars resolves much of the conflict but takes space from each.',
      question: 'Where does traffic back up nearest your home, and what is the actual bottleneck?'
    },
    how: [
      { t: 'Flow–density relationship', d: 'Volume peaks at a critical density, then falls as congestion builds.' },
      { t: 'Signal timing', d: 'Cycle length, splits and offsets balance queues across intersections.' },
      { t: 'Geometry and layout', d: 'Lane widths, turn radii and sight distance shape how fast and how safely people drive.' },
      { t: 'Demand management', d: 'Pricing, parking policy and public transport shift when people choose to travel.' }
    ],
    failure: { name: 'Phantom traffic jams', year: 'ongoing', text: 'A single driver braking slightly on a crowded motorway can create a wave that travels backward for kilometres, long after the original cause is gone. Stop-and-go waves are a stable behaviour of dense traffic.', lesson: 'In coupled systems, small perturbations amplify. Smooth driving behaviour can be more effective than road widening.' },
    numbers: [
      { v: '~2 s', l: 'typical headway needed for stable following' },
      { v: '~1,800 veh/h/lane', l: 'approximate maximum flow on a motorway lane' },
      { v: 'km/h', l: 'congestion spreads backwards at roughly 15–20 km/h in a jam' }
    ],
    today: 'Traffic engineering is shifting from moving cars efficiently to moving people safely and equitably — the same mathematics applied to a different objective.',
    quiz: [
      { q: 'Motorway flow collapses when:', o: ['Speed increases', 'Density passes a critical point and vehicles interact too much', 'Lanes are added', 'It rains'], a: 1, why: 'Beyond critical density, throughput falls as congestion builds.' },
      { q: 'A phantom jam is caused by:', o: ['A police checkpoint', 'A braking wave propagating backwards through dense traffic', 'Bad weather', 'Roadworks'], a: 1, why: 'Small disturbances amplify into stop-and-go waves without any incident.' },
      { q: 'Adding capacity often does not reduce congestion long-term because:', o: ['New roads are always slower', 'Additional capacity induces additional trips', 'Drivers ignore new roads', 'Traffic police interfere'], a: 1, why: 'Induced demand fills much of the new capacity.' }
    ],
    guidebook: 'Lecture 31',
    model: {
      name: 'Flow, density, collapse',
      hint: 'Push the density up and watch the flow collapse.',
      controls: [{ id: 'density', label: 'Traffic density', min: 0, max: 1, step: 0.01, value: 0.4, unit: '' }]
    }
  },
  {
    n: 32,
    slug: 'everyday-bridges',
    domain: 'Roads',
    era: 'Antiquity → today',
    title: 'Everyday Bridges',
    subtitle: 'Everything a bridge carries ends up as compression in an arch or tension in a cable.',
    hero: { a: 'Getting to', b: 'the other side.' },
    lede: 'Bridges are the clearest display of structural thinking there is: the forces are visible in the shape, if you know what to look for.',
    story: [
      { era: 'Antiquity', head: 'The arch, discovered by patience', text: 'The Roman arch and the Perso-Roman pointed arch carry load in compression, which stone is good at. Roman builders used semicircular forms; later builders discovered that a pointed arch scatters thrust at steep or shallow angles, allowing taller, lighter structures.' },
      { era: '1779', head: 'Iron crosses a river', text: 'The Iron Bridge at Coalbrookdale used cast iron arches, the first bridge of its kind. Iron replaced stone in compression but was brittle in tension — a limitation the following century learned through disasters.' },
      { era: '1855', head: 'Aluminium was a luxury, not a material', text: 'The first aluminium bars were displayed next to the crown jewels in Paris. As production scaled, it became the material of choice for aerospace and lightweight structures — a reminder that a material becomes revolutionary only when its supply becomes ordinary.' },
      { era: '1893', head: 'The Rialto and the truss', text: 'Steel trusses and cantilever bridges covered enormous spans with relatively light material. The truss is a structure that turned every member into either pure tension or pure compression, making analysis — and economy — possible.' },
      { era: '1998 → now', head: 'Akashi and the long span', text: 'Akashi Kaikyō in Japan spans 1,991 m between towers, exploiting suspension cables in tension and the deck in bending. Modern cable-stayed bridges choose a different balance and are often cheaper at moderate spans. Both are answers to the same question: how do you cross without touching the water?' }
    ],
    thinking: {
      idea: 'Identify whether each member is in tension or compression, and the bridge explains itself.',
      moves: [
        { t: 'Trace the thrust', d: 'Arch: compression curving into the abutments. Suspension: tension in the cables. Beam: bending. Every form routes force somewhere.' },
        { t: 'Load in the worst place', d: 'A designer moves the live load to every possible position to find the extreme effect. The bridge must be strong enough for the worst arrangement, not the average.' },
        { t: 'Design the abutments', d: 'The bridge is half the riverbank. Thrust must be taken by ground that can carry it, or the bridge will move.' }
      ],
      tradeoff: 'Longer spans cost super-linearly, and each metre added changes the structure type that is economical. The choice among arch, truss, suspension and cable-stayed is an economic question with structural consequences.',
      question: 'Which members of the nearest bridge are in tension, and which in compression?'
    },
    how: [
      { t: 'Arch', d: 'Compression in a curved line, thrusting outwards at the supports.' },
      { t: 'Beam and truss', d: 'Bending in beams; trusses convert bending into axial tension and compression.' },
      { t: 'Suspension', d: 'Main cables in tension hang the deck from towers into anchorages.' },
      { t: 'Cable-stayed', d: 'Straight cables from towers support the deck directly — a lighter, stiffer variant.' }
    ],
    failure: { name: 'Tacoma Narrows', year: '1940', text: 'A slender suspension bridge responded to a moderate wind with a twisting oscillation that grew until the deck tore apart. Designers had considered static wind load but not the dynamics of the structure in motion.', lesson: 'Some systems must be designed for behaviour, not just for load. Mass, stiffness and damping are all part of strength.' },
    numbers: [
      { v: '1,991 m', l: 'longest main span of any bridge (Akashi Kaikyō)' },
      { v: '~10 : 1', l: 'typical span-to-depth ratio for an efficient steel box girder' },
      { v: '19 min', l: 'time it took the Tacoma Narrows bridge to partially collapse in 1940' }
    ],
    today: 'Most bridges you cross are modest beam or slab structures — ordinary engineering doing an extraordinary task without any celebration.',
    quiz: [
      { q: 'In a suspension bridge, the main cables are in:', o: ['Compression', 'Tension', 'Bending', 'Torsion'], a: 1, why: 'The deck hangs from cables that pull on the towers and anchorages.' },
      { q: 'An arch bridge needs strong abutments because:', o: ['The deck is heavy', 'The arch develops an outward thrust at its supports', 'Cables pull inwards', 'Concrete is weak'], a: 1, why: 'The arch converts vertical load into inclined compressive thrust that pushes the supports apart.' },
      { q: 'Tacoma Narrows failed because:', o: ['It was overloaded with traffic', 'Wind-induced oscillation was not considered in the design', 'The cables were too thick', 'The concrete was poor'], a: 1, why: 'Aerodynamic flutter amplified in a flexible, lightly damped deck.' }
    ],
    guidebook: 'Lecture 32',
    model: {
      name: 'Load path across a span',
      hint: 'Move the load and see which members change state.',
      controls: [{ id: 'position', label: 'Load position', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 33,
    slug: 'tunnel-engineering',
    domain: 'Roads',
    era: 'Roman → today',
    title: 'Tunnel Engineering',
    subtitle: 'Digging a hole that stays open is the oldest definition of geotechnical engineering.',
    hero: { a: 'Making a hole', b: 'that holds.' },
    lede: 'A tunnel is a negotiation with rock and soil: you can support it, you can let it support itself, or you can freeze it, and each choice has a cost.',
    story: [
      { era: 'Roman', head: 'Fire and water', text: 'Roman engineers drove tunnels by heating rock and quenching it with water to crack it, then cutting with hand tools. They used surveying shafts to keep a long tunnel aligned from both ends — an extraordinary coordination feat without modern instruments.' },
      { era: '1825', head: 'Brunel and the shield', text: 'Marc Brunel\'s tunnelling shield supported the face while workers excavated behind it and lined the tunnel. The shield is the ancestor of every modern tunnel boring machine: support the ground, then replace it with something permanent.' },
      { era: '1863', head: 'London\'s Underground', text: 'The Metropolitan Railway opened the first underground passenger line in London, built by cut-and-cover. Shallow tunnels are cheap to dig and expensive to reach; deep tunnels cost more but avoid the city above.' },
      { era: '1950s', head: 'The New Austrian Tunnelling Method', text: 'Engineers learned to measure the ground\'s response and let it deform in a controlled way before applying lining. The rock becomes part of the structure — a shift from fighting the ground to negotiating with it.' },
      { era: 'Now', head: 'Machines and monitoring', text: 'Tunnel boring machines up to 17 m in diameter line as they go, while instrumentation tracks settlement above. The engineering has moved from strength to control: the art is now predicting and limiting movement.' }
    ],
    thinking: {
      idea: 'Ground is a structure that is already carrying load. A tunnel changes its stress state, so design is about releasing and redistributing, not just resisting.',
      moves: [
        { t: 'Understand the ground', d: 'Rock, clay, sand and water behave differently. Site investigation is the cheapest part of a tunnel project and the most decisive.' },
        { t: 'Control deformation', d: 'Measure movement and apply support in the right order. Too stiff too early can be as bad as too little.' },
        { t: 'Plan for the surface', d: 'Settlement above is a design constraint: buildings, pipes and roads do not appreciate the ground moving beneath them.' }
      ],
      tradeoff: 'A shallow tunnel is cheap to build and disruptive to the city; a deep tunnel is expensive to build and disruptive to the ground. The choice is a trade between construction cost and urban disruption.',
      question: 'What keeps the roof of a tunnel from falling in?'
    },
    how: [
      { t: 'Cut and cover', d: 'Dig a trench, build the structure, cover it: cheap and shallow.' },
      { t: 'Boring and shield', d: 'A machine excavates while a segmental lining is erected behind it.' },
      { t: 'Ground support', d: 'Shotcrete, rock bolts and steel ribs stabilise the excavation as it advances.' },
      { t: 'Ventilation', d: 'Moving air, heat and smoke out of a long closed space is a permanent design problem.' }
    ],
    failure: { name: 'The Gotthard Base Tunnel and risk', year: '1990s–2016', text: 'The world\'s longest rail tunnel took 17 years and required predictive geology to avoid catastrophic flooding from unexpected water-bearing faults. Even careful investigation meets surprises in deep rock.', lesson: 'In geotechnical work, the largest cost is uncertainty, and the best strategy is to keep the design flexible enough to absorb surprises.' },
    numbers: [
      { v: '57 km', l: 'length of the Gotthard Base Tunnel' },
      { v: '~17 m', l: 'diameter of the largest tunnel boring machines' },
      { v: '10 mm', l: 'typical allowable surface settlement above an urban tunnel' }
    ],
    today: 'Tunnels are how cities keep growing without taking surface space away: metro lines, road bypasses and utilities all go underground, at a price paid in capital and risk.',
    quiz: [
      { q: 'A tunnelling shield exists to:', o: ['Cut rock faster', 'Support the ground at the face while excavation and lining proceed', 'Ventilate the tunnel', 'Pump water out'], a: 1, why: 'Supporting the face is the central problem; the lining then takes over permanently.' },
      { q: 'Cut-and-cover is best suited to:', o: ['Deep rock tunnels', 'Shallow tunnels where surface disruption is acceptable', 'Underwater crossings', 'Mountain passes'], a: 1, why: 'It is cheap at shallow depth but requires digging up the surface.' },
      { q: 'Modern tunnelling measures surface settlement because:', o: ['It changes the tunnel lining', 'Movement above can damage buildings and utilities', 'It affects ventilation', 'It is required for billing'], a: 1, why: 'Ground movement propagates to the surface and is a primary design constraint in cities.' }
    ],
    guidebook: 'Lecture 33',
    model: {
      name: 'Excavate and support',
      hint: 'Advance the face and watch the support follow.',
      controls: [{ id: 'advance', label: 'Face position', min: 0, max: 1, step: 0.01, value: 0.35, unit: '' }]
    }
  },
  {
    n: 34,
    slug: 'the-railroad',
    domain: 'Roads',
    era: '1830 → today',
    title: 'The Railroad',
    subtitle: 'Two steel rails and a flanged wheel: the most efficient way to move weight on land.',
    hero: { a: 'Steel on', b: 'steel.' },
    lede: 'Rail is the original default-standard technology: an invention so much better than the alternatives that its dimensions are still governed by a gauge chosen by nineteenth-century engineers.',
    story: [
      { era: '1804', head: 'Trevithick\'s locomotive', text: 'Richard Trevithick put a steam engine on rails in Wales. The crucial combination — a steam engine and a smooth rail — had not existed before, and its efficiency came from a simple fact: steel wheels on steel rails have very low rolling resistance.' },
      { era: '1830', head: 'Liverpool and Manchester', text: 'The first modern railway for passengers and freight, opened in 1830, set the template: a fixed route, a timetable, and a public service. Railways also created a need for a common national time — standard time zones were established partly to make timetables possible.' },
      { era: '1846', head: 'The gauge war', text: 'Britain had 1,435 mm standard gauge and Brunel\'s 2,140 mm wide gauge, and the mismatch wasted enormous effort at every junction. The Gauge Act of 1846 settled on standard gauge, the first great lesson in network standardisation.' },
      { era: '1869', head: 'The transcontinental', text: 'The United States completed a rail line across the continent, collapsing a journey of months into days. Railroads reorganised land, cities, and commerce — and invented the modern corporation to manage their complexity.' },
      { era: '1964', head: 'The Shinkansen', text: 'Japan\'s high-speed line opened with a dedicated right-of-way and a safety culture. Speed came not from faster trains alone but from eliminating level crossings and conflicts. Even electrification and signalling did more for speed than raw power.' }
    ],
    thinking: {
      idea: 'Rail wins because friction is low; its weakness is that it is fixed. Design the network, not the vehicle.',
      moves: [
        { t: 'Minimise resistance', d: 'Steel-on-steel rolling resistance is ~10× better than rubber on asphalt. That is why rail can move tonnes with a fraction of the energy.' },
        { t: 'Standardise the interface', d: 'Gauge, couplers, brakes, and signalling must be identical across the network or the whole advantage is lost at junctions.' },
        { t: 'Separate incompatible traffic', d: 'Conflicts between freight and high-speed passenger services are resolved with dedicated tracks and timetables — grade separation at the scale of a country.' }
      ],
      tradeoff: 'A dedicated high-speed network is extremely fast and expensive; operating on existing rails is cheap but constrained by curvature, junctions and freight traffic. The choice determines what "high-speed" can even mean.',
      question: 'Why is a train so much more energy-efficient than a lorry carrying the same weight?'
    },
    how: [
      { t: 'Rail and wheel', d: 'Steel on steel has very low rolling resistance and high load capacity.' },
      { t: 'Track and sleeper', d: 'Distributes load into ballast and subgrade and holds the gauge constant.' },
      { t: 'Signalling and control', d: 'Blocks and, increasingly, moving blocks keep trains separated safely.' },
      { t: 'Traction and power', d: 'Diesel or electric locomotives convert fuel into pulling force at the rail.' }
    ],
    failure: { name: 'The gauge mismatch at the Battle of the Gauges', year: '1846', text: 'Incompatible gauges meant goods had to be unloaded and reloaded wherever the two networks met, destroying the economics of through traffic. Standardisation was an engineering requirement dressed up as a political debate.', lesson: 'In a network, the standard is the real technology. Every stakeholder\'s local optimisation can destroy the whole system\'s value.' },
    numbers: [
      { v: '1,435 mm', l: 'standard gauge, chosen because several early lines happened to use it' },
      { v: '~10×', l: 'lower rolling resistance than rubber tyres on road' },
      { v: '320 km/h', l: 'typical maximum speed on modern high-speed lines' }
    ],
    today: 'Rail is being revalued for exactly the reasons it was once displaced: it moves a lot of weight with very little energy and very little land.',
    quiz: [
      { q: 'Rail is energy efficient mainly because:', o: ['Trains are heavy', 'Steel wheels on steel rails have very low rolling resistance', 'Engines are larger', 'Tracks are flat'], a: 1, why: 'Low friction means less energy wasted in motion.' },
      { q: 'The Gauge Act of 1846 mattered because:', o: ['It set train speeds', 'Incompatible track gauges prevented through traffic and standardisation saved the network', 'It banned steam engines', 'It standardised tickets'], a: 1, why: 'A common gauge allowed rolling stock and freight to move across all lines.' },
      { q: 'High-speed rail requires dedicated track mainly because:', o: ['Existing trains are too slow', 'Mixing speeds, crossings and freight makes high speed unsafe', 'Diesel is banned', 'Track must be curved'], a: 1, why: 'Separation from conflicts is what makes sustained high speed possible.' }
    ],
    guidebook: 'Lecture 34',
    model: {
      name: 'Wheel, track, signal',
      hint: 'Select track components and see how load reaches the ground.',
      controls: [{ id: 'speed', label: 'Train speed', min: 0, max: 1, step: 0.01, value: 0.4, unit: '' }]
    }
  },
  {
    n: 35,
    slug: 'solid-waste-recycling',
    domain: 'Systems',
    era: '1950s → today',
    title: 'Solid Waste Disposal and Recycling',
    subtitle: 'Your bin has an engineering history, and the last recycler has a design problem.',
    hero: { a: 'The end of', b: 'the pipe.' },
    lede: 'Waste is the clearest test of a system: whatever you did not design for eventually arrives anyway, somewhere, and must be dealt with.',
    story: [
      { era: '1920s', head: 'Sanitary landfill', text: 'Dumping waste into holes was old; sealing it against water and gas was new. Modern landfills are engineered vessels with clay liners, leachate collection, and gas extraction, monitored for decades after closing.' },
      { era: '1937', head: 'Fresno, California', text: 'Fresno introduced the first city-wide curbside garbage collection with separate containers, formalising the idea that households are the beginning of a system rather than the end of a responsibility.' },
      { era: '1970s', head: 'Recycling becomes policy', text: 'The first Earth Day and oil shocks turned recycling from a niche pursuit into municipal policy. Bottle bills, curbside programmes, and materials recovery facilities industrialised sorting, and commodity prices determined whether the results were recycled or simply stored.' },
      { era: '1991', head: 'The German packaging ordinance', text: 'Germany required producers to take back packaging and set up the Green Dot system; the resulting collection stream exposed how much of household waste was packaging. This shifted the design question upstream: who should design a package with a waste stream in mind?' },
      { era: 'Now', head: 'The recycling crisis', text: 'China\'s 2018 restrictions on imported recyclables collapsed global commodity markets and forced municipalities to consider what they were actually collecting. Modern practice focuses on contamination, material standards, and designing products that will actually be recycled.' }
    ],
    thinking: {
      idea: 'Design for the last step. Everything you make will eventually be a material in someone else\'s process, or a liability in someone else\'s ground.',
      moves: [
        { t: 'Follow the material', d: 'A bottle\'s journey — collection, sorting, re-processing, re-manufacture — has a cost and a loss at every step. Knowing them tells you if recycling makes sense.' },
        { t: 'Reduce contamination', d: 'Mixed material is waste; sorted material is a commodity. Most recycling programmes fail on contamination, not on logistics.' },
        { t: 'Design for disassembly', d: 'Products assembled permanently become landfill by default. Fasteners, material choice, and labels are recycling policy by other means.' }
      ],
      tradeoff: 'Recycling is better than landfill but costs energy, water, and logistics. A reusable container may beat it, if the container survives enough cycles — and that is a measurable number, not a slogan.',
      question: 'What is the actual destination of each item in your bin, and who pays for the last step?'
    },
    how: [
      { t: 'Collection', d: 'Gathering material, itself often the largest cost and the most visible service.' },
      { t: 'Sorting', d: 'MRFs use screens, magnets, eddy currents and optical sorters to separate materials at speed.' },
      { t: 'Reprocessing', d: 'Washing, shredding, and pelletising turn material back into feedstock.' },
      { t: 'Disposal and energy recovery', d: 'Landfill with gas capture, or incineration with energy recovery for what cannot be recycled.' }
    ],
    failure: { name: 'The recycling symbolism problem', year: '2018 onward', text: 'Chasing collection rates created contaminated bales with poor value; a low-cost recycling alternative became an exported problem rather than a processed material.', lesson: 'A measure that is easy to report — how much was collected — is not the same as the outcome, which is how much was actually turned into something new.' },
    numbers: [
      { v: '~2 billion t', l: 'municipal solid waste generated globally each year' },
      { v: '~15–25%', l: 'typical contamination rate in single-stream recycling' },
      { v: '30 yr', l: 'typical period a modern landfill must be monitored for safety' }
    ],
    today: 'Waste is where engineering meets circular economics: the better question is not what to do with the bin, but why the product was made that way.',
    quiz: [
      { q: 'Modern sanitary landfills are engineered to:', o: ['Look tidy', 'Contain leachate and capture gas beneath protective liners', 'Compress waste quickly', 'Allow rain to enter'], a: 1, why: 'Liners, collection, and gas extraction protect groundwater and air after the fill closes.' },
      { q: 'Contamination in recycling matters because:', o: ['It looks messy', 'Mixed material has no commodity value and can ruin a bale', 'It adds weight', 'It slows collection'], a: 1, why: 'Recyclers sell materials to strict specifications; contamination turns a resource into waste.' },
      { q: 'Design for disassembly means:', o: ['Making products last longer', 'Designing so components and materials can be separated for recycling', 'Making products cheaper', 'Using one material only'], a: 1, why: 'Permanent assembly makes repair and recycling impossible by default.' }
    ],
    guidebook: 'Lecture 35',
    model: {
      name: 'The material path',
      hint: 'Sort the stream and watch what becomes a commodity.',
      controls: [{ id: 'mix', label: 'Stream mix', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 36,
    slug: 'engineering-for-sustainability',
    domain: 'Systems',
    era: '1970s → today',
    title: 'The Future: Engineering for Sustainability',
    subtitle: 'The last lecture is the oldest question: how do you design a system that can go on.',
    hero: { a: 'Design for', b: 'the long run.' },
    lede: 'Every system in this course has a lifetime, a maintenance bill, and an environmental footprint. Sustainability is the discipline of making those visible at design time.',
    story: [
      { era: '1880s', head: 'The cost of externalities', text: 'As industry scaled, pollution became a visible, measurable burden that no ledger recorded. Early sanitary reform showed that ignoring environmental cost does not eliminate it; it moves it into health statistics.' },
      { era: '1969', head: 'Life-cycle assessment', text: 'The first formal energy and material accounting for products appeared in the late 1960s. It allowed designers to see that the largest impacts often occur upstream — in extraction and manufacturing — rather than while a product is in use.' },
      { era: '1987', head: 'Brundtland and the definition', text: 'The UN defined sustainable development as meeting present needs without compromising the ability of future generations to meet theirs. It was a definition designed to allow trade-offs and it made engineers responsible for time as well as space.' },
      { era: '1997 → 2015', head: 'Climate becomes an engineering constraint', text: 'The Kyoto Protocol set targets; the Paris Agreement set a framework. Emissions intensity, energy return on investment, and embodied carbon became design parameters on the same drawings as cost and strength.' },
      { era: 'Now', head: 'Resilience and adaptation', text: 'Design now accounts for what is coming: higher heat, more intense storms, and ageing infrastructure. A sustainable system must also be robust — able to keep its essential functions when stressed.' }
    ],
    thinking: {
      idea: 'Optimise for the whole life, not the first cost. Then ask whether the system can still function when one part goes badly wrong.',
      moves: [
        { t: 'Account for the whole life', d: 'Extraction, manufacture, use, maintenance, end of life. Most of the impact hides in stages outside the customer\'s view.' },
        { t: 'Reduce the load before greening the supply', d: 'A smaller demand is easier to supply cleanly than a large one, and it is usually cheaper too.' },
        { t: 'Design for resilience', d: 'Redundancy, flexibility and graceful degradation are sustainability measures too: a system that fails catastrophically discards all its embodied energy at once.' }
      ],
      tradeoff: 'Every metric you optimise is a metric you might degrade elsewhere. Carbon, cost, water, land, health and equity interact; good engineering makes the trade-offs visible rather than hiding them in a single number.',
      question: 'Which system in this course is the biggest hidden environmental cost in your own life?'
    },
    how: [
      { t: 'Measure the whole life', d: 'Life-cycle assessment turns materials and energy into comparable impact numbers.' },
      { t: 'Design for maintenance', d: 'Access, standardisation and documentation keep infrastructure alive far past its warranty.' },
      { t: 'Close the loops', d: 'Reusing water, heat, and materials is more effective than making new supplies cheaper.' },
      { t: 'Build resilience', d: 'Design the failure modes so that the essential functions survive the worst plausible event.' }
    ],
    failure: { name: 'The 2021 Texas grid and adaptation', year: '2021', text: 'A grid optimised for average conditions failed catastrophically in an extreme event. Sustainability without resilience is a fair-weather plan.', lesson: 'Systems designed only for the good case do not stay sustainable long. Robustness is part of the environmental argument.' },
    numbers: [
      { v: '1969', l: 'first formal life-cycle accounting of consumer products' },
      { v: '~40%', l: 'of global energy used by buildings across the world' },
      { v: '100 yr +', l: 'typical design horizon for climate adaptation decisions' }
    ],
    today: 'The engineer\'s last duty is the oldest one: leave the system better than you found it, and design so that the people who follow can repair what you made.',
    quiz: [
      { q: 'Life-cycle assessment matters because:', o: ['It measures only use-phase energy', 'It accounts for impacts from extraction through disposal', 'It lowers costs', 'It measures aesthetics'], a: 1, why: 'Most impacts occur upstream in materials and manufacturing, not in the showroom.' },
      { q: 'Sustainability without resilience fails because:', o: ['Renewables are unreliable', 'Optimising for the average condition leaves systems unable to handle extremes', 'Costs rise', 'Regulations change'], a: 1, why: 'A system that fails catastrophically loses all its embodied investment.' },
      { q: 'The strongest first step in sustainable design is usually:', o: ['Buying carbon offsets', 'Reducing demand before supplying it cleanly', 'Adding more equipment', 'Replacing all materials'], a: 1, why: 'Avoided demand is cheaper and lower-impact than any source of supply.' }
    ],
    guidebook: 'Lecture 36',
    model: {
      name: 'Whole-life accounting',
      hint: 'Compare two designs across their whole lifetime.',
      controls: [{ id: 'life', label: 'Design life', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  }
];

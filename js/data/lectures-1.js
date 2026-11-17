// Lectures 1–9: the built world (structure, envelope, water)
export const LECTURES_1 = [
  {
    n: 1,
    slug: 'engineering-in-your-world',
    domain: 'Foundations',
    era: '3000 BCE → today',
    title: 'Engineering and Technology in Your World',
    subtitle: 'Every object on your kitchen table is a fossil of somebody\'s decision.',
    hero: { a: 'The extraordinary', b: 'in the ordinary.' },
    lede: 'Before a single formula, engineers ask a simpler question: what is this thing for, and who will it fail? This lecture is the frame the other thirty-five hang on.',
    story: [
      { era: 'c. 2500 BCE', head: 'The first engineer was a water manager', text: 'In Mesopotamia, the people we would now call engineers were the ones who could move water uphill, keep it out of a city, and get it to a field on time. Canals, levees, and the qanat tunnels of Persia were projects of pure coordination: thousands of people, one gradient, one schedule. Engineering was born not from genius but from the need to make a shared system reliable.' },
      { era: '25 BCE', head: 'Vitruvius writes the job description', text: 'Marcus Vitruvius Pollio, a Roman military engineer, set down the three tests a building must pass: firmitas, utilitas, venustas — it must stand up, do its job, and be worth looking at. Two thousand years later, that triad is still the shortest honest summary of design. Every trade-off in this course lives inside it.' },
      { era: '1712 → 1876', head: 'Steam, and the birth of the disciplines', text: 'Newcomen\'s engine pumped water out of mines in 1712; Watt made it efficient; railways and telegraphs followed. As the systems grew, knowledge split into specialties — civil, mechanical, electrical, chemical — because no single person could hold a power grid and a boiler in the same head. Specialties were a coping strategy, not a destination.' },
      { era: '1900s', head: 'Technology is not applied science', text: 'The tidy story says science discovers, engineering applies. History is messier: the steam engine worked for seventy years before thermodynamics could explain why. Often the artifact comes first and the theory arrives later to explain it. Engineers work in that gap, with models good enough to build from, not perfect enough to stop arguing about.' },
      { era: 'Now', head: 'The systems are invisible', text: 'You cannot see the grid voltage in your wall, the load path in your floor, or the packet route of this sentence. The modern engineer\'s hardest task is not calculation but legibility: making an invisible system understandable enough that the people depending on it can make good decisions about it.' }
    ],
    thinking: {
      idea: 'Treat every object as the answer to a question you did not hear asked.',
      moves: [
        { t: 'Define the function', d: 'State what the thing must do before admiring how it does it. "Keep rain out of the wall" is the function; vinyl siding is one answer among many.' },
        { t: 'Find the constraints', d: 'Cost, weight, code, climate, and time are the real geometry of any design. Constraints are not obstacles to creativity; they are the shape of the problem.' },
        { t: 'Follow the load, the flow, or the signal', d: 'Almost every engineered system is one of three things in disguise: something carrying force, something carrying matter, or something carrying information. Pick the right thread and pull.' }
      ],
      tradeoff: 'Every gain has a matching cost, and the cost is often hidden in a different place than the gain: cheap housing that is expensive to heat, fast cars that need long braking distances, strong walls that trap moisture.',
      question: 'What would this object look like if the person who uses it — not the person who sells it — had designed it?'
    },
    how: [
      { t: 'Function', d: 'What the system must accomplish, stated without naming a solution.' },
      { t: 'Form', d: 'The physical arrangement chosen to deliver that function.' },
      { t: 'Behaviour', d: 'How form responds to load, weather, use, and time.' },
      { t: 'Failure', d: 'The mode the designer most fears, and the margin kept against it.' }
    ],
    failure: { name: 'The Hyatt Regency walkway collapse', year: '1981', text: 'Two suspended walkways in Kansas City collapsed because a shop-drawing change doubled the load on a single connection — a change no one re-checked as a system. 114 people died.', lesson: 'A system is only as strong as the communication between the people who change it.' },
    numbers: [
      { v: '3', l: 'tests of a design: firmitas, utilitas, venustas' },
      { v: '1 : 3', l: 'rule of thumb for prototype-to-product cost of a late fix' },
      { v: '36', l: 'everyday systems in this course, from a stud wall to a satellite' }
    ],
    today: 'Read the room you are sitting in as a system: structure, envelope, water, power, air, information. Each has a supplier, a code, a failure mode, and a history you have never been told.',
    quiz: [
      { q: 'Vitruvius\'s three tests are firmitas, utilitas and venustas. Which modern phrase best matches utilitas?', o: ['It must stand up', 'It must do its job', 'It must be beautiful', 'It must be cheap'], a: 1, why: 'Utilitas is usefulness — the function the artefact exists to serve.' },
      { q: 'Why did the steam engine come before the science of thermodynamics?', o: ['Engineers refused to do science', 'Working artefacts often precede the theory that explains them', 'Thermodynamics was banned', 'Steam was discovered first'], a: 1, why: 'Practice often runs ahead of theory; engineering frequently generalises from things that already work.' },
      { q: 'The Hyatt Regency collapse is used here to show that:', o: ['Steel is unreliable', 'A change made to one part must be re-checked against the whole system', 'Walkways should never be suspended', 'Codes are unnecessary'], a: 1, why: 'The redesign was locally reasonable and globally fatal — the essence of a systems failure.' }
    ],
    guidebook: 'Lecture 1',
    model: {
      name: 'The everyday world, as a system',
      hint: 'Drag to orbit. Select any layer to see what it carries.',
      controls: [{ id: 'orbit', label: 'Rotate the world', min: 0, max: 1, step: 0.01, value: 0.3, unit: '' }]
    }
  },
  {
    n: 2,
    slug: 'house-as-a-system',
    domain: 'The built world',
    era: '1830s → today',
    title: 'Your House as an Engineered System',
    subtitle: 'Six systems, one box, and a century of arguing about the order of assembly.',
    hero: { a: 'One house.', b: 'A hundred decisions.' },
    lede: 'A house is not a product but a negotiation between structure, envelope, water, power, air, and the ground it sits on. Change one and you change the others.',
    story: [
      { era: 'Prehistory', head: 'Shelter as climate control', text: 'The first houses were not architecture; they were thermal machines. Thick walls in hot dry climates delayed the day\'s heat until night; steep roofs shed snow; raised floors kept out damp and animals. Long before anyone drew a plan, builders were tuning a building\'s response to weather.' },
      { era: '1833', head: 'Chicago invents the cheap house', text: 'In the muddy, timber-rich Midwest, builders replaced heavy timber frames with a lattice of small, nailed boards — the balloon frame. A house that once took a crew of skilled joiners could now be built by a few carpenters with saws and nails. The modern house became a mass-produced object, and mass production created a hundred new interfaces to get wrong.' },
      { era: '1900s', head: 'The systems move in', text: 'Running water, gas lighting, electricity, central heating, telephones, and then air conditioning each arrived as a separate trade with its own pipes and its own hole in the wall. Every system wanted the same few inches: the space between the studs, above the ceiling, below the floor. The house became a congested city of infrastructure nobody had planned.' },
      { era: '1973', head: 'The oil shock makes the walls matter', text: 'When fuel prices tripled, the envelope stopped being decoration and became machinery. Insulation, air sealing, and windows became measurable performance. A new profession — building science — appeared to study the house as a coupled thermal, moisture and air system rather than as a stack of trades.' },
      { era: 'Today', head: 'The house as a small grid', text: 'A modern house generates, stores, and schedules energy. It talks to the utility, waters its own garden from its roof, and ventilates on a sensor. Its weakest point is no longer any single system but the seams between them — which is exactly where engineers now spend their attention.' }
    ],
    thinking: {
      idea: 'Design at the interfaces. That is where systems either cooperate or quietly destroy each other.',
      moves: [
        { t: 'Draw the system boundary', d: 'Decide what is inside your model of "the house" and what is an external input: sun, rain, grid, sewer, people. Most confusion comes from a boundary in the wrong place.' },
        { t: 'Look for coupling', d: 'Ask of any change: what else does this touch? Adding insulation without air sealing can make a wall colder and wetter. Coupling is the rule, not the exception.' },
        { t: 'Sequence the trades', d: 'The order of assembly determines what can be inspected, repaired, and replaced later. A pipe buried before inspection is a future demolition.' }
      ],
      tradeoff: 'Tight houses save energy but need mechanical ventilation; ventilated houses are forgiving but leak money. The answer is not more of one — it is a deliberate balance with a sensor on it.',
      question: 'If you had to make one change to your home to improve it for the next thirty years, which system would you touch, and what would it break?'
    },
    how: [
      { t: 'Structure', d: 'Carries gravity and wind from roof to foundation.' },
      { t: 'Envelope', d: 'Separates inside from outside: heat, air, and moisture.' },
      { t: 'Water', d: 'Brings clean supply in, takes waste out, keeps rain away.' },
      { t: 'Power, air, data', d: 'Energy, comfort, and information, each with its own network.' }
    ],
    failure: { name: 'The sealed-up 1980s house', year: '1980s', text: 'Energy-efficient homes were built airtight without mechanical ventilation. Indoor humidity rose, mould spread inside walls, and some occupants developed chronic respiratory problems.', lesson: 'Fixing one system without designing its replacement creates a new failure with better marketing.' },
    numbers: [
      { v: '6', l: 'interacting systems in an ordinary house' },
      { v: '~40%', l: 'share of household energy that goes to heating and cooling in a typical home' },
      { v: '50 yr', l: 'typical design life of the parts you will never see again' }
    ],
    today: 'The house is the most accessible engineered system you own: you can watch its structure, follow its pipes, and hear its failures. It is the best laboratory you will ever be given.',
    quiz: [
      { q: 'The balloon frame mattered because it:', o: ['Made houses fireproof', 'Let unskilled labour build houses quickly from small nailed boards', 'Added insulation', 'Removed the need for foundations'], a: 1, why: 'Mass-produced light framing turned housing into a fast, cheap, repeatable product.' },
      { q: 'Adding insulation without addressing air leakage can cause:', o: ['Nothing at all', 'A colder, wetter wall assembly', 'Stronger structure', 'Better ventilation'], a: 1, why: 'Insulation changes where the dew point falls; warm moist air leaking into a cold wall condenses there.' },
      { q: 'The main lesson of the 1980s airtight-house problem is that:', o: ['Energy efficiency is a bad idea', 'Every fix needs its own designed replacement behaviour', 'Ventilation is optional', 'Humidity is harmless'], a: 1, why: 'Sealing was right, but the coupled need — ventilation — was left undesigned.' }
    ],
    guidebook: 'Lecture 2',
    model: {
      name: 'The house, exploded',
      hint: 'Select a layer to isolate it. Drag the slider to separate the assemblies.',
      controls: [{ id: 'explode', label: 'Separate the layers', min: 0, max: 1, step: 0.01, value: 0.15, unit: '' }]
    }
  },
  {
    n: 3,
    slug: 'three-structural-systems',
    domain: 'The built world',
    era: 'Antiquity → 1900s',
    title: 'Three Structural Systems for Load Bearing',
    subtitle: 'Stone stacks, timber frames, and the surprising strength of a triangle.',
    hero: { a: 'How a building', b: 'stays up.' },
    lede: 'Every structure answers one question: how does the weight get to the ground? There are only a handful of honest answers, and three of them built the world.',
    story: [
      { era: '3000 BCE', head: 'Stack it heavy', text: 'Earthquake country teaches the first structural lesson: use what the land gives you. In the Andes, mortarless stone walls of fitted blocks could shrug and settle without cracking; in Japan, timber frames could sway and be re-pegged. Materials are never neutral choices; they carry a theory of how the ground behaves.' },
      { era: 'Antiquity', head: 'Bearing walls and the compression trade', text: 'Masonry does one thing beautifully: it resists being squeezed. So buildings stacked mass until gravity did the work. The cost is that a bearing wall cannot be opened freely — every window is a load removed from the path — and that heavy walls are slow, expensive, and vulnerable to sideways forces.' },
      { era: '1830s', head: 'The skeleton arrives', text: 'Light timber frames moved the load into a few slender members, leaving the rest of the wall free to be just a skin. Balloon framing nailed continuous studs from sill to eave; platform framing broke the wall into storey-by-storey platforms that a small crew could handle. Suddenly the wall\'s job split in two: carry load, or keep weather out. Splitting jobs is the oldest trick in engineering.' },
      { era: '1885', head: 'Steel and the curtain wall', text: 'The Home Insurance Building in Chicago used a metal frame to carry floors, letting the facade become a curtain rather than a support. Buildings could now be tall, thin, and full of light. The trade: a single rigid frame must resist wind with bracing and connections that nobody can see and everyone depends on.' },
      { era: 'Now', head: 'Engineered wood returns', text: 'Cross-laminated timber, glued laminated beams, and mass-timber panels carry loads as well as steel at a fraction of the carbon cost — provided the detailing keeps moisture out for fifty years. The oldest materials keep returning in new arrangements.' }
    ],
    thinking: {
      idea: 'Follow the load path. If you can trace every kilogram from roof to soil without a gap, the structure is honest.',
      moves: [
        { t: 'Draw the path', d: 'Roof → ridge → rafter → wall or post → beam → foundation → soil. Any member not on a path is decoration; any gap is a collapse waiting for a permit.' },
        { t: 'Separate the jobs', d: 'Ask whether each element carries load or closes space. When one part does both, both designs are compromised — and both must be checked.' },
        { t: 'Count the directions', d: 'Gravity pulls down; wind and earthquakes push sideways. A system strong in one direction and weak in the other has a preferred disaster.' }
      ],
      tradeoff: 'Continuity versus constructability. A continuous member is structurally elegant and impossible to lift; a joint is buildable and is also the weakest point in the path.',
      question: 'Where does the weight of the roof above you actually go, and what would you see if you could follow it?'
    },
    how: [
      { t: 'Post and beam', d: 'Heavy verticals and horizontals; joins resist by pegs, notches or plates.' },
      { t: 'Balloon frame', d: 'Continuous studs from sill to roof, nailed; fire-stops became essential.' },
      { t: 'Platform frame', d: 'Each storey is a platform; studs are one storey tall; fastest and most common today.' },
      { t: 'Skeleton frame', d: 'Steel or concrete carries everything; walls carry only weather.' }
    ],
    failure: { name: 'Ron an-Nuri and the loss of redundancy', year: '—', text: 'Frames that rely on a single continuous path have no second chance. When the path breaks — a rotted sill, a cut stud, a failed connector — the load finds no alternative and the assembly fails suddenly.', lesson: 'Redundancy is not waste. It is the difference between a repair and a collapse.' },
    numbers: [
      { v: '16 in', l: 'typical stud spacing in US light-frame construction (400 mm)' },
      { v: '2×4', l: 'nominal 38 × 89 mm — the most produced structural member in history' },
      { v: '~1/360', l: 'common deflection limit for a floor beam, as a fraction of span' }
    ],
    today: 'Modern light-frame housing is a lesson in ruthless economy: the smallest possible pieces, arranged in the largest possible number, nailed fast by the least skilled hand that can be trusted.',
    quiz: [
      { q: 'Which system uses studs that run continuously from sill to roof?', o: ['Platform frame', 'Balloon frame', 'Post and beam', 'Curtain wall'], a: 1, why: 'Balloon framing ran full-height studs, which required added fire-stopping inside the wall cavity.' },
      { q: 'The main structural weakness of masonry bearing walls is:', o: ['Compression', 'Sideways loads and limited openings', 'Colour', 'Weight of mortar'], a: 1, why: 'Masonry excels in compression but resists tension and lateral force poorly, and openings interrupt the load path.' },
      { q: 'A "load path" is:', o: ['A delivery route for materials', 'The continuous chain by which force reaches the ground', 'A type of beam', 'The wiring route in a wall'], a: 1, why: 'Every structural check starts by tracing force from the top of the building to the soil.' }
    ],
    guidebook: 'Lecture 3',
    model: {
      name: 'Three ways to hold up a roof',
      hint: 'Switch systems, then load the roof and watch where force goes.',
      controls: [{ id: 'load', label: 'Roof load', min: 0, max: 1, step: 0.01, value: 0.35, unit: '' }]
    }
  },
  {
    n: 4,
    slug: 'platform-frame-construction',
    domain: 'The built world',
    era: '1830s → today',
    title: 'Platform-Framed Housing Construction',
    subtitle: 'A house built from two-by-fours, nails, and a very good set of rules.',
    hero: { a: 'Small pieces,', b: 'big structure.' },
    lede: 'Light-frame construction is the most widely used structural system on Earth, and it works by turning a building into thousands of tiny, redundant load paths.',
    story: [
      { era: '1790s', head: 'The nail gets cheap', text: 'Hand-forged nails were expensive enough that old buildings were burned to recover them. Cut nails, mass-produced from the 1790s, and then wire nails in the 1880s, changed the economics of joining wood. A frame held by cheap fasteners can be built fast, by many hands, without joinery skill — and it can also be modified later by anyone with a hammer.' },
      { era: '1833', head: 'Chicago, after the mud', text: 'George Washington Snow is credited with the balloon frame in Chicago in the 1830s. Its logic was radical: instead of a few massive timbers, use many small members so that the failure of one is survivable. The frame became a lattice in which load is shared, and the house could be raised by a small crew in days.' },
      { era: '1900s', head: 'The platform, and the rise of the code', text: 'Balloon frames were tall, hollow chimneys that spread fire from cellar to roof, so fire-stopping was added. Builders then split the frame into platforms: floor, wall, floor, wall. Each storey became a repeatable unit, which fitted new machinery —pre-cut panels, then trusses, then factory-built walls. Standardisation made inspection possible, and inspection made codes meaningful.' },
      { era: '1960s', head: 'Engineered members replace guesswork', text: 'Roof trusses replaced hand-cut rafters; plywood and oriented strand board replaced board sheathing; engineered joists replaced solid timber. Each substitution pushed design into a factory, where a testing lab could prove a span table. The builder moved from craftsman to assembler of certified parts.' },
      { era: 'Today', head: 'The weak points are the connections', text: 'Almost every light-frame failure in a storm is a connection failure: a roof that left the walls, a wall that left the floor. The hardware — straps, anchors, hold-downs, and shear panels — is where modern engineering effort actually goes.' }
    ],
    thinking: {
      idea: 'Distribute the load, then guarantee the connections. Redundancy plus restraint beats mass.',
      moves: [
        { t: 'Make failure incremental', d: 'Prefer many small members to a few large ones: a broken joist is a repair, a broken beam is a collapse.' },
        { t: 'Design the connection, not the member', d: 'Wood rarely snaps; joints pull out. Specify nails, screws, straps, and plates with as much care as the lumber.' },
        { t: 'Plan for the second owner', d: 'Every frame will eventually be modified by someone without your drawings. Leave a margin and mark what must not be cut.' }
      ],
      tradeoff: 'Light frames are cheap, fast, and flexible — and light, which is exactly what wind wants to lift. The industry\'s answer is anchoring: hold the frame down so the wind cannot take it.',
      question: 'Which part of the wall in front of you is carrying weight, and which part is only holding the weather out?'
    },
    how: [
      { t: 'Sill and anchor', d: 'Transfers the whole house into the foundation and resists uplift.' },
      { t: 'Studs and sheathing', d: 'Studs carry vertical load; sheathing acts as a shear panel for sideways force.' },
      { t: 'Headers and jack studs', d: 'Bridge openings and carry roof load around windows and doors.' },
      { t: 'Trusses and rim joists', d: 'Span the plan economically and tie the frame into a stiff box.' }
    ],
    failure: { name: 'Hurricane Andrew, south Florida', year: '1992', text: 'A Category 5 storm peeled roofs off thousands of homes whose sheathing was fastened with smooth shank nails and staples that pulled out under uplift.', lesson: 'In wind, the design load is upwards, and the fastener — not the timber — decides whether a house survives.' },
    numbers: [
      { v: '38 × 89 mm', l: 'true size of a nominal 2×4 (1.5 × 3.5 in)' },
      { v: '400–600 mm', l: 'typical stud and joist spacing' },
      { v: '2 nails', l: 'typical connection that must resist a hurricane\'s uplift' }
    ],
    today: 'Walk through a house under construction: you are seeing the bearing condition of every floor you have ever stood on, exposed for a few weeks before the drywall hides it again.',
    quiz: [
      { q: 'Platform framing improved on balloon framing mainly by:', o: ['Using bigger timbers', 'Breaking the frame into storey-high platforms that are easier to build and fire-stop', 'Removing nails', 'Adding steel columns'], a: 1, why: 'Storey-by-storey platforms are simpler to erect and easier to fire-stop and inspect.' },
      { q: 'In a windstorm, most light-frame houses fail at:', o: ['The studs', 'The connections between roof, wall and floor', 'The windows', 'The foundation concrete'], a: 1, why: 'Uplift is resisted by fasteners and straps; when they pull out, whole assemblies lift away.' },
      { q: 'Sheathing fixed to studs mainly provides:', o: ['Insulation', 'Shear resistance against sideways loads', 'Waterproofing', 'Decoration'], a: 1, why: 'The sheathed wall acts as a diaphragm, letting the frame resist wind and seismic forces.' }
    ],
    guidebook: 'Lecture 4',
    model: {
      name: 'Wall assembly, unpacked',
      hint: 'Explode the assembly and select members to see what each one carries.',
      controls: [{ id: 'explode', label: 'Explode the wall', min: 0, max: 1, step: 0.01, value: 0.25, unit: '' }]
    }
  },
  {
    n: 5,
    slug: 'building-envelope',
    domain: 'The built world',
    era: '1900s → today',
    title: 'The Building Envelope',
    subtitle: 'A wall is a raincoat, a thermos, and a lung — and it must be all three at once.',
    hero: { a: 'Keep the weather', b: 'outside.' },
    lede: 'The envelope is where the house negotiates with the sky: heat, air, and moisture all pushing at the same square metre of wall. Get it right and the house is quiet; get it wrong and it rots from the inside.',
    story: [
      { era: 'Prehistory', head: 'The wall learns to shed', text: 'Thatch, shingle, and stone all obey the same rule: water must run off, not sit. Overhanging eaves, raised sills, and steep pitches are ancient technologies of shedding. The oldest strategy in the envelope is not sealing — it is drainage and drying.' },
      { era: '1800s', head: 'Masonry gives way to thin walls', text: 'Solid masonry walls were thick enough to absorb rain and dry out again before it reached the interior. As walls thinned with framed construction, the safety margin of thickness disappeared. A 200 mm light wall has to do deliberately what a 600 mm stone wall did accidentally.' },
      { era: '1930s', head: 'Air conditioning writes new rules', text: 'Mechanical cooling made the inside colder than the outside in humid climates, and the dew point moved into the wall. Moisture that used to dry outward began to condense inside the assembly. Insulation, vapour barriers, and ventilation became entangled: one fix could push the problem somewhere worse.' },
      { era: '1973', head: 'Building science becomes a profession', text: 'After the oil shock, envelope performance could be measured: blower doors quantified leakage, thermal imaging showed bridges, hygrothermal models predicted where walls would be wet. The wall stopped being a stack of materials and became a coupled system with a moisture balance.' },
      { era: 'Now', head: 'The four control layers', text: 'Modern practice separates the envelope into four continuous layers — water, air, vapour, and thermal — each of which must be continuous around every corner, pipe, and junction. Continuity, not material, is the hard part, and it is a drawing problem more than a physics problem.' }
    ],
    thinking: {
      idea: 'Control water in bulk, then air, then vapour, then heat. In that order — everything downstream depends on the ones before.',
      moves: [
        { t: 'Drain the plane', d: 'Give water a path out that does not require perfection. A rain screen, a drip edge, and a slope are more reliable than a perfect seal.' },
        { t: 'Keep the dew point out of the wall', d: 'Know which side is warm and wet in each season, and place vapour control accordingly. A barrier on the wrong side is a moisture trap.' },
        { t: 'Design continuity', d: 'Tape, membranes and sealants fail at corners and penetrations. Detail the corner first and let the easy field follow.' }
      ],
      tradeoff: 'Every control layer adds thickness, cost, and a new interface. The practical art is to make one product do two jobs well — sheathing that is also an air barrier, a window that is also a drainage plane — without letting either job be compromised.',
      question: 'Where does water go if it gets past the outer skin of the wall you are looking at?'
    },
    how: [
      { t: 'Water control', d: 'Roofs, flashings, drainage planes and drip edges shed bulk water.' },
      { t: 'Air control', d: 'A continuous air barrier stops the leakage that carries far more heat and moisture than people expect.' },
      { t: 'Vapour control', d: 'Placed on the warm side, it limits how much water vapour diffuses into the cavity.' },
      { t: 'Thermal control', d: 'Insulation slows heat flow; continuous layers prevent thermal bridging at studs and slabs.' }
    ],
    failure: { name: 'The EIFS wall failures', year: '1990s', text: 'Exterior insulation and finish systems were installed without drainage or flashing in humid climates; water entered around windows and had no way out. Thousands of homes rotted from the inside out.', lesson: 'A face-sealed wall depends on perfect workmanship forever. A drained wall forgives.' },
    numbers: [
      { v: '4', l: 'control layers that must each be continuous' },
      { v: '1 mm', l: 'gap that can leak more air than a hole in a window seal — area is not the same as leakage' },
      { v: '40%', l: 'typical share of envelope heat lost through air leakage rather than conduction' }
    ],
    today: 'The envelope is the most consequential 100 mm in the building. It decides comfort, energy, durability, and whether the structure lasts fifty years or fifteen.',
    quiz: [
      { q: 'The four control layers of an envelope are water, air, vapour and:', o: ['Sound', 'Thermal', 'Fire', 'Light'], a: 1, why: 'Heat flow is the fourth control layer; all four must be continuous.' },
      { q: 'A rain screen works by:', o: ['Sealing perfectly', 'Providing a drained, ventilated cavity behind the cladding', 'Adding insulation only', 'Reflecting sunlight'], a: 1, why: 'Drainage and drying make the wall forgiving of small imperfections.' },
      { q: 'Placing a vapour barrier on the cold side of a wall in a cold climate tends to:', o: ['Improve drying', 'Trap moisture inside the assembly', 'Have no effect', 'Strengthen the frame'], a: 1, why: 'It blocks drying to the outside, keeping the cavity wet.' }
    ],
    guidebook: 'Lecture 5',
    model: {
      name: 'Wall section, weather side',
      hint: 'Raise the outdoor humidity and watch where the moisture ends up.',
      controls: [{ id: 'humidity', label: 'Outdoor humidity', min: 10, max: 100, step: 1, value: 55, unit: '%' }]
    }
  },
  {
    n: 6,
    slug: 'site-design-storm-runoff',
    domain: 'The built world',
    era: '1850s → today',
    title: 'Site Design and Storm Runoff',
    subtitle: 'Every roof, road and car park is a river that did not used to be there.',
    hero: { a: 'Where the rain', b: 'goes next.' },
    lede: 'Grading a site is an act of hydrology: you decide how fast water leaves, where it goes, and what it takes with it. Cities have drowned because that arithmetic was done by developers instead of engineers.',
    story: [
      { era: 'Antiquity', head: 'The slope is the design', text: 'Roman surveyors laid out streets and drains so that water left town by gravity alone. A street crown, a gutter, a culvert: three pieces of geometry that made a city habitable. Site design has always been a conversation with topography, and the surveyor\'s instrument was as political as any law.' },
      { era: '1850s', head: 'Cities learn their limits', text: 'As cities paved over meadows, rain that once soaked in ran off in minutes. Sewers built for dry weather filled with storm flows and discharged into rivers. Engineers responded with combined systems, then separate storm drains, then flood control channels — each solving the last disaster and setting up the next.' },
      { era: '1900s', head: 'The rational method', text: 'Q = CiA became the workhorse: runoff equals a runoff coefficient times rainfall intensity times area. It is crude — no routing, no time variation — but it let a designer estimate a peak flow with two numbers and a chart. Most storm infrastructure in the world was sized with this one equation.' },
      { era: '1970s', head: 'Detention and the art of waiting', text: 'Instead of moving water faster, engineers began storing it. Detention ponds, oversized pipes, and rooftop storage flatten the peak: the same volume leaves the site, but slowly enough that the downstream creek survives. Time became a design material.' },
      { era: 'Now', head: 'Green infrastructure', text: 'Permeable paving, bioswales, rain gardens, and tree pits treat stormwater as a resource to be infiltrated close to where it falls. The goal shifts from "remove water quickly" to "restore the site\'s pre-development behaviour" — a quantitative definition of doing no harm.' }
    ],
    thinking: {
      idea: 'Runoff is a volume problem pretending to be a drainage problem. Store it, slow it, or infiltrate it — pipes only move the problem downstream.',
      moves: [
        { t: 'Compare before and after', d: 'Estimate the site\'s runoff in its natural state and its built state. The difference is your responsibility, not the neighbours\'.' },
        { t: 'Design the path, not just the pipe', d: 'Water follows grading. Get the surface grades right and much of the underground system becomes a backstop rather than the primary defence.' },
        { t: 'Use the whole site', d: 'Lawns, car parks, and roofs are catchments too. Distributed storage is cheaper than one heroic pipe and fails more gracefully.' }
      ],
      tradeoff: 'Drain fast to protect the site, or drain slowly to protect the river. The compromise — detention — costs land, which is the most expensive material in the project.',
      question: 'When it rains hard on your street, what area drains past your door, and where does that water end up?'
    },
    how: [
      { t: 'Catchment', d: 'Defined by topography: every point drains somewhere; find the divides.' },
      { t: 'Runoff coefficient', d: 'Lawns absorb; asphalt does not. The mix decides how much rain becomes flow.' },
      { t: 'Conveyance', d: 'Swales, gutters, inlets and pipes move water without eroding the land.' },
      { t: 'Detention and infiltration', d: 'Ponds and permeable surfaces delay and reduce the peak reaching the river.' }
    ],
    failure: { name: 'The 1972 Rapid City flood', year: '1972', text: 'A stalled storm dropped 380 mm of rain on a basin whose new subdivisions and paved roads sent the water downstream in hours. 238 people died in a flash flood that arrived at night.', lesson: 'Land-use change alters flood peaks far more than most residents — or zoning boards — realise.' },
    numbers: [
      { v: 'Q = CiA', l: 'the rational method for peak storm runoff' },
      { v: '0.9 vs 0.2', l: 'typical runoff coefficient for asphalt versus lawn' },
      { v: '100 yr', l: 'return period used to size major storm infrastructure' }
    ],
    today: 'Every new development is a small experiment in hydrology. The honest measure of its design is not how well the site drains, but how closely the stream downstream still behaves like itself.',
    quiz: [
      { q: 'In Q = CiA, the coefficient C represents:', o: ['Rainfall intensity', 'How much of the rain becomes runoff', 'Catchment area', 'Pipe capacity'], a: 1, why: 'C is the runoff coefficient: the fraction of rainfall that runs off rather than infiltrating.' },
      { q: 'Detention ponds reduce downstream flooding by:', o: ['Removing water permanently', 'Storing flow and releasing it slowly', 'Increasing pipe size', 'Filtering pollutants'], a: 1, why: 'They flatten the peak by spreading the same volume over a longer time.' },
      { q: 'Paving a meadow typically:', o: ['Decreases peak runoff', 'Increases both peak flow and total volume', 'Has no hydrological effect', 'Improves infiltration'], a: 1, why: 'Impervious surfaces convert infiltration into fast surface runoff.' }
    ],
    guidebook: 'Lecture 6',
    model: {
      name: 'A site in the rain',
      hint: 'Increase the rainfall and watch which surfaces shed and which absorb.',
      controls: [{ id: 'rain', label: 'Rainfall intensity', min: 0, max: 1, step: 0.01, value: 0.4, unit: '' }]
    }
  },
  {
    n: 7,
    slug: 'dam-reservoir-aqueduct',
    domain: 'Water',
    era: '312 BCE → today',
    title: 'Dam, Reservoir, and Aqueduct Design',
    subtitle: 'Moving a river to a city is still the boldest thing engineers do.',
    hero: { a: 'Turning a river', b: 'into a tap.' },
    lede: 'Rome drank from hills forty kilometres away; Los Angeles drank from a valley 300 km away. Both needed the same three inventions: storage, a controlled fall, and a channel that would not leak.',
    story: [
      { era: '312 BCE', head: 'Rome\'s first aqueduct', text: 'The Aqua Appia ran underground for most of its 16 km, because a buried channel is protected from sun, frost and enemies. Rome eventually built eleven aqueducts; the arcades that survive are the short stretches where a valley had to be crossed. The engineering was not the arches — it was the survey.' },
      { era: '50 CE', head: 'One metre in three thousand', text: 'The Pont du Gard carried the Nîmes aqueduct across the Gardon on three tiers of arches, 49 m high. Its channel fell about 1 in 3000 — a gradient so gentle that the team needed consistent levelling over 50 km. Roman surveyors used the chorobates and a great deal of patience; the tolerance they achieved is still remarkable.' },
      { era: '1880s', head: 'Concrete and the gravity dam', text: 'Masonry dams held back water with their own weight. As concrete and structural analysis matured, engineers could shape a dam to match the forces: a gravity section wide at the base, an arch dam curving the load into the canyon walls, a buttress dam using far less material. Each form is a different answer to the same question: how do you resist millions of tonnes of water?' },
      { era: '1936', head: 'Hoover, and the modern megaproject', text: 'Hoover Dam impounded the Colorado behind 3.3 million cubic metres of concrete, cooling it with embedded pipes so it would not crack. It also made Las Vegas, irrigated a desert, and destroyed the ecology of a river delta. Storage on that scale is never only an engineering act.' },
      { era: '1913 → now', head: 'The politics of a watershed', text: 'The Los Angeles Aqueduct, the California State Water Project, and China\'s South–North transfer all move water between basins that vote differently. Modern aqueduct design is inseparable from negotiation: the physics is settled, the allocation is not.' }
    ],
    thinking: {
      idea: 'Water is heavy and patient. Design for a gradient, not for a pump — then protect the gradient from everything that wants to move it.',
      moves: [
        { t: 'Set the hydraulic grade line', d: 'Water flows from high energy to low. Decide where it must arrive, at what pressure, and the whole route follows.' },
        { t: 'Store to smooth', d: 'A reservoir converts a variable river into a dependable flow. Storage is how you buy reliability from an unreliable sky.' },
        { t: 'Design the failure', d: 'Assume every dam will one day be overtopped or seep. Spillways, freeboard and relief wells exist so that the worst case is survivable.' }
      ],
      tradeoff: 'A high dam stores more water and floods more land. Reservoir capacity, silt life, displaced communities, and downstream ecology are all part of the same balance sheet.',
      question: 'Where does the water in your tap come from, how far did it travel, and what had to be flooded for it to arrive?'
    },
    how: [
      { t: 'Gravity dam', d: 'Mass resists overturning and sliding; water pressure grows with depth.' },
      { t: 'Spillway', d: 'The controlled overflow path that protects the dam from being overtopped.' },
      { t: 'Outlet and penstock', d: 'Draws water from the reservoir into pipes for supply or turbines.' },
      { t: 'Aqueduct and canal', d: 'A long, gently falling channel, lined or tunnelled to limit losses.' }
    ],
    failure: { name: 'St. Francis Dam', year: '1928', text: 'A dam built on a poor foundation in a canyon with landslide-prone slopes failed hours after its reservoir filled, sending a 40 m wall of water 80 km to the sea and killing more than 400 people.', lesson: 'Geology is part of the structure. A dam is only as strong as the rock it trusts.' },
    numbers: [
      { v: '1 : 3000', l: 'gradient of the Nîmes aqueduct — 30 cm per kilometre' },
      { v: '221 m', l: 'height of Hoover Dam; 3.3 million m³ of concrete' },
      { v: '~1 t', l: 'mass of water in a single cubic metre — the reason water is measured by the tonne' }
    ],
    today: 'Most of the world\'s large dams are more than fifty years old, and the question has shifted from building storage to maintaining, re-operating, and sometimes removing it.',
    quiz: [
      { q: 'A gravity dam resists the water mainly by:', o: ['Bending', 'Its own weight', 'Tension in cables', 'Relying on the arch shape'], a: 1, why: 'The mass is stable against overturning and sliding; arch and buttress dams redistribute that need.' },
      { q: 'A spillway exists to:', o: ['Generate power', 'Provide a safe path for excess water so the dam is not overtopped', 'Drain sediment', 'Let fish pass'], a: 1, why: 'Uncontrolled overflow can destroy the dam; the spillway is the designed failure path.' },
      { q: 'Roman aqueducts ran underground whenever possible because:', o: ['It was cheaper to hide them', 'Buried channels are protected and less exposed than arcades', 'The arches were only decorative', 'Water flows only underground'], a: 1, why: 'Arcades were used only where a valley had to be crossed; burial protected the channel.' }
    ],
    guidebook: 'Lecture 7',
    model: {
      name: 'Dam, reservoir, aqueduct',
      hint: 'Raise the reservoir and follow the water through the penstock and spillway.',
      controls: [{ id: 'level', label: 'Reservoir level', min: 0, max: 1, step: 0.01, value: 0.55, unit: '' }]
    }
  },
  {
    n: 8,
    slug: 'water-treatment-distribution',
    domain: 'Water',
    era: '1829 → today',
    title: 'Water Treatment and Distribution',
    subtitle: 'The greatest public-health invention of the nineteenth century is a pipe and a filter.',
    hero: { a: 'Making water', b: 'safe to forget.' },
    lede: 'Clean water at the turn of a tap is the reason cities can exist at this size. It is also a chain of processes in which every link exists to remove something specific.',
    story: [
      { era: '1829', head: 'London builds a slow sand filter', text: 'The Chelsea Waterworks filtered Thames water through beds of sand to improve clarity. The mechanism — a biological film on the sand grains that consumes pathogens — was not understood for another fifty years, but the death rate fell anyway. Engineering frequently works before it can explain itself.' },
      { era: '1854', head: 'John Snow removes a handle', text: 'During a cholera outbreak in Soho, physician John Snow mapped cases and traced them to a single pump on Broad Street. Removing the handle ended the outbreak. It was the first great epidemiological argument, and it proved that water could carry disease long before anyone could see the organism.' },
      { era: '1908', head: 'Chlorine, and the end of typhoid', text: 'Jersey City began continuous chlorination of its supply in 1908. It was cheap, simple, and devastatingly effective; typhoid and cholera fell across the industrialising world within a generation. Disinfection became the single most valuable public-health intervention in the history of municipal engineering.' },
      { era: '1900s', head: 'The treatment train', text: 'Surface water is now put through coagulant addition, flocculation, sedimentation, filtration, and disinfection. Each step removes what the previous one could not: particles, then organisms, then residual risk. The plant is a process, and its operator is the last line of defence against a mistake upstream.' },
      { era: 'Now', head: 'Distribution is the biggest machine', text: 'Most of a city\'s water infrastructure is not the plant but the network: mains, loops, valves, pumps and towers. Pressure is maintained so that no contaminant can enter, and the network is managed as an asset with a 70-year life. The invisible part is the part that most often fails.' }
    ],
    thinking: {
      idea: 'Treat the water to the standard, then protect it in transit. A perfect plant serving a leaking network delivers perfect water nowhere.',
      moves: [
        { t: 'Remove in the right order', d: 'Settle the big particles first so the filters are not clogged; disinfect last so nothing regrows. Sequence is half the engineering.' },
        { t: 'Keep the system pressurised', d: 'Pressure is a barrier. Anywhere the main loses head, soil water can be sucked in, so operators protect the gradient as carefully as the chemistry.' },
        { t: 'Measure the result', d: 'Turbidity, chlorine residual, and coliform counts are the instruments of trust. What is not measured will eventually fail silently.' }
      ],
      tradeoff: 'Chlorine is toxic and indispensable. The dose must be high enough to kill pathogens at the far end of the network and low enough not to form harmful by-products. Every disinfection decision is a balance between two bad outcomes.',
      question: 'What is the last thing that happens to water before it reaches your tap, and who checks it?'
    },
    how: [
      { t: 'Coagulation', d: 'Chemicals neutralise the charges that keep fine particles apart so they can clump.' },
      { t: 'Sedimentation', d: 'Heavy flocs settle in calm tanks; clear water flows over the weir.' },
      { t: 'Filtration', d: 'Sand beds physically trap the remaining particles and the organisms attached to them.' },
      { t: 'Disinfection and storage', d: 'A residual disinfectant protects the water on its journey through the network.' }
    ],
    failure: { name: 'Walkerton, Ontario', year: '2000', text: 'After heavy rain, contaminated water entered a well serving a town whose operators lacked training and oversight. Seven people died and 2,300 became ill — not from a failed plant, but from a failed system of standards, training, and inspection.', lesson: 'Infrastructure includes the people who run it. Neither is stronger than the other.' },
    numbers: [
      { v: '1908', l: 'first continuous chlorination of a US water supply' },
      { v: '< 1 NTU', l: 'typical turbidity target for finished water' },
      { v: '~70 yr', l: 'design life of a buried water main' }
    ],
    today: 'Water utilities now fight contamination from pollutants nobody imagined in 1900 — pharmaceuticals, microplastics, PFAS — using treatment trains designed for a different century. The plant is being asked to do a new job with old equipment.',
    quiz: [
      { q: 'Coagulation works by:', o: ['Killing bacteria', 'Neutralising particle charges so they clump and settle', 'Filtering through sand', 'Adding pressure'], a: 1, why: 'Coagulants let fine particles agglomerate into settleable flocs.' },
      { q: 'Maintaining pressure in the distribution network matters because:', o: ['It makes taps splash', 'Pressure prevents contaminated groundwater from entering leaks', 'It reduces chlorine demand', 'It improves taste'], a: 1, why: 'Positive pressure keeps contamination out when a pipe inevitably leaks.' },
      { q: 'Walkerton demonstrated that:', o: ['Chlorine is unnecessary', 'Human competence and oversight are part of infrastructure', 'Groundwater cannot be contaminated', 'Turbidity has no meaning'], a: 1, why: 'Multiple operational and governance failures defeated sound engineering.' }
    ],
    guidebook: 'Lecture 8',
    model: {
      name: 'A treatment plant, end to end',
      hint: 'Make the water dirtier and watch where the particles are removed.',
      controls: [{ id: 'turbidity', label: 'Inlet turbidity', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 9,
    slug: 'wastewater-disposal',
    domain: 'Water',
    era: '1858 → today',
    title: 'Wastewater Disposal and Treatment',
    subtitle: 'The sewer is the other half of the water system, and the reason the city still smells of rain.',
    hero: { a: 'What leaves', b: 'the house.' },
    lede: 'Wastewater treatment is the fine art of letting bacteria do your work: remove the water, feed the organisms, then let the water stand in the sun until it is clean enough to return.',
    story: [
      { era: '1858', head: 'The Great Stink', text: 'London\'s sewers emptied into the Thames, which was also its drinking supply. During a hot summer the smell became so severe that Parliament discussed evacuating — and then funded Joseph Bazalgette\'s monumental intercepting sewer system, 1,800 km of tunnels serving the whole city.' },
      { era: '1865 → 1875', head: 'Bazalgette builds for the future', text: 'Bazalgette sized his sewers for a flow far beyond the population of his day, famously saying the suggestion was "a matter of surprise". That generous section is why London still uses them. Overdesign is not always waste: it is a bet on the future of a city.' },
      { era: '1914', head: 'Activated sludge', text: 'Two engineers in Manchester, Ardern and Lockett, found that a suspension of aerated sewage and sludge metabolised waste quickly. Pumping air into sewage creates a dense microbial community that eats the organic load, then settles out. The activated sludge process became the backbone of every modern treatment plant on Earth.' },
      { era: '1970s', head: 'Standards and nutrients', text: 'As rivers began to choke with algae, treatment plants added nutrient removal: nitrification, denitrification, and phosphorus precipitation. The target shifted from "not obviously disgusting" to ridding the water of nutrients and persistent chemicals.' },
      { era: 'Now', head: 'Recovery, not just removal', text: 'Modern utilities treat sludge as a resource: biogas for heat and power, biosolids for soil, and increasingly phosphorus and even cellulose recovery. The plant of the future is a small refinery whose raw material happens to arrive by gravity.' }
    ],
    thinking: {
      idea: 'Let biology do the expensive work. Engineering\'s job is to give the microbes the right conditions, then stay out of the way.',
      moves: [
        { t: 'Gravity first', d: 'Sewers run downhill — or they need pumps, which cost energy and fail in storms. Layout decisions made early determine the energy bill for a century.' },
        { t: 'Match residence time to the biology', d: 'Bacteria need time and oxygen. Tanks are sized around how long the organisms need, not around how long the water takes.' },
        { t: 'Protect the downstream user', d: 'The receiving water is somebody else\'s supply. Design to the river\'s capacity, not just to the discharge permit.' }
      ],
      tradeoff: 'Aerating sewage is often the largest electricity cost in a city. Treating more thoroughly is better for the river and worse for the carbon — a trade now being addressed by anaerobic digestion and renewable energy generated on site.',
      question: 'What happens to the contents of the pipe beneath your street, step by step?'
    },
    how: [
      { t: 'Collection', d: 'Graded pipes carry flow to the plant by gravity, or to a lift station when the land rises.' },
      { t: 'Primary settling', d: 'Solids settle and grease floats, removing a third or more of the load cheaply.' },
      { t: 'Biological treatment', d: 'Aerated tanks let microbes consume dissolved organics; clarifiers separate them from clean water.' },
      { t: 'Discharge and solids', d: 'Clean effluent goes to the river; sludge is digested into biogas and stabilised solids.' }
    ],
    failure: { name: 'Combined sewer overflows', year: 'ongoing', text: 'In cities with one pipe for both sewage and stormwater, a heavy rain overloads the system and dumps untreated sewage directly into rivers. Hundreds of billions of litres overflow each year in older networks.', lesson: 'A design that was rational in 1860 becomes a violation in 2026; systems must be designed for their future, not their present.' },
    numbers: [
      { v: '1,800 km', l: 'length of Bazalgette\'s London sewers' },
      { v: '~250 L', l: 'typical household wastewater per person per day in developed countries' },
      { v: '20–30%', l: 'of the organic load removed by primary settling alone' }
    ],
    today: 'Wastewater treatment quietly protects every river, lake, and beach you value. It is also a major energy consumer and, increasingly, an energy producer.',
    quiz: [
      { q: 'The activated sludge process depends on:', o: ['Chlorine', 'Aerated microbial communities that consume organic matter', 'High pressure', 'Distillation'], a: 1, why: 'Air grows the bacteria that digest the organic load; the clarifier then separates them.' },
      { q: 'Bazalgette\'s oversized sewers are remembered because:', o: ['They were cheap', 'They were sized for a future population that arrived', 'They used electricity', 'They separated storm and waste'], a: 1, why: 'Generous capacity allowed the system to serve London for over a century.' },
      { q: 'Combined sewer overflows occur when:', o: ['Sewers are too clean', 'Stormwater overloads pipes that also carry sewage', 'Plants are overstaffed', 'Sludge is recycled'], a: 1, why: 'One pipe for two flows means heavy rain forces untreated discharge to the river.' }
    ],
    guidebook: 'Lecture 9',
    model: {
      name: 'Sewer, plant, river',
      hint: 'Increase the flow and watch the clarifiers and overflow behave.',
      controls: [{ id: 'flow', label: 'Flow into the plant', min: 0, max: 1, step: 0.01, value: 0.45, unit: '' }]
    }
  }
];

// Lectures 19–27: passive solar, communications, machines, engines
export const LECTURES_3 = [
  {
    n: 19,
    slug: 'passive-solar-net-zero',
    domain: 'Comfort',
    era: '1950s → today',
    title: 'Passive Solar and Net-Zero-Energy Homes',
    subtitle: 'Before a house has a furnace, it can have a plan for the sun.',
    hero: { a: 'Design with', b: 'the sun.' },
    lede: 'Solar architecture is the art of using the building itself as the collector: orientation, glazing, mass and shading doing the work that a machine would otherwise do.',
    story: [
      { era: 'Ancient', head: 'The first solar engineer', text: 'In the 5th century BCE, Socrates described a house built with its flank in the sun and a deep eave for summer shade. The strategy is ancient: let the low winter sun in, keep the high summer sun out. It costs nothing but geometry.' },
      { era: '1939', head: 'The MIT solar house', text: 'MIT built four experimental solar-heated houses starting in 1939, using roof collectors and large water tanks. They worked and were too expensive, and the failure is instructive: collectors could beat coal for heating, but not for capital cost.' },
      { era: '1970s', head: 'The great passive movement', text: 'The oil shocks produced a wave of solar houses: trombe walls, sunspaces, thermal mass floors. Many worked; some overheated, because heat was captured and stored but never controlled. The lesson of the era is that storage without control is a problem, not a solution.' },
      { era: '2000s', head: 'From passive to net-zero', text: 'Ultra-efficient envelopes made it possible to think about buildings that produce as much energy as they use. Net-zero became a standard, then a policy target, and then occasionally a marketing claim, requiring careful definitions of what counts.' },
      { era: 'Now', head: 'The grid-aware home', text: 'With solar, batteries and smart controls, a home can shift load to the sunny hours and export when the grid is stressed. The design question becomes when energy is used, not just how much.' }
    ],
    thinking: {
      idea: 'Treat the sun as a design element that moves. Orientation is a structural decision that costs nothing and determines performance for fifty years.',
      moves: [
        { t: 'Orient first', d: 'South glazing with the right overhang collects winter sun and refuses summer sun. No window product does this as cheaply as an eave.' },
        { t: 'Store where it is useful', d: 'Thermal mass on the sunny floor stores low-angle winter heat and releases it after sunset. Mass in the wrong place keeps summer heat alive.' },
        { t: 'Watch the sequence', d: 'Passive design must handle the transition seasons too, when gains are unpredictable. Operable shading and vents are part of the system.' }
      ],
      tradeoff: 'Large glazing gives solar gains and views while losing heat at night and admitting glare. The optimal window area is smaller than most people expect and larger than a passive house purist would allow.',
      question: 'Which windows in your home receive sun in January, and which in July?'
    },
    how: [
      { t: 'Direct gain', d: 'Sun through glazing hits a thermally massive floor, which re-radiates heat at night.' },
      { t: 'Indirect gain', d: 'A trombe wall warms on its outer face and delivers heat inward with a delay.' },
      { t: 'Shading and overhangs', d: 'Geometry blocks high summer sun while admitting low winter sun.' },
      { t: 'Storage and controls', d: 'Mass, vents, and sensors manage when the captured heat is delivered.' }
    ],
    failure: { name: 'Overheated solar houses', year: '1970s–80s', text: 'Solar houses designed for maximum gain without shading or ventilation overheated dramatically, driving owners back to air conditioning and discrediting the approach.', lesson: 'A building that captures energy without being able to reject it has not been designed; it has been built.' },
    numbers: [
      { v: '~30°', l: 'summer noon sun altitude at mid-latitude; ~15° in winter' },
      { v: '~5 m²', l: 'south glazing per home in a well-tuned passive solar design' },
      { v: '0 kWh', l: 'annual net energy of a true net-zero home' }
    ],
    today: 'Net-zero homes exist in every climate, and their main lessons are unglamorous: orientation, envelope, and control matter more than equipment.',
    quiz: [
      { q: 'An overhang on a south-facing window works because:', o: ['It blocks all light', 'It admits low winter sun while blocking high summer sun', 'It insulates the glass', 'It reflects light indoors'], a: 1, why: 'Solar geometry does the seasonal switching for free.' },
      { q: 'Thermal mass helps by:', o: ['Reflecting the sun', 'Storing heat and releasing it later', 'Blocking air leaks', 'Generating electricity'], a: 1, why: 'Mass smooths the temperature swing, shifting heat delivery into the evening.' },
      { q: 'The main failure mode of 1970s passive solar houses was:', o: ['Too much insulation', 'Overheating from uncontrolled solar gain', 'Too little glazing', 'Poor foundations'], a: 1, why: 'They collected heat without a strategy for rejecting or controlling it.' }
    ],
    guidebook: 'Lecture 19',
    model: {
      name: 'Sun path over the house',
      hint: 'Switch between summer and winter and follow the sunlight.',
      controls: [{ id: 'season', label: 'Season', min: 0, max: 1, step: 0.01, value: 0.2, unit: '' }]
    }
  },
  {
    n: 20,
    slug: 'plain-old-telephone',
    domain: 'Information',
    era: '1876 → today',
    title: 'The Plain Old Telephone Service',
    subtitle: 'A carbon microphone, a twisted pair, and fifty volts of dial tone.',
    hero: { a: 'Your voice,', b: 'on a wire.' },
    lede: 'The telephone network was the first great information utility: a switched web of copper that turned sound into current and back again, powered entirely from the exchange.',
    story: [
      { era: '1876', head: 'Two patents, one day', text: 'Alexander Graham Bell filed for a patent on the telephone hours before Elisha Gray filed a caveat for a similar device. Bell\'s claim, and a century of litigation, decided who the inventor of the telephone was — a reminder that priority is a social fact as much as a technical one.' },
      { era: '1878', head: 'The first switchboard', text: 'New Haven\'s 21-subscriber exchange showed the essential problem: a telephone is worthless alone. The switchboard — and later the automatic exchange — turned individual instruments into a network. The network, not the handset, is the real invention.' },
      { era: '1892', head: 'Strowger and the automated exchange', text: 'Almon Strowger, an undertaker who suspected operators were routing his customers to a rival, built an automatic stepping switch. Automation moved the network from labour to machinery and made the dial tone a standard of everyday life.' },
      { era: '1947 → 1965', head: 'Digital arrives', text: 'The transistor (1947) and digital transmission (1960s) began converting the analog network into a digital one. Copper twisted pairs could carry far more than one conversation with T1 lines in 1962, and the telephone exchange became a computer.' },
      { era: '2000s', head: 'The POTS retirement', text: 'Digital subscriber lines, fibre, and mobile networks have replaced the copper pair in most new connections. Yet the last mile of copper still powers the emergency telephone that works when the electricity does not — a robustness feature that digital replacements struggle to match.' }
    ],
    thinking: {
      idea: 'Separate the network from the device. A communication system is defined by how it switches and powers, not by what you hold to your ear.',
      moves: [
        { t: 'Build hierarchy into the network', d: 'Local, then regional, then national switching. Each layer absorbs failure for the one below and creates new failure modes above.' },
        { t: 'Power from the centre', d: 'The exchange supplies the line voltage so that the phone works during a blackout. Reliability was built into the architecture, not the appliance.' },
        { t: 'Transmit what matters', d: 'The telephone transmits only frequencies that carry intelligible speech: 300 to 3,400 Hz. Filtering was the first compression.' }
      ],
      tradeoff: 'A dedicated circuit for every call guarantees quality and consumes capacity. Packet switching shares and costs less but requires intelligence at the edges — the transition from POTS to VoIP is that trade-off in one story.',
      question: 'What would you need to make a telephone call if the exchange lost power?'
    },
    how: [
      { t: 'Microphone and earpiece', d: 'Carbon granules modulate a current; a coil converts current back into sound.' },
      { t: 'Local loop', d: 'A twisted pair from the house to the exchange; the twist reduces interference.' },
      { t: 'Exchange switch', d: 'Establishes a path — originally by hand, then by stepper, then digitally.' },
      { t: 'Loop power', d: 'Roughly 48 volts supplied from the exchange so the phone survives power cuts.' }
    ],
    failure: { name: 'The 1913 telephone strike aftermath', year: '1913', text: 'When operators walked off the job in 1919 in parts of Europe and America, service collapsed. The network was human in the middle, and automation became a strategic objective rather than an efficiency measure.', lesson: 'A system that depends on scarce skilled labour has a single point of failure measured in people, not parts.' },
    numbers: [
      { v: '48 V', l: 'loop voltage supplied by the telephone exchange' },
      { v: '300–3400 Hz', l: 'voice band carried by a normal telephone circuit' },
      { v: '1892', l: 'first automated telephone exchange (La Porte, Indiana)' }
    ],
    today: 'The telephone network is the model for every information utility that followed: a powered, switched, standardized network with a very boring interface that never fails.',
    quiz: [
      { q: 'The telephone network is called a switched network because:', o: ['It uses switches on the handset', 'Calls are connected through exchanges by sharing and routing circuits', 'It is wireless', 'Phones are turned on and off'], a: 1, why: 'Switching establishes a path between the two subscribers.' },
      { q: 'The line voltage comes from the exchange so that:', o: ['The phone renders better', 'The phone works during a power failure', 'Billing is easier', 'Calls are louder'], a: 1, why: 'Centralised power is a resilience feature of the old network.' },
      { q: 'The voice band is narrow because:', o: ['Microphones are poor', 'Only frequencies carrying intelligible speech need to be transmitted', 'Copper cannot carry more', 'Exchanges limit it by law'], a: 1, why: 'Filtering conserves bandwidth with little loss of intelligibility.' }
    ],
    guidebook: 'Lecture 20',
    model: {
      name: 'Loop, switch, tone',
      hint: 'Select parts of the local loop and the exchange.',
      controls: [{ id: 'signal', label: 'Signal level', min: 0, max: 1, step: 0.01, value: 0.6, unit: '' }]
    }
  },
  {
    n: 21,
    slug: 'global-telecom-network',
    domain: 'Information',
    era: '1844 → today',
    title: 'The Global Telecommunications Network',
    subtitle: 'The packet, not the circuit, is what makes the internet cheap.',
    hero: { a: 'Everything,', b: 'everywhere, at once.' },
    lede: 'The internet is not a wire. It is a set of agreements about how to break a message into pieces and get each piece there — which is why it can survive the loss of any part of it.',
    story: [
      { era: '1844', head: 'What hath God wrought', text: 'Samuel Morse sent a message from Washington to Baltimore, and information stopped travelling at the speed of a horse. The telegraph collapsed the effective distance between cities, and its operators invented the first network culture: codes, operators, and standards.' },
      { era: '1866', head: 'The cable', text: 'The transatlantic cable cut the Atlantic message time from weeks to minutes. It required an entirely new understanding of electrical transmission over long distances, and it created the first global information infrastructure — owned by a consortium, priced by the word.' },
      { era: '1961', head: 'Packet switching', text: 'Leonard Kleinrock\'s queuing analysis and Paul Baran\'s survivable network design converged on the same idea: don\'t reserve a path; chop the message into packets, let each find its way, and reassemble at the end. Cheap, robust, and — importantly — fair to share.' },
      { era: '1969 → 1983', head: 'ARPANET and TCP/IP', text: 'The first packet network connected four American universities in 1969. On 1 January 1983 it switched to TCP/IP, the protocol pair that layered reliable delivery over unreliable networks. That date is arguably the birthday of the internet as we use it.' },
      { era: 'Now', head: 'Submarine cables and the last mile', text: 'More than 99% of international data crosses oceans on fibre cables laid on the seabed, each carrying terabits per second. Satellites serve the edges; fibre carries the bulk. The cloud is, physically, a set of well-cooled buildings connected to those cables.' }
    ],
    thinking: {
      idea: 'Layer the problem. Each layer solves one thing and trusts the layer below to be unreliable.',
      moves: [
        { t: 'Design for unreliable parts', d: 'TCP assumes packets will be lost and retransmits. Robustness comes from tolerance, not from guaranteeing perfection.' },
        { t: 'Make failure local', d: 'No central switch means no central failure. Any node can be lost and the network routes around it.' },
        { t: 'Standardise the interface, compete on the inside', d: 'Because everyone agrees what a packet header looks like, appliances from a thousand vendors interoperate. Standards are the reason the network scaled.' }
      ],
      tradeoff: 'Sharing capacity among everyone gives great average performance and no guarantee of quality. Guaranteed quality requires reserving capacity, which costs money and reduces utilisation.',
      question: 'How many different networks does one click on a web page cross?'
    },
    how: [
      { t: 'Edge', d: 'Devices, phones and browsers turn content into packets and send them into the network.' },
      { t: 'Access network', d: 'Fibre, coax, or radio connects the customer to the first aggregating node.' },
      { t: 'Backbone', d: 'High-capacity fibre links and routers move traffic between cities and continents.' },
      { t: 'Protocols', d: 'IP addresses, TCP reliability, DNS naming and TLS security make the whole thing usable.' }
    ],
    failure: { name: 'Digging up a cable', year: 'frequently', text: 'The most common cause of widespread internet outages is physical damage: a backhoe, an anchor, a fire. The internet\'s famous "resilience to nuclear attack" is often defeated by construction equipment.', lesson: 'Digital robustness still rests on concrete, cable ducts, and someone with a map.' },
    numbers: [
      { v: '~99%', l: 'of intercontinental traffic carried by submarine cables' },
      { v: '~1.5 million km', l: 'of submarine fibre cable in service' },
      { v: '1983', l: 'TCP/IP adopted as the single protocol of the network' }
    ],
    today: 'The global network is now a shared substrate for commerce, culture and governance, built on protocols designed by engineers who mostly wanted to swap papers.',
    quiz: [
      { q: 'Packet switching is efficient because:', o: ['It reserves a circuit per call', 'It shares capacity by breaking messages into independently routed pieces', 'It uses only satellites', 'It avoids encoding'], a: 1, why: 'No path is reserved, so capacity is shared and faults are routed around.' },
      { q: 'TCP provides reliability by:', o: ['Encrypting packets', 'Detecting lost packets and retransmitting them', 'Compressing data', 'Reserving bandwidth'], a: 1, why: 'It layers end-to-end reliability on top of an unreliable network.' },
      { q: 'Most international data travels by:', o: ['Satellite', 'Undersea fibre cable', 'Radio tower', 'Copper telephone line'], a: 1, why: 'Submarine cables carry the overwhelming bulk of intercontinental traffic.' }
    ],
    guidebook: 'Lecture 21',
    model: {
      name: 'One message, many routes',
      hint: 'Watch packets find their way; break a link and see them reroute.',
      controls: [{ id: 'traffic', label: 'Traffic load', min: 0, max: 1, step: 0.01, value: 0.45, unit: '' }]
    }
  },
  {
    n: 22,
    slug: 'cellular-phone-technology',
    domain: 'Information',
    era: '1947 → today',
    title: 'Cellular Phone Technology',
    subtitle: 'The idea that made mobile phones possible was the cell — reuse the same frequency, far enough away.',
    hero: { a: 'Small cells,', b: 'big network.' },
    lede: 'Radio spectrum is finite, but geography is not. Cellular networks exist because engineers learned to reuse a handful of frequencies thousands of times across a landscape.',
    story: [
      { era: '1947', head: 'The hexagonal insight', text: 'Bell Labs engineers proposed dividing coverage into small cells with frequency reuse, but the necessary switching and electronics did not exist. The idea sat in a report for three decades — a design waiting for its enabling technology.' },
      { era: '1973', head: 'The first handheld call', text: 'Martin Cooper of Motorola placed a call from a Manhattan pavement using a hand-built portable phone. The battery lasted 20 minutes and weighed a kilogram, but the concept — the number belongs to the person, not the place — was proved.' },
      { era: '1979 → 1991', head: 'Analog to digital', text: 'NMT launched in Scandinavia in 1981, AMPS in the US in 1983, GSM in 1991. Digital networks gave much greater capacity by allowing compression and encryption, and made the mobile phone an ordinary appliance instead of a luxury.' },
      { era: '2000s', head: 'Data changes the job', text: '3G, 4G and 5G shifted the purpose from voice to data. Spectrum became more valuable than the wires, and the industry densified: more cells, smaller, closer. The phone became a computer with an antenna, and the network became a platform.' },
      { era: 'Now', head: 'Densification and mmWave', text: 'Modern capacity comes from thousands of small cells, multiple antennas, and spectrum sharing. Every new band and every new cell is a compromise among coverage, cost, and planning permission.' }
    ],
    thinking: {
      idea: 'Capacity is an area problem, not a power problem. Shrink the cell to reuse spectrum instead of pushing harder.',
      moves: [
        { t: 'Reuse rather than amplify', d: 'Terrain and distance isolate cells from each other so the same frequencies can be reused a few kilometres away.' },
        { t: 'Trade power for capacity', d: 'Lower power means smaller cells, which means more cells for coverage but vastly more reuse and capacity.' },
        { t: 'Plan for handover', d: 'A call crossing a cell boundary must switch without breaking. Continuity, not coverage, is the hard part of mobility.' }
      ],
      tradeoff: 'Higher frequency bands carry more data but travel shorter distances and get blocked by walls and leaves. Every leap in speed is a step down in coverage that must be paid for with more masts.',
      question: 'If your phone shows five bars, is it far from the tower or near it?'
    },
    how: [
      { t: 'Cell and handover', d: 'Coverage is divided into cells, and calls transfer between base stations as you move.' },
      { t: 'Frequency reuse', d: 'Clusters of cells share a set of channels; adjacent clusters use different sets to avoid interference.' },
      { t: 'Compression and coding', d: 'Digital voice and data are compressed and error-corrected to squeeze more into the same spectrum.' },
      { t: 'Core network', d: 'Routes calls and data and connects the mobile network to the internet and telephony.' }
    ],
    failure: { name: 'Network congestion at large events', year: 'ongoing', text: 'Every large gathering concentrates tens of thousands of devices into a small area, and even dense networks struggle. Engineers deploy temporary cells on trucks — capacity as a logistics problem.', lesson: 'Spectrum is shared; capacity depends on where people are, not on how many masts exist in total.' },
    numbers: [
      { v: '~1 km', l: 'typical urban macro-cell radius' },
      { v: '100s of m', l: 'small-cell radius in dense urban deployments' },
      { v: '80 m', l: 'the 1973 prototype phone\'s battery life — minutes, not hours' }
    ],
    today: 'The mobile network is the most expensive piece of infrastructure most people use every day without thinking about it, and it is designed around a single constraint: spectrum is finite, people are not.',
    quiz: [
      { q: 'Cellular networks get capacity from:', o: ['Higher tower power', 'Frequency reuse across many small cells', 'Satellite backup', 'More antennas per phone'], a: 1, why: 'Reuse of the same channels in separate cells multiplies capacity.' },
      { q: 'Higher-frequency bands generally:', o: ['Travel further', 'Carry more data but over shorter distances', 'Require no towers', 'Have unlimited range'], a: 1, why: 'Shorter wavelengths allow more bandwidth but suffer higher path loss.' },
      { q: 'A handover is:', o: ['Turning the phone sideways', 'Transferring a connection from one cell to another', 'A billing process', 'A kind of antenna'], a: 1, why: 'Mobility requires seamless transfer between base stations.' }
    ],
    guidebook: 'Lecture 22',
    model: {
      name: 'Cells, channels, handover',
      hint: 'Move the phone through cells and watch the handover.',
      controls: [{ id: 'traffic', label: 'Network load', min: 0, max: 1, step: 0.01, value: 0.4, unit: '' }]
    }
  },
  {
    n: 23,
    slug: 'satellites',
    domain: 'Information',
    era: '1945 → today',
    title: 'Satellites and Satellite Communications',
    subtitle: 'An object falling forever, used as a radio tower for a third of the planet.',
    hero: { a: 'Falling', b: 'around us.' },
    lede: 'A satellite in orbit is in permanent free fall; it stays up because it also moves fast enough sideways. Everything about satellite engineering follows from that balance.',
    story: [
      { era: '1945', head: 'Clarke\'s three satellites', text: 'Fiction writer Arthur C. Clarke published the idea of a geostationary relay: put a satellite at 35,786 km altitude with a 24-hour orbital period and it hangs motionless above one spot. The idea was engineered into reality within twenty years.' },
      { era: '1957 → 1962', head: 'Sputnik and Telstar', text: 'Sputnik 1 (1957) proved that a transmitter could be put above the atmosphere. Telstar (1962) carried the first live transatlantic television, lasting twenty minutes per pass because it was in low orbit. The value of geostationary orbit was immediately obvious.' },
      { era: '1965', head: 'Intelsat and the first commercial satellite', text: 'Syncom 3 carried the 1964 Tokyo Olympics live across the Pacific; Early Bird (Intelsat I) opened commercial service in 1965. Communications satellites became the first commercial use of space, and the reason a phone call across an ocean stopped being a luxury.' },
      { era: '1990s', head: 'The failure of the mega-constellations', text: 'Iridium and Globalstar launched low-orbit constellations for global phone service; Iridium famously needed 77 satellites and cost more than the market would bear. Technical success, business failure. The lesson: a constellation is a network whose economics must be designed alongside its orbits.' },
      { era: 'Now', head: 'Low orbit returns', text: 'Starlink and competitors built thousands of low-orbit satellites with cheap launch and phased-array antennas. Latency fell, coverage spread, and the sky became a crowded and contested engineering space.' }
    ],
    thinking: {
      idea: 'Orbit is a design choice with a fixed menu: low orbits give low latency and small coverage; high orbits give wide coverage and long delay.',
      moves: [
        { t: 'Choose the orbit from the user need', d: 'Latency, coverage, and power all trade against each other. The orbit is the design decision, and it constrains everything after it.' },
        { t: 'Budget the link', d: 'Transmit power, antenna gain, distance, and noise determine data rate. A satellite link is an arithmetic story, and a few dB decide everything.' },
        { t: 'Close the power loop on board', d: 'A satellite\'s power comes from its own panels and batteries; every subsystem competes for the same few kilowatts.' }
      ],
      tradeoff: 'Geostationary satellites need enormous ground antennas and 250 ms of delay; low orbits need thousands of satellites and constant handovers. Neither choice is free — only the failure mode differs.',
      question: 'What is the one-way travel time for a signal to a geostationary satellite and back?'
    },
    how: [
      { t: 'Launch and orbit', d: 'Rocket puts the satellite in position; onboard station-keeping keeps it there.' },
      { t: 'Power', d: 'Solar panels charge batteries for the eclipse period of each orbit.' },
      { t: 'Transponder', d: 'Receives, amplifies, changes frequency, and retransmits the signal.' },
      { t: 'Ground station', d: 'Large antennas, modems and network links connect the satellite to the world.' }
    ],
    failure: { name: 'Orbital debris and collision risk', year: '2009 → now', text: 'A defunct Russian satellite collided with an Iridium satellite in 2009, creating thousands of debris fragments. Space sustainability became an engineering requirement rather than an ethical footnote.', lesson: 'Shared environment problems emerge when individually rational designs multiply. Orbits must be managed the way fisheries and airspace are.' },
    numbers: [
      { v: '35,786 km', l: 'geostationary altitude — one orbit per day, fixed point in the sky' },
      { v: '~240 ms', l: 'one-way delay from Earth to geostationary orbit' },
      { v: '~550 km', l: 'typical altitude of modern low-orbit broadband constellations' }
    ],
    today: 'Satellites are how ships navigate, crops are monitored, weather is forecast and remote communities are connected — infrastructure the internet treats as a backup link.',
    quiz: [
      { q: 'A geostationary satellite stays fixed above one point because:', o: ['It has no velocity', 'Its orbit period matches the Earth\'s rotation', 'It is tethered', 'It is beyond gravity'], a: 1, why: 'At 35,786 km, a 24-hour period keeps it stationary relative to the ground.' },
      { q: 'The main disadvantage of geostationary satellites is:', o: ['Short lifetime', 'High latency and huge ground antennas', 'Poor coverage', 'Low power'], a: 1, why: 'The great distance adds ~240 ms delay one-way and requires large dishes.' },
      { q: 'Iridium is used here as an example of:', o: ['Technical failure', 'Technical success with a business model that could not sustain it', 'The first satellite', 'A launch failure'], a: 1, why: 'The system worked; the economics of a 77-satellite constellation did not.' }
    ],
    guidebook: 'Lecture 23',
    model: {
      name: 'Orbit, beam, ground station',
      hint: 'Select the uplink and the coverage footprint.',
      controls: [{ id: 'period', label: 'Orbital altitude', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 24,
    slug: 'simple-machines',
    domain: 'Machines',
    era: 'Antiquity → today',
    title: 'Simple Machines around the House',
    subtitle: 'Six ancient devices still doing the heavy lifting in a modern kitchen.',
    hero: { a: 'Ancient tricks,', b: 'modern kitchens.' },
    lede: 'The lever, the wheel, the pulley, the inclined plane, the wedge and the screw are not history. They are the reason a jar lid opens, a door swings, and a cork leaves a bottle.',
    story: [
      { era: 'c. 260 BCE', head: 'Archimedes names the lever trick', text: 'The Greeks articulated what every builder knew: a lever multiplies force at the expense of distance. Archimedes reportedly claimed a place to stand and he would move the earth — an image that captures the whole idea of mechanical advantage.' },
      { era: '1600s', head: 'The inclined plane becomes a science', text: 'Renaissance engineers analysed the wedge and the screw as varying forms of the same plane. Galileo showed that the trade was exact: what you gain in force you pay in distance. Work is conserved, and no machine has ever beaten the accounting.' },
      { era: '1870s', head: 'The kitchen becomes mechanical', text: 'Cranks, presses, can openers, corkscrews, and finally the geared tools of the industrial kitchen. Household appliances are a museum of simple machines: a crank in a can opener, a screw in a fruit press, a wheel and axle in a pepper grinder.' },
      { era: '1950s', head: 'Power tools, same logic', text: 'An electric drill simply replaces the hand on a screw. Mechanical advantage is now provided by the motor and gearbox, which is why the physics of torque is on every drill specification sheet.' },
      { era: 'Now', head: 'Ergonomics completes the picture', text: 'Modern design adds the last variable: the human. Jar lids have ribs for grip, scissors are angled for wrist posture, and a good tool is one whose mechanical advantage is well matched to the strength available.' }
    ],
    thinking: {
      idea: 'You can multiply force but never work. Choose what you want to pay: force or distance.',
      moves: [
        { t: 'Compute the ratio', d: 'Lever: effort arms ÷ load arm. Pulley: number of supporting strands. Inclined plane: length ÷ height. That one number explains the tool.' },
        { t: 'Match the machine to the human', d: 'The best mechanical advantage is the one whose force, speed, and direction fit the body that will use it.' },
        { t: 'Watch friction and stability', d: 'Real machines lose advantage to friction, and long levers tip. Efficiency and control are part of the design.' }
      ],
      tradeoff: 'More advantage means more travel and often more time. A long spanner loosens a stiff bolt slowly — which is why a power tool trades advantage for speed.',
      question: 'Pick up any tool in your kitchen and identify which simple machine it contains.'
    },
    how: [
      { t: 'Lever', d: 'A rigid bar pivoting on a fulcrum; class depends on where the pivot sits.' },
      { t: 'Wheel and axle', d: 'A rotation transfers force over distance; a bigger wheel gives more leverage.' },
      { t: 'Pulley', d: 'A rope over a wheel changes direction; a block system divides the load.' },
      { t: 'Inclined plane, wedge, screw', d: 'The same triangle bent into different shapes to move or hold. ' }
    ],
    failure: { name: 'Overloaded tools', year: 'every day', text: 'A lever used beyond its design load snaps at the fulcrum, and a screw thread stripped of its material holds nothing. Mechanical advantage multiplies the load on the machine as well as the force on the object.', lesson: 'Every machine that amplifies force also amplifies the consequences of misuse.' },
    numbers: [
      { v: 'F × d', l: 'constant work in any ideal machine — force times distance' },
      { v: 'MA = L / h', l: 'mechanical advantage of an inclined plane' },
      { v: '2πr', l: 'the distance a screw travels per turn, through the pitch' }
    ],
    today: 'Simple machines are how engineers think about everything larger: a bicycle, a crane and a car gearbox are all combinations of the same six ideas.',
    quiz: [
      { q: 'Mechanical advantage lets you:', o: ['Create energy', 'Trade distance for force', 'Reduce work', 'Eliminate friction'], a: 1, why: 'Work is conserved; you gain force by paying with distance.' },
      { q: 'A pulley system with four supporting rope strands has an ideal mechanical advantage of:', o: ['1', '2', '4', '8'], a: 2, why: 'The tension is shared across the strands, so the load divides by four.' },
      { q: 'A screw is best described as:', o: ['A rotating lever', 'An inclined plane wrapped around a cylinder', 'A wedge', 'A pulley with friction'], a: 1, why: 'The thread converts rotation into travel along a ramp.' }
    ],
    guidebook: 'Lecture 24',
    model: {
      name: 'The lever, live',
      hint: 'Move the fulcrum and watch the force change.',
      controls: [{ id: 'fulcrum', label: 'Fulcrum position', min: 0.1, max: 0.9, step: 0.01, value: 0.4, unit: '' }]
    }
  },
  {
    n: 25,
    slug: 'user-centered-design',
    domain: 'Machines',
    era: '1950s → today',
    title: 'User-Centered Design',
    subtitle: 'A tool is only good if the person who needs it can actually use it.',
    hero: { a: 'Design for', b: 'the hands.' },
    lede: 'The most common engineering failure is not a broken part; it is a product that works exactly as specified and does not fit a human being.',
    story: [
      { era: '1950s', head: 'The human factor appears', text: 'Aircraft crashes in the Second World War were often blamed on pilot error until engineers measured cockpit layouts and discovered that the controls made mistakes inevitable. Human factors became a discipline: design the machine around the body, not the other way round.' },
      { era: '1970s', head: 'The door that pushes when it says pull', text: 'Donald Norman later popularised the idea of "affordances": a door handle that invites pulling when the door must be pushed is a design error, not a user error. The user is never wrong about their own confusion.' },
      { era: '1980s', head: 'Universal design', text: 'Ronald Mace argued that design for disability improves design for everyone: ramps, lever handles, captions, and large buttons help the whole population in some situation. The curb cut is the classic example — invented for wheelchairs, used by everyone with a suitcase.' },
      { era: '1990s', head: 'Usability testing', text: 'Watching five people try to use a product reveals most of its problems. Testing moved design from taste to evidence, and it is now the cheapest and most reliable engineering instrument in a designer\'s toolkit.' },
      { era: 'Now', head: 'Inclusive design as engineering', text: 'Anthropometric data, cognitive load, error tolerance and accessibility standards are all measurable. Good design is not decoration applied late; it is a set of load-bearing decisions.' }
    ],
    thinking: {
      idea: 'Watch a real person do the real task. Every minute spent observing replaces an hour of speculation.',
      moves: [
        { t: 'Design for the edges', d: 'Solve for the smallest hand, the weakest grip, the least experienced user — the middle is served automatically.' },
        { t: 'Make errors recoverable', d: 'Undo, confirmation, and clear feedback are engineering requirements, not niceties. Assume mistakes and design the recovery.' },
        { t: 'Test early and cheaply', d: 'A cardboard model and five volunteers beat a polished product nobody has tried. Iteration is the cheapest form of quality.' }
      ],
      tradeoff: 'Every added feature is another thing to learn and another way to fail. Simplifying costs capability; complicating costs usability. The right answer is usually fewer, better-placed controls.',
      question: 'What is the hardest thing to use in your home, and why has nobody fixed it?'
    },
    how: [
      { t: 'Task analysis', d: 'Break the real job into steps and find where people actually struggle.' },
      { t: 'Anthropometry', d: 'Reach, grip, glare, posture: the body sets the constraints the design must meet.' },
      { t: 'Feedback and mapping', d: 'Controls should show their effect immediately and obviously.' },
      { t: 'Iteration', d: 'Prototype, observe, revise. Repeat more times than feels necessary.' }
    ],
    failure: { name: 'Three Mile Island control room', year: '1979', text: 'A stuck-open relief valve was not indicated on the control panel, and the operators misread the plant state for hours. The equipment worked; the interface misled the people.', lesson: 'In complex systems, an ambiguous interface is a safety hazard equivalent to a failed component.' },
    numbers: [
      { v: '5', l: 'users who will find most usability problems in a first test' },
      { v: '95th percentile', l: 'the body size designers usually target for reach and clearance' },
      { v: '1 : 100', l: 'typical cost ratio of fixing a design flaw before versus after release' }
    ],
    today: 'User-centred design is where engineering meets dignity: a well-designed object respects the person using it, and an ill-designed one quietly blames them.',
    quiz: [
      { q: 'A door with a handle that must be pushed is an example of:', o: ['Good affordance', 'A design mismatch between appearance and required action', 'A broken hinge', 'Ergonomic excellence'], a: 1, why: 'The handle\'s form invites the wrong action, causing avoidable error.' },
      { q: 'Universal design argues that:', o: ['Products should be identical for everyone', 'Designing for people with disabilities improves usability for all', 'Only experts should design', 'Accessibility is optional'], a: 1, why: 'Solutions for the edges of ability turn out to help everyone in some situation.' },
      { q: 'The Three Mile Island lesson is that:', o: ['Operators should be replaced', 'Misleading interfaces are as dangerous as faulty hardware', 'Control rooms do not matter', 'Nuclear plants cannot be safe'], a: 1, why: 'Unclear status indication led trained operators to the wrong conclusion.' }
    ],
    guidebook: 'Lecture 25',
    model: {
      name: 'Hand, tool, task',
      hint: 'Adjust the grip size and watch the tool fit change.',
      controls: [{ id: 'grip', label: 'Grip size', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 26,
    slug: 'internal-combustion-engine',
    domain: 'Machines',
    era: '1860 → today',
    title: 'The Internal Combustion Engine',
    subtitle: 'Four strokes, a hundred and sixty years, and the most consequential machine ever mass-produced.',
    hero: { a: 'Controlled', b: 'explosions.' },
    lede: 'An engine is a machine for turning the heat of burning fuel into rotation, four strokes at a time, a few thousand times a minute.',
    story: [
      { era: '1860', head: 'Lenoir\'s gas engine', text: 'Étienne Lenoir built a working internal combustion engine running on coal gas. It was inefficient and unreliable, but it proved that burning fuel inside the cylinder was practical. The idea was in place; the thermodynamics came later.' },
      { era: '1876', head: 'Otto\'s four-stroke cycle', text: 'Nikolaus Otto patented the four-stroke cycle: intake, compression, power, exhaust. Compressing the mixture before ignition was the key to efficiency, and the cycle still carries his name. Every petrol engine on Earth is a descendant.' },
      { era: '1892', head: 'Diesel\'s compression ignition', text: 'Rudolf Diesel designed an engine that compresses air so hard it ignites the fuel without a spark, achieving much higher compression and efficiency. He intended it for small workshops; it ended up in ships, trucks and power stations, where its thermal efficiency still wins.' },
      { era: '1908', head: 'The Model T', text: 'Ford\'s assembly line turned the car from a rich person\'s machine into a mass-produced object. The engine became the most-manufactured complex artifact in history, and the infrastructure of roads, fuel and repair followed it everywhere.' },
      { era: 'Now', head: 'Electrification and the last combustion era', text: 'Hybrids and electric vehicles are shrinking the engine\'s dominance in passenger cars, while ships, aircraft, and heavy equipment keep it. The engine will not disappear; it will become specialised and cleaner.' }
    ],
    thinking: {
      idea: 'Compression is efficient. The more you squeeze the mixture before it burns, the more of its heat becomes work — up to the point where it detonates instead.',
      moves: [
        { t: 'Follow the cycle', d: 'Intake, compression, combustion, expansion, exhaust. Each stroke has a purpose, and the machine must survive thousands per minute.' },
        { t: 'Raise the compression ratio', d: 'Thermal efficiency improves with compression, which is why diesel beats petrol and why knock limits petrol.' },
        { t: 'Manage the heat', d: 'Combustion makes enormous heat; cooling, lubrication and materials are what keep an engine together. The cooling system is not optional equipment.' }
      ],
      tradeoff: 'High compression gives efficiency and stress. Turbocharging adds power and heat. Every gain in output is a tax on materials, cooling, and emissions control.',
      question: 'How many times does a cylinder fire on your drive to work?'
    },
    how: [
      { t: 'Intake', d: 'Piston descends, drawing in air and fuel (or just air, in a diesel).' },
      { t: 'Compression', d: 'Piston rises, squeezing the mixture and raising its temperature.' },
      { t: 'Power', d: 'Spark or compression ignites it; expanding gas drives the piston down.' },
      { t: 'Exhaust and support', d: 'Burned gas leaves, and the crank, cooling and lubrication systems keep up.' }
    ],
    failure: { name: 'Engine knock and detonation', year: '1920s', text: 'Early high-compression engines destroyed themselves through uncontrolled detonation. Leaded petrol was added as an anti-knock agent in 1921 — a solution that poisoned a generation. The real answer, higher octane fuel and better combustion chamber design, took decades longer.', lesson: 'A fix that works today may be a disaster tomorrow. Ask what the additive, or the shortcut, costs later.' },
    numbers: [
      { v: '4', l: 'strokes per cycle; two crankshaft revolutions per power stroke' },
      { v: '~35%', l: 'typical thermal efficiency of a modern petrol engine' },
      { v: '~14.7 : 1', l: 'stoichiometric air–fuel ratio for petrol (by mass)' }
    ],
    today: 'The internal combustion engine is a masterclass in incremental engineering: a century of small improvements that together produced a 4× efficiency gain from the original designs.',
    quiz: [
      { q: 'In a four-stroke engine, power is produced during:', o: ['Intake', 'Compression', 'Combustion expansion', 'Exhaust'], a: 2, why: 'Only the expansion stroke delivers work; momentum carries the others.' },
      { q: 'Diesel engines are more efficient because:', o: ['They use more fuel', 'They use higher compression ratios', 'They have no pistons', 'They burn cooler fuel'], a: 1, why: 'Efficiency rises with compression ratio; diesel ignites by compression alone.' },
      { q: 'The knock problem is a limit on:', o: ['Engine speed', 'Compression ratio, because of pre-ignition', 'Cooling capacity', 'Fuel delivery'], a: 1, why: 'Fuel igniting early or unevenly limits how much you can compress the mixture.' }
    ],
    guidebook: 'Lecture 26',
    model: {
      name: 'Four strokes, animated',
      hint: 'Advance the crank and follow the cycle.',
      controls: [{ id: 'rpm', label: 'Engine speed', min: 0.05, max: 1, step: 0.01, value: 0.4, unit: '' }]
    }
  },
  {
    n: 27,
    slug: 'torque-power-transmission',
    domain: 'Machines',
    era: '1800s → today',
    title: 'Torque, Power, and Transmission',
    subtitle: 'Engines make rotation; wheels need leverage. A gearbox is the negotiation.',
    hero: { a: 'Turning force,', b: 'meeting resistance.' },
    lede: 'Torque is rotational push; power is the rate at which it does work. Almost every machine transmission is a device for trading one for the other at exactly the ratio the job needs.',
    story: [
      { era: '1800s', head: 'Gears move industry', text: 'Mills and factories were driven by line shafts and belts, with gears distributing power to machines at speeds they could use. Gear cutting became a precision industry, and the gearbox became the standard way to match a power source to a load.' },
      { era: '1894', head: 'The sliding gearbox', text: 'French pioneers Louis-René Panhard and Émile Levassor put a sliding-mesh gearbox in a car and moved the engine to the front. The gearbox allowed a small, high-speed engine to pull a heavy car from rest and still cruise efficiently.' },
      { era: '1928', head: 'Synchromesh', text: 'Cadillac introduced synchromesh so gears could be engaged smoothly, removing the need to double-clutch. Ergonomics and mechanics advanced together: a car is easiest to improve at the interfaces.' },
      { era: '2000s', head: 'Continuously variable', text: 'CVTs and dual-clutch transmissions replaced fixed ratios with effective infinity. The gains come from keeping the engine at its most efficient speed, which is a control achievement as much as a mechanical one.' },
      { era: 'Now', head: 'Electric drivetrains', text: 'Electric motors produce maximum torque from zero speed, so cars need far fewer ratios — often just one. The gearbox was a way of coping with an engine that was bad at low speed; remove the constraint and the gearbox shrinks.' }
    ],
    thinking: {
      idea: 'Power is torque times rotational speed. Fix one and the other follows, so the design question is always which you need where.',
      moves: [
        { t: 'Separate torque from power', d: 'Torque tells you what you can lift; power tells you how quickly you can do it. Confusing them is the most common mechanical mistake.' },
        { t: 'Choose the ratio from the load', d: 'Gears let a fast, weak input drive a slow, strong output. The ratio is determined by the load, not by the engine.' },
        { t: 'Match the operating point', d: 'An engine has a most-efficient speed. Good transmissions keep it near that point, which is why gear-count reduces fuel use.' }
      ],
      tradeoff: 'Low gear multiplies torque and costs speed; high gear does the opposite. Every ratio is a compromise between acceleration, top speed, and fuel use — three things a single gearbox must provide.',
      question: 'Why does a bicycle not need a gearbox but a car does?'
    },
    how: [
      { t: 'Torque', d: 'Force multiplied by lever arm, measured in newton-metres; the instantaneous twist available.' },
      { t: 'Power', d: 'Torque multiplied by angular velocity; the rate of doing work.' },
      { t: 'Gear ratio', d: 'Teeth counts set the speed and torque trade; a 3:1 reduction triples torque and cuts speed.' },
      { t: 'Clutch and differential', d: 'Manage engagement, and let both wheels turn at different speeds in a bend.' }
    ],
    failure: { name: 'Overgeared small engines', year: '—', text: 'A small engine geared too tall will labour at low speed, overheat, and burn more fuel than a properly geared larger unit. Torque at the wheel, not engine power, determines whether a vehicle can pull its own weight.', lesson: 'Specify at the output, not the input. What matters is what reaches the road.' },
    numbers: [
      { v: 'P = τω', l: 'power equals torque times angular velocity' },
      { v: '3.5 : 1', l: 'typical first-gear ratio in a manual car' },
      { v: '0 rpm', l: 'speed at which an electric motor delivers full torque' }
    ],
    today: 'Torque and power are the two numbers on every vehicle specification sheet, and understanding their relationship explains almost every drivetrain design decision in the following lectures.',
    quiz: [
      { q: 'Power equals torque multiplied by:', o: ['Distance', 'Angular velocity', 'Mass', 'Time'], a: 1, why: 'P = τω: the rate of doing work is rotational force times rotational speed.' },
      { q: 'A gearbox multiplies torque by:', o: ['Conserving both speed and torque', 'Trading speed for torque', 'Adding energy', 'Reducing friction'], a: 1, why: 'Gear ratios trade rotational speed for torque; power (minus losses) is constant.' },
      { q: 'Electric cars need fewer gears because:', o: ['They are lighter', 'Motors deliver full torque from zero speed', 'They have no wheels', 'They use CVTs'], a: 1, why: 'The low-speed torque problem that gearboxes solve does not exist for electric motors.' }
    ],
    guidebook: 'Lecture 27',
    model: {
      name: 'Gears and ratios',
      hint: 'Change the gear ratio and watch torque and speed trade places.',
      controls: [{ id: 'ratio', label: 'Gear ratio', min: 1, max: 10, step: 0.1, value: 3.5, unit: ':1' }]
    }
  }
];

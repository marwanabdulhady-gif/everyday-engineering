// Lectures 10–18: energy in the home (fuel, power, heat, air, efficiency)
export const LECTURES_2 = [
  {
    n: 10,
    slug: 'fossil-fuels',
    domain: 'Energy',
    era: '1859 → today',
    title: 'Fossil Fuels: Coal, Oil, and Natural Gas',
    subtitle: 'Sunlight, stored for three hundred million years, then spent in two.',
    hero: { a: 'Ancient sunlight,', b: 'on tap.' },
    lede: 'Coal, oil, and gas are the same gift in three grades of concentration — and the whole shape of the modern world is a graph of how cheaply we could dig it up.',
    story: [
      { era: '1709', head: 'Coal beats wood', text: 'Abraham Darby smelted iron with coke at Coalbrookdale, freeing industry from the limits of forests. Britain\'s coal seams were thick, shallow, and near navigable water — a geological lottery that happened to be won by the country that industrialised first.' },
      { era: '1859', head: 'Drake\'s well', text: 'Edwin Drake drilled 21 m into the ground at Titusville, Pennsylvania, and struck oil. Until then, petroleum was a nuisance that ruined salt wells. Within forty years it was kerosene for lamps, then petrol for engines, then the substrate of geopolitics.' },
      { era: '1949', head: 'Hydraulic fracturing', text: 'Engineers learned to crack tight rock with high-pressure fluid and prop the cracks open with sand. Combined with horizontal drilling after the 1980s, this turned previously uneconomic shale into producible reserves and rewrote the global energy map within a decade.' },
      { era: '1973', head: 'The price becomes a policy', text: 'The oil embargo showed that a physical commodity could be a political weapon. Industrialised countries responded with efficiency standards, strategic reserves, and a search for substitutes. Energy security became a design constraint on everything from cars to houses.' },
      { era: 'Now', head: 'Peak demand, not peak supply', text: 'The interesting question is no longer how much is left but how quickly demand can fall. Coal plants retire, gas becomes a balancing fuel for renewables, and oil concentrates in transport and petrochemicals. The engineering problem is managing the transition without blackouts.' }
    ],
    thinking: {
      idea: 'Follow the energy density. Every fuel choice is a comparison of how much work you get per kilogram, and what you pay for it in handling, transport, and emissions.',
      moves: [
        { t: 'Compare per kilogram', d: 'Wood, coal, oil, and gas differ by a factor of two or three in energy per kilo — and by much more in how much pollution each kilo carries.' },
        { t: 'Consider the infrastructure', d: 'A fuel is only as useful as the network that delivers it: rail for coal, pipelines for gas, tankers for oil. Infrastructure choices lock in fuels for decades.' },
        { t: 'Count the externalities', d: 'Price at the mine is not price at the hospital. Engineers are increasingly asked to internalise costs that used to be invisible.' }
      ],
      tradeoff: 'Dense, storable, transportable fuels made modern life possible; they also changed the atmosphere. There is no version of this trade-off that avoids choosing.',
      question: 'Which fossil fuel heats your home, and what path did it take to get there?'
    },
    how: [
      { t: 'Coal', d: 'Ancient swamp forests compressed into rock: mostly carbon, burned for heat and electricity.' },
      { t: 'Oil', d: 'Marine organisms cooked in sediment: a liquid mixture refined into fuels and chemicals.' },
      { t: 'Natural gas', d: 'Mostly methane, the lightest and cleanest-burning fossil fuel, moved by pipeline or as LNG.' },
      { t: 'Extraction', d: 'Mining, drilling, and fracturing: the technology that determines which deposits are worth anything.' }
    ],
    failure: { name: 'Deepwater Horizon', year: '2010', text: 'A blowout preventer failed to seal a well 1,500 m below the surface; eleven workers died and millions of barrels of oil entered the Gulf of Mexico.', lesson: 'As extraction moves to harder environments, the consequences of a single failed safety barrier scale with the depth.' },
    numbers: [
      { v: '~24 MJ/kg', l: 'energy density of coal' },
      { v: '~42 MJ/kg', l: 'energy density of crude oil — the highest of the common fuels' },
      { v: '1859', l: 'first commercial oil well, Titusville, Pennsylvania' }
    ],
    today: 'Fossil fuels still supply roughly four-fifths of world primary energy. The transition is not a switch but a long, unequal unwinding.',
    quiz: [
      { q: 'Which fuel has the highest energy per kilogram?', o: ['Wood', 'Coal', 'Crude oil', 'Natural gas'], a: 2, why: 'Oil packs roughly 42 MJ into a kilogram, well above coal and gas.' },
      { q: 'Hydraulic fracturing works by:', o: ['Dissolving rock', 'Cracking rock with fluid and propping the fractures open', 'Melting shale', 'Pumping water out'], a: 1, why: 'Fluid creates fractures; proppant (sand) holds them open so gas can flow.' },
      { q: 'The 1973 embargo showed that:', o: ['Fuel prices are stable', 'Energy supply is a geopolitical and design constraint', 'Coal is obsolete', 'Efficiency does not matter'], a: 1, why: 'It triggered efficiency standards, strategic reserves, and fuel diversification worldwide.' }
    ],
    guidebook: 'Lecture 10',
    model: {
      name: 'From seam to socket',
      hint: 'Trace the fuel chain and select each stage.',
      controls: [{ id: 'flow', label: 'Fuel flow', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 11,
    slug: 'power-from-coal',
    domain: 'Energy',
    era: '1882 → today',
    title: 'Power Generation from Coal',
    subtitle: 'Boil water, spin a magnet, and you have the design that still supplies a third of the world.',
    hero: { a: 'Boil water,', b: 'spin a magnet.' },
    lede: 'Almost every power plant you have ever used — coal, gas, nuclear, even some solar — is the same machine: a heat source, a working fluid, and a generator. The differences are all in the boiler.',
    story: [
      { era: '1882', head: 'Pearl Street Station', text: 'Thomas Edison opened the first commercial central power station on Pearl Street in Manhattan, burning coal to light a square mile of offices and homes. The insight was not the generator but the business model: centralise the machine, distribute the product.' },
      { era: '1900s', head: 'Scale and the Rankine cycle', text: 'Engineers learned that raising steam pressure and temperature raises efficiency. From 8 bar in 1900 to 300 bar supercritical steam today, each increment required new steels, new welding, and new instruments. The thermodynamics was known; the metallurgy was the hard part.' },
      { era: '1950s', head: 'The turbine gets serious', text: 'Multi-stage turbines, reheat cycles, and regenerative feedwater heating pushed thermal efficiency toward 40%. A modern coal unit is a cathedral of precision machinery whose blades turn at 3,000 rpm with millimetre clearances.' },
      { era: '1970s', head: 'Cleaning the exhaust', text: 'Acid rain forced the addition of scrubbers, electrostatic precipitators, and selective catalytic reduction. A modern plant is as much a chemical factory as a power station, removing sulphur, particulates, and nitrogen oxides before the gas leaves the stack.' },
      { era: 'Now', head: 'The last coal plant', text: 'Coal is declining in most of the world: cheap gas, cheap renewables, and carbon policy have made new coal uneconomic in many markets. The remaining question is how to retire the fleet without losing grid reliability.' }
    ],
    thinking: {
      idea: 'Every thermal plant is a heat engine: efficiency is set by the difference between hot and cold, and no amount of cleverness can beat the second law.',
      moves: [
        { t: 'Maximise the temperature difference', d: 'Hotter steam and colder condensers both help; the limits are materials on the hot side and the weather on the cold side.' },
        { t: 'Reject heat efficiently', d: 'A plant must dump about half its heat. Cooling towers and rivers are not an afterthought; they are half the plant.' },
        { t: 'Clean in the right order', d: 'Particulates, sulphur, then nitrogen oxides; each stage has an optimum temperature window. Sequence determines performance.' }
      ],
      tradeoff: 'Higher steam temperature means better efficiency and faster metal fatigue. Every degree is bought from the life of the boiler tubes.',
      question: 'Where does the waste heat from a power station near you go?'
    },
    how: [
      { t: 'Combustion', d: 'Pulverised coal burns like a gas, releasing heat into water-filled tubes.' },
      { t: 'Steam cycle', d: 'High-pressure steam expands through a turbine, then condenses and returns.' },
      { t: 'Generator', d: 'A spinning magnet induces current in stationary windings — the same principle since Faraday.' },
      { t: 'Emission control', d: 'Precipitators, scrubbers and catalysts remove pollutants from the flue gas.' }
    ],
    failure: { name: 'The 2003 North American blackout', year: '2003', text: 'A sagging line in Ohio tripped, and cascading failures left 55 million people without power in eight minutes. Large central plants make a grid efficient and also make it vulnerable to correlated failure.', lesson: 'Concentration of generation is a bet that the network between it and its customers will always hold.' },
    numbers: [
      { v: '~33–40%', l: 'thermal efficiency of a modern coal plant' },
      { v: '3,000 rpm', l: 'typical turbine speed on a 50 Hz grid' },
      { v: '~2/3', l: 'share of the coal\'s energy lost as waste heat' }
    ],
    today: 'The coal plant is the clearest illustration of the whole energy system in one building: fuel, combustion, heat, rotation, electricity, and emissions, all in a chain you can walk through.',
    quiz: [
      { q: 'A coal power station ultimately generates electricity by:', o: ['Burning coal to make electrons', 'Spinning a generator with steam', 'Chemical reaction in the coal', 'Solar absorption'], a: 1, why: 'Coal heats water; steam spins a turbine; the turbine spins a generator.' },
      { q: 'Plant efficiency is limited mainly by:', o: ['Generator size', 'The second law of thermodynamics and the hot–cold temperature difference', 'Coal quality alone', 'The length of the transmission line'], a: 1, why: 'No heat engine can convert all its heat to work; the Carnot limit sets the ceiling.' },
      { q: 'Electrostatic precipitators remove:', o: ['Sulphur dioxide', 'Fine particulates from flue gas', 'Nitrogen', 'Carbon dioxide'], a: 1, why: 'Charged plates attract ash particles before they reach the stack.' }
    ],
    guidebook: 'Lecture 11',
    model: {
      name: 'Boiler to generator',
      hint: 'Select a stage to see what happens to heat and steam.',
      controls: [{ id: 'load', label: 'Plant output', min: 0, max: 1, step: 0.01, value: 0.6, unit: '' }]
    }
  },
  {
    n: 12,
    slug: 'oil-gas-nuclear',
    domain: 'Energy',
    era: '1930s → today',
    title: 'Oil, Gas, and Nuclear Power',
    subtitle: 'Two ways to make heat without shovelling coal, and one that splits an atom.',
    hero: { a: 'Heat without', b: 'a coal shovel.' },
    lede: 'Gas plants can start in minutes; nuclear plants run for eighteen months without refuelling. Both are heat sources feeding the same steam turbine — and both changed the shape of the grid.',
    story: [
      { era: '1939', head: 'Fission is discovered', text: 'Hahn and Strassmann split uranium and found barium where it should not be. Meitner and Frisch explained the missing mass as energy. Within six years a reactor was critical under a Chicago football stand; within twenty, reactors were producing commercial power.' },
      { era: '1954', head: 'Obninsk and Calder Hall', text: 'The first grid-connected nuclear plant opened in the Soviet Union in 1954; Calder Hall in England followed in 1956. The technology promised electricity "too cheap to meter" — a prediction that ignored capital cost, waste, and the price of safety.' },
      { era: '1979', head: 'Three Mile Island', text: 'A stuck valve and confusing instrumentation led to a partial meltdown in Pennsylvania. Nobody died, but the accident changed regulation, training, and public consent for a generation. Human factors became a formal engineering discipline.' },
      { era: '1986 · 2011', head: 'Chernobyl and Fukushima', text: 'Chernobyl exposed the cost of an unsafe design culture; Fukushima showed that a beyond-design-basis tsunami could defeat multiple redundant safety systems. Both accidents narrowed the range of conditions that nuclear designs must survive, and widened the public\'s sense of what "safe" means.' },
      { era: 'Now', head: 'Small and modular', text: 'A new generation of small modular reactors aims to trade scale for factory repetition: smaller cores, passive cooling, standard parts. Meanwhile gas turbines provide the flexibility that variable renewables need. The grid of the future is a portfolio, not a single answer.' }
    ],
    thinking: {
      idea: 'Match the generator to the job. Baseload, load-following, and peaking are different jobs, and each has a machine that does it best.',
      moves: [
        { t: 'Ask what the grid needs', d: 'Steady demand, fast ramps, or spinning reserve. Then choose the technology — not the reverse.' },
        { t: 'Engineer the worst case', d: 'Nuclear design is defined by hypothetical accidents. Redundancy, containment, and passive safety are the architecture of refusing to be surprised.' },
        { t: 'Price the whole cycle', d: 'Fuel, construction, operation, decommissioning, and waste. Any technology compared on fuel cost alone will look better than it is.' }
      ],
      tradeoff: 'Nuclear has high capital cost and low fuel cost; gas has low capital cost and volatile fuel cost. Which is better depends on the price of money and the price of gas — a financial question hidden inside an engineering one.',
      question: 'What would it take for your city to run for a week without fossil fuels?'
    },
    how: [
      { t: 'Combined cycle gas', d: 'Burn gas in a turbine, then use the hot exhaust to raise steam for a second turbine: up to 60% efficient.' },
      { t: 'Reactor core', d: 'Fission heats water under pressure; control rods and coolant manage the chain reaction.' },
      { t: 'Steam and turbine', d: 'The same Rankine cycle as coal, but with a smaller, cleaner heat source.' },
      { t: 'Containment and cooling', d: 'Multiple barriers and backup cooling are the safety architecture of a nuclear plant.' }
    ],
    failure: { name: 'Fukushima Daiichi', year: '2011', text: 'A 15 m tsunami flooded the emergency generators of a plant designed for a smaller wave. Three reactors lost cooling and melted down; 150,000 people were evacuated.', lesson: 'Safety systems must survive the hazards that take out the safety systems. Defence in depth must include the power supply to defence in depth.' },
    numbers: [
      { v: '~60%', l: 'efficiency of a modern combined-cycle gas plant' },
      { v: '~1 g', l: 'of uranium fuel releases energy comparable to about a tonne of coal' },
      { v: '18–24 mo', l: 'refuelling interval for a typical large reactor' }
    ],
    today: 'The grid is becoming a portfolio manager: gas for flexibility, nuclear for firm low-carbon output, renewables for marginal cost, storage for the gaps between them.',
    quiz: [
      { q: 'A combined-cycle gas plant is efficient because:', o: ['Gas burns hotter than coal', 'It uses exhaust heat to raise steam for a second turbine', 'It has a bigger generator', 'It operates at lower pressure'], a: 1, why: 'Two turbines in series capture far more of the fuel\'s energy.' },
      { q: 'Fukushima highlighted that:', o: ['Nuclear power cannot be safe', 'Safety systems must be protected against the hazards that disable the site', 'Tsunamis are unpredictable', 'Containment is unnecessary'], a: 1, why: 'The generators that powered emergency cooling were destroyed by the same event they existed for.' },
      { q: 'Nuclear plants are typically used as:', o: ['Peaking plants', 'Baseload generators running steadily', 'Backup only', 'Emergency diesel'], a: 1, why: 'High capital and low fuel cost favour steady, high-output operation.' }
    ],
    guidebook: 'Lecture 12',
    model: {
      name: 'Reactor and combined cycle',
      hint: 'Compare the two heat sources feeding the same kind of turbine.',
      controls: [{ id: 'output', label: 'Electrical output', min: 0, max: 1, step: 0.01, value: 0.65, unit: '' }]
    }
  },
  {
    n: 13,
    slug: 'renewable-electricity',
    domain: 'Energy',
    era: '1880s → today',
    title: 'Renewable Sources of Electricity',
    subtitle: 'Wind and sun arrive free, dilute, and on their own schedule — which is the whole problem.',
    hero: { a: 'Free fuel,', b: 'variable supply.' },
    lede: 'Renewables change the design question from "how much can we generate?" to "how do we balance a grid whose fuel arrives when it likes?"',
    story: [
      { era: '1882', head: 'The first rooftop solar array', text: 'Charles Fritts built selenium photovoltaic cells and, within a year, New Yorkers were running a rooftop array in 1884. It produced a fraction of a percent efficiency, but the idea — generate where you consume — was a century ahead of the hardware.' },
      { era: '1941', head: 'The first megawatt wind turbine', text: 'Grandpa\'s Knob in Vermont ran a 1.25 MW turbine for a few weeks before a bearing failed. The machine proved the aerodynamics and exposed the materials problem: fatigue is the enemy of wind power, not wind itself.' },
      { era: '1954', head: 'Silicon turns the corner', text: 'Bell Labs demonstrated a 6% efficient silicon cell. Space programmes paid for the early learning curve; every satellite launched made the technology cheaper for everyone else. Efficiency climbed steadily toward today\'s 22–24% commercial modules.' },
      { era: '1970s–90s', head: 'Policy creates an industry', text: 'Oil shocks and feed-in tariffs in Denmark, Germany and California created markets before the technology was cheap. Subsidy was not a mistake — it was deliberately buying down a cost curve. By the 2010s, solar and wind were winning auctions without support in sunny, windy places.' },
      { era: 'Now', head: 'The integration problem', text: 'A grid can absorb some variable generation simply because it is big. Beyond that, it needs flexibility: storage, interconnection, demand response, and forecasting. Renewables did not make the grid simpler; they made it a control problem.' }
    ],
    thinking: {
      idea: 'Renewables are a resource, not a machine. Find where the resource is strongest, then design the system that moves and stores its output.',
      moves: [
        { t: 'Measure the resource', d: 'Wind speed cubed, solar irradiance, water head. Site selection dominates every downstream design decision.' },
        { t: 'Smooth with geography', d: 'Wind and sun vary locally but are far steadier across a continent. Interconnection is the cheapest storage.' },
        { t: 'Design for the residual', d: 'The hard part is not the average day but the worst week: the design question becomes how to cover the deficit.' }
      ],
      tradeoff: 'Low marginal cost and zero fuel cost, but high upfront cost and variable output. Cheap energy can still make an expensive system if the backup is idle 90% of the time.',
      question: 'If your roof were a power plant, how much of your electricity could it actually supply in January?'
    },
    how: [
      { t: 'Photovoltaics', d: 'Light excites electrons in silicon, producing current with no moving parts.' },
      { t: 'Wind turbine', d: 'Extracts kinetic energy from moving air; output scales with the cube of wind speed.' },
      { t: 'Hydro', d: 'Falling water spins a turbine — the oldest and most dispatchable renewable.' },
      { t: 'Geothermal and biomass', d: 'Heat from the earth or from plants; firm, but limited by geology and land.' }
    ],
    failure: { name: 'The 2021 Texas winter storm', year: '2021', text: 'Extreme cold disabled gas supply, wind turbines, and thermal plants simultaneously, leaving 4.5 million people without power and killing more than 200 people. The failure was systemic: unweatherised infrastructure across all technologies.', lesson: 'All energy systems must be designed for their local extreme, not for the average of their vendors\' brochures.' },
    numbers: [
      { v: 'v³', l: 'wind power rises with the cube of wind speed' },
      { v: '~20%', l: 'typical commercial solar module efficiency' },
      { v: '1 kW', l: 'peak rooftop capacity per ~5 m² of module in good sunlight' }
    ],
    today: 'Solar and wind are now the cheapest new electricity in much of the world. The bottleneck has moved from generation to transmission, storage, and permitting.',
    quiz: [
      { q: 'Wind power output scales with:', o: ['Wind speed', 'The square of wind speed', 'The cube of wind speed', 'The height only'], a: 2, why: 'Kinetic energy flux rises with v², and mass flow with v, so power rises with v³.' },
      { q: 'The main grid challenge from variable renewables is:', o: ['Their high fuel cost', 'Balancing supply and demand hour by hour', 'Their poor efficiency', 'Their short lifetimes'], a: 1, why: 'Fuel is free but not controllable, so flexibility must come from elsewhere.' },
      { q: 'Texas 2021 showed that:', o: ['Wind is unreliable', 'Extreme weather must be designed for across all technologies', 'Gas is always reliable', 'Grids cannot be weatherised'], a: 1, why: 'Every technology on the system failed because none was designed for that local extreme.' }
    ],
    guidebook: 'Lecture 13',
    model: {
      name: 'Wind, sun, and the grid',
      hint: 'Change the wind and light, and watch how much the grid can absorb.',
      controls: [{ id: 'renew', label: 'Renewable share', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 14,
    slug: 'power-transmission-grid',
    domain: 'Energy',
    era: '1880s → today',
    title: 'Electrical Power Transmission: The Grid',
    subtitle: 'Why high voltage, why alternating current, and why the whole continent is one machine.',
    hero: { a: 'One machine,', b: 'a continent wide.' },
    lede: 'A power grid is the largest machine humans have built. It works because every generator on it turns in step — and it fails when that stops being true.',
    story: [
      { era: '1880s', head: 'The war of the currents', text: 'Edison\'s direct current could not travel far without fat copper cables. Tesla\'s and Westinghouse\'s alternating current could be stepped up to high voltage for transmission and back down for use, so a plant could serve a whole city. AC won for a simple reason: transformers.' },
      { era: '1895', head: 'Niagara and Buffalo', text: 'The Adams Power Plant at Niagara Falls sent power 42 km to Buffalo over three-phase AC lines. For the first time, generating capacity and consumption could be geographically separate. That separation is the reason cities can be big and generators can be far away.' },
      { era: '1950s', head: 'Extra-high voltage', text: 'As transmission voltage rose — 345 kV, 500 kV, then 765 kV — losses fell and capacity soared. But high-voltage lines need wide rights-of-way, taller towers, and better insulation. Every volt gained has a landscape cost.' },
      { era: '1965', head: 'The first big blackout', text: 'A relay mis-operation in Ontario cascaded through the Northeast, leaving 30 million people in the dark. The lesson was structural: interconnected grids are efficient but also let failure travel. Regional reliability councils, and later NERC, were created in response.' },
      { era: 'Now', head: 'HVDC and the continental superhighway', text: 'High-voltage direct current can move bulk power over 1,000 km with lower losses and lets asynchronous grids connect. China\'s ±1,100 kV lines and subsea interconnectors between countries are turning a continent into one dispatchable market.' }
    ],
    thinking: {
      idea: 'Transmission is an economics problem expressed in copper: losses fall with the square of voltage, so distance becomes cheaper the more you spend on insulation and towers.',
      moves: [
        { t: 'Raise the voltage', d: 'Line losses fall as V² rises for a given power, which is why long-haul power travels at hundreds of kilovolts.' },
        { t: 'Match supply to load with markets', d: 'Power can move at the speed of light, so the grid is dispatched economically and instantaneously. Prices coordinate millions of decisions without anyone being in charge.' },
        { t: 'Protect against cascade', d: "Each line's trip must not overload its neighbours: that is the difference between a fault and a blackout." }
      ],
      tradeoff: 'Interconnection shares reserve and reduces total cost, but couples failure. The engineering answer is not less connection but better protection, faster islanding, and controlled separation.',
      question: 'Where is the nearest power plant to you, and why is it not in the city centre?'
    },
    how: [
      { t: 'Step-up transformer', d: 'Raises generator voltage for transmission; the same principle, run in reverse, at the neighbourhood level.' },
      { t: 'Transmission lines', d: 'High-voltage conductors on towers; the air itself is the insulator.' },
      { t: 'Substation and switchyard', d: 'Protection, switching, and reduction of voltage to distribution levels.' },
      { t: 'Frequency control', d: 'Generation must match load within seconds; frequency is the system-wide signal of balance.' }
    ],
    failure: { name: 'Northeast blackout', year: '2003', text: 'A software fault and a failed alarm left operators unaware as lines sagged into trees and tripped. 55 million people lost power across eight US states and Ontario.', lesson: 'Visibility is a safety system. Operators who cannot see the state of the grid cannot save it.' },
    numbers: [
      { v: '400 kV', l: 'typical European transmission voltage (up to 1,100 kV HVDC in China)' },
      { v: '50 / 60 Hz', l: 'the two world mains frequencies' },
      { v: '~300,000 km', l: 'length of the US high-voltage transmission network' }
    ],
    today: 'The grid is being rebuilt for a world where generation is small, variable, and much more spread out — a hundred-year-old network designed for the opposite.',
    quiz: [
      { q: 'AC won the "war of the currents" mainly because:', o: ['It was invented later', 'Transformers can raise and lower AC voltage efficiently', 'It is more lethal', 'It needs no wires'], a: 1, why: 'Efficient transformation let a single plant serve distant customers.' },
      { q: 'Transmission losses for a given power fall when:', o: ['Current increases', 'Voltage increases', 'Frequency decreases', 'Cable gets thinner'], a: 1, why: 'For the same power, higher voltage means lower current, and losses scale with I².' },
      { q: 'A cascade failure happens when:', o: ['Lightning strikes', 'One line\'s outage overloads the next, causing it to trip', 'Frequency is too high', 'Demand drops'], a: 1, why: 'Preventing cascade is the central challenge of grid protection.' }
    ],
    guidebook: 'Lecture 14',
    model: {
      name: 'Stepping up, stepping down',
      hint: 'Follow the power from generator to house voltage.',
      controls: [{ id: 'load', label: 'Grid load', min: 0, max: 1, step: 0.01, value: 0.55, unit: '' }]
    }
  },
  {
    n: 15,
    slug: 'electrical-distribution',
    domain: 'Energy',
    era: '1880s → today',
    title: 'Electrical Power Distribution',
    subtitle: 'The last kilometre, where three wires in the air become the sockets in a room.',
    hero: { a: 'The last', b: 'kilometre.' },
    lede: 'Distribution is the part of the grid you actually touch: the pole outside, the transformer on it, the copper in your wall, and the panel in your basement.',
    story: [
      { era: '1880s', head: 'The street becomes electrical', text: 'As DC systems were replaced by AC, distribution changed from a few wires serving a district to a tree: substations feeding feeders, feeders feeding transformers, transformers feeding houses. The tree shape is still the basic logic of every neighbourhood network.' },
      { era: '1930s', head: 'Rural electrification', text: 'Farm electrification programmes in the US and Europe pushed lines into low-density territory where each connection paid back slowly. It was an explicit political decision that a grid should cover geography, not just profit — and it transformed rural life within a decade.' },
      { era: '1950s', head: 'The pole and the transformer', text: 'Distribution engineering became a precise art of sizing: conductor gauges, fuse coordination, and transformer capacity balancing cost against voltage drop at the far end. A badly balanced feeder shows up as dull lights on the last street.' },
      { era: '1990s', head: 'Reliability gets a number', text: 'Outage statistics became engineering targets: SAIDI, SAIFI, and CAIDI measure duration and frequency of interruptions. Utilities discovered that almost all customer outages came from distribution, not generation.' },
      { era: 'Now', head: 'The grid gets two-way', text: 'Rooftop solar, batteries, and electric cars push power upstream at the very end of the network. Protection designed for one-way flow has to become smarter, and the distribution operator becomes a small-scale system operator with millions of participants.' }
    ],
    thinking: {
      idea: 'Distribution is a tree with a long thin nerve ending. Voltage drop and fault protection at the far end dictate the whole design.',
      moves: [
        { t: 'Design for the far point', d: 'The last customer on the feeder is the design case for voltage; the nearest is the case for fault current.' },
        { t: 'Coordinate the protection', d: 'A fuse must blow before the line breaker so that one fault darkens a house, not a block. Selectivity is a hierarchy of failure.' },
        { t: 'Balance the demand', d: 'Spread load evenly across three phases; imbalance means wasted capacity and a hot neutral.' }
      ],
      tradeoff: 'More copper means better voltage and more cost. Utilities optimise between conductor size, transformer placement, and acceptable flicker at the far end.',
      question: 'What kind of transformer serves your building, and how many homes are behind it?'
    },
    how: [
      { t: 'Step-down transformer', d: 'Reduces medium voltage to the 230 V or 120 V used by sockets.' },
      { t: 'Service panel', d: 'Splits supply into circuits and provides breakers against overload and short circuit.' },
      { t: 'Grounding', d: 'Ties the neutral to earth so that fault current has a safe path.' },
      { t: 'Protective devices', d: 'Fuses, reclosers and breakers isolate faults so the rest stays energised.' }
    ],
    failure: { name: 'The 1977 New York blackout', year: '1977', text: 'Lightning triggered a cascade across a badly maintained network with weak protection coordination; looting and fire followed 25 hours of darkness.', lesson: 'Distribution reliability is mostly about maintenance and reverse-engineered protection — unglamorous work that prevents spectacular failure.' },
    numbers: [
      { v: '230 / 400 V', l: 'European household and three-phase supply' },
      { v: '120 / 240 V', l: 'US household supply (split single phase)' },
      { v: '±5%', l: 'typical tolerable voltage variation at a customer\'s socket' }
    ],
    today: 'The distribution network is where renewable energy meets ordinary life: it is where rooftop generation, charging, heat pumps and demand response all land.',
    quiz: [
      { q: 'Distribution transformers are usually connected:', o: ['Star-delta with grounded neutral', 'In a ring only', 'Across phases to supply houses from medium voltage', 'Directly to generation'], a: 2, why: 'Household supply requires a neutral; distribution transformers step down and provide it.' },
      { q: 'Selective protection means:', o: ['Every fuse is the same rating', 'The nearest device clears the fault and the rest stay closed', 'The breaker always trips', 'Protection is optional'], a: 1, why: 'Coordination limits the outage to the smallest affected zone.' },
      { q: 'Most customer outages are caused by:', o: ['Generation failure', 'Distribution faults', 'Transmission towers', 'Inverters'], a: 1, why: 'The last few kilometres of the grid are exposed to trees, vehicles, weather and animals.' }
    ],
    guidebook: 'Lecture 15',
    model: {
      name: 'Feeder to socket',
      hint: 'Select components of the service path.',
      controls: [{ id: 'load', label: 'Neighbourhood load', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 16,
    slug: 'everyday-thermodynamics',
    domain: 'Comfort',
    era: '1850s → today',
    title: 'Everyday Thermodynamics: Refrigeration',
    subtitle: 'A fridge does not create cold; it moves heat and throws it away.',
    hero: { a: 'Moving heat,', b: 'not making cold.' },
    lede: 'Every refrigerator, air conditioner, and heat pump is the same machine: a compressor, two heat exchangers, and a throttling valve, running in a loop.',
    story: [
      { era: '1755', head: 'Cold from evaporation', text: 'William Cullen produced ice by evaporating ether in a vacuum, revealing the principle that would power the industry: evaporation absorbs heat. It took another century of chemistry to build a machine around it.' },
      { era: '1834', head: 'Jacob Perkins\'s vapour-compression loop', text: 'Perkins patented a closed cycle with a compressor, condenser, and evaporator — essentially the architecture in your kitchen today. Industry ignored it; ice was still shipped from lakes.' },
      { era: '1856', head: 'Carrier and comfort cooling', text: 'Willis Carrier designed equipment to control humidity in a printing plant in 1902 and later popularised comfort air conditioning. Cooling and dehumidification turn out to be the same process: cooling a surface below the dew point wrings moisture out of the air.' },
      { era: '1930s', head: 'Refrigerants get safer', text: 'Early machines used ammonia, ether, and sulphur dioxide — toxic or explosive. Freons were introduced as safe alternatives and made domestic fridges universal. Later science revealed CFCs destroy stratospheric ozone, and the Montreal Protocol in 1987 phased them out — a lesson in how today\'s safe choice can become tomorrow\'s hazard.' },
      { era: 'Now', head: 'The heat pump reverses the function', text: 'Run the loop in reverse and the same machine heats a house by moving ambient heat indoors, delivering two to four units of heat per unit of electricity. A technology invented to cool food became the most efficient way to warm a home.' }
    ],
    thinking: {
      idea: 'Refrigeration moves heat from cold to hot; it costs energy to move heat uphill, but it is far cheaper than making heat from scratch.',
      moves: [
        { t: 'Follow the thermodynamic cycle', d: 'Compress → condense → expand → evaporate. Changes of state carry far more heat than simple temperature changes.' },
        { t: 'Judge by coefficient of performance', d: 'COP = heat moved ÷ work supplied. A good heat pump reaches 3–4; a resistance heater can only ever be 1.' },
        { t: 'Watch the temperature lift', d: 'The bigger the difference you must create, the harder the compressor works and the lower the efficiency.' }
      ],
      tradeoff: 'Efficiency depends on the gap between indoor and outdoor temperature — exactly the wrong way round for a heat pump on a very cold day. Designers add backup heat, careful insulation, or ground-source loops to soften the curve.',
      question: 'Where does the heat from the back of your fridge actually go?'
    },
    how: [
      { t: 'Evaporator', d: 'Low-pressure refrigerant boils, absorbing heat from the fridge or the room.' },
      { t: 'Compressor', d: 'Raises the refrigerant\'s pressure and temperature so it can give up heat.' },
      { t: 'Condenser', d: 'Rejects the heat (plus the compressor work) to the outside air.' },
      { t: 'Expansion valve', d: 'Throttles the pressure back down and the cycle repeats.' }
    ],
    failure: { name: 'The CFC and HFC dilemma', year: '1987 → now', text: 'Refrigerants that were safe for hardware were destructive for the ozone layer — then their replacements were found to be powerful greenhouse gases. The Montreal Protocol avoided up to 2.5 °C of warming, yet HFCs still need phasing down.', lesson: 'A refrigerant must be judged across its whole life: performance, safety, atmosphere, and disposal.' },
    numbers: [
      { v: 'COP 3–4', l: 'typical modern heat pump performance' },
      { v: '~1000×', l: 'heat absorbed when refrigerant boils versus warming it up, per unit mass' },
      { v: '1987', l: 'Montreal Protocol — the most successful environmental treaty ever' }
    ],
    today: 'Heat pumps are the single most effective decarbonising technology for buildings, and the reason a refrigerator is now the best teaching machine in the house.',
    quiz: [
      { q: 'A refrigerator cools food by:', o: ['Creating cold', 'Moving heat from inside to outside', 'Blocking heat entirely', 'Burning fuel'], a: 1, why: 'It pumps heat uphill; the back of the fridge is where that heat goes.' },
      { q: 'A coefficient of performance of 3 means:', o: ['33% efficiency', 'Three units of heat moved per unit of electrical input', 'Heat is lost three times', 'It needs three compressors'], a: 1, why: 'COP is a ratio of heat moved to work supplied, and can exceed 1.' },
      { q: 'Montreal Protocol is significant because:', o: ['It banned refrigerators', 'It phased out ozone-depleting refrigerants worldwide', 'It introduced heat pumps', 'It set efficiency standards'], a: 1, why: 'It is the most successful environmental treaty ever and prevented severe global warming.' }
    ],
    guidebook: 'Lecture 16',
    model: {
      name: 'The vapour-compression loop',
      hint: 'Follow the refrigerant and select each stage of the cycle.',
      controls: [{ id: 'lift', label: 'Temperature lift', min: 0, max: 1, step: 0.01, value: 0.45, unit: '' }]
    }
  },
  {
    n: 17,
    slug: 'hvac',
    domain: 'Comfort',
    era: '1902 → today',
    title: 'Heating, Ventilating, and Air-Conditioning',
    subtitle: 'Comfort is a four-dimensional product: temperature, humidity, air movement, and cleanliness.',
    hero: { a: 'Comfort is', b: 'engineered.' },
    lede: 'HVAC is the most personal engineering system in a building: it is the difference between a room that feels right and one that merely reads the right number on a thermometer.',
    story: [
      { era: '1885', head: 'Steam heat for every floor', text: 'Radiators fed by gravity circulation replaced the fireplace as the primary heater of the middle-class home. Heat became invisible: no wood, no coal smoke in the room, no labour. That invisibility is what made temperature a controllable variable instead of a domestic chore.' },
      { era: '1902', head: 'Carrier and the humidity problem', text: 'A printing plant needed consistent humidity to keep paper from warping. Willis Carrier\'s solution — blowing air over cooling coils — worked so well that "air conditioning" soon meant comfort rather than manufacturing. Once indoor air could be cooled treated, the whole geography of modern life changed.' },
      { era: '1970s', head: 'The sick building', text: 'Sealed, energy-efficient office buildings with inadequate ventilation produced a generation of complaints: headaches, fatigue, and "sick building syndrome". Air quality stopped being a comfort issue and became a health and productivity one, at roughly measurable cost.' },
      { era: '2000s', head: 'Efficiency and variable speed', text: 'Inverter compressors and variable-air-volume systems replaced on/off cycling, decoupling comfort from energy consumption. A good system runs continuously at part load instead of starting and stopping noisily.' },
      { era: 'Now', head: 'Ventilation as a health system', text: 'After 2020, fresh air became a design parameter measured in litres per second per person. Filtration, CO₂ sensing and demand-controlled ventilation are now standard in good buildings — comfort with a respiratory justification.' }
    ],
    thinking: {
      idea: 'Comfort is a coupled problem. A dry room at 24 °C feels different from a humid one at 24 °C — design for the occupant, not the thermostat.',
      moves: [
        { t: 'Control humidity and temperature together', d: 'Cooling to dehumidify conflicts with comfort at the same set point; the system needs the right sequence.' },
        { t: 'Use air movement', d: 'Moving air increases heat loss from skin. Fans deliver comfort at higher set-points for a fraction of the energy of a compressor.' },
        { t: 'Ventilate to a measured standard', d: 'Litres per second per person, and a CO₂ ceiling. Fresh air is not a comfort extra; it is a health requirement.' }
      ],
      tradeoff: 'Sealing to save energy conflicts with ventilating for health. Heat recovery ventilation exists precisely to resolve this: fresh air without throwing away the heat.',
      question: 'Where does the air in your home come from when every window is shut?'
    },
    how: [
      { t: 'Heating and cooling', d: 'Furnaces, boilers and heat pumps add or remove heat via air or water.' },
      { t: 'Distribution', d: 'Ducts or pipes carry conditioned air/water; design determines noise, balance and loss.' },
      { t: 'Ventilation', d: 'Exhaust fans or balanced ERV/HRV systems exchange stale air for fresh.' },
      { t: 'Filtration', d: 'Removes particles and some pathogens; efficiency is measured by MERV or HEPA ratings.' }
    ],
    failure: { name: 'Poorly designed duct systems', year: '1970s–2000s', text: 'Ducts routed through unconditioned attics leak 20–30% of the air they carry, and unbalanced returns produce pressure differences that suck insulation, moisture and soil gases into the house.', lesson: 'Distribution is not plumbing afterthought; the duct is where comfort and indoor air quality are actually decided.' },
    numbers: [
      { v: '~8 L/s', l: 'fresh air per person in typical residential ventilation' },
      { v: '20–26 °C', l: 'comfortable indoor temperature range depending on humidity and clothing' },
      { v: '~30%', l: 'of duct air that can leak in a badly built attic duct system' }
    ],
    today: 'HVAC is being reframed as airquality engineering: filters, sensors, and ventilation rates now matter as much to occupants as temperature does.',
    quiz: [
      { q: 'Comfort depends on more than temperature; the other key variables are:', o: ['Colour and light', 'Humidity, air movement and cleanliness', 'Ceiling height only', 'Building age'], a: 1, why: 'All four together determine how a room feels.' },
      { q: 'Heat-recovery ventilation solves the conflict between:', o: ['Heating and cooling', 'Sealing for energy and ventilating for health', 'Duct size and noise', 'Cost and aesthetics'], a: 1, why: 'It brings in fresh air while recovering the heat of the outgoing air.' },
      { q: 'Duct leakage in unconditioned space is a problem because:', o: ['It is loud', 'Energy is wasted and pressure imbalance can bring pollutants indoors', 'It shortens fan life', 'It adds humidity outdoors'], a: 1, why: 'Leaky ducts waste conditioning and can create depressurisation that draws in contaminants.' }
    ],
    guidebook: 'Lecture 17',
    model: {
      name: 'Air handling, end to end',
      hint: 'Adjust the set point and watch the system balance humidify, cool and ventilate.',
      controls: [{ id: 'setpoint', label: 'Set point', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  },
  {
    n: 18,
    slug: 'home-energy-efficiency',
    domain: 'Comfort',
    era: '1973 → today',
    title: 'Home Energy Efficiency',
    subtitle: 'The cheapest kilowatt-hour is the one you never needed.',
    hero: { a: 'The cheapest', b: 'kilowatt-hour.' },
    lede: 'Efficiency is not deprivation. It is the discovery that most of the energy a house uses was never doing useful work in the first place.',
    story: [
      { era: '1973', head: 'The shock that changed the walls', text: 'Energy prices quadrupled in a year, and a house\'s fuel bill became its most discussed number. Utilities began hiring efficiency consultants, and the idea appeared that the cheapest new power plant might be a better attic.' },
      { era: '1977', head: 'The blower door', text: 'A fan in a temporary doorframe can measure how leaky a house is. The blower door turned domestic energy from folklore into measurement: most houses leak far more than their owners expect, in places nobody has ever looked.' },
      { era: '1992', head: 'Energy Star and the labels', text: 'Third-party labels let consumers compare appliances on a common scale, and manufacturers started designing to the label. Standards moved the market faster than price signals alone: minimum efficiency standards have arguably saved more energy than any rebate programme.' },
      { era: '2000s', head: 'The whole-house view', text: 'Audits moved from plugging single holes to treating the house as a system: air sealing, duct sealing, insulation, windows, and appliances tested and prioritised by return on cost. The "home performance" industry was born.' },
      { era: 'Now', head: 'Electrify, then measure', text: 'Heat pumps, induction cooking, and electric vehicles shift the fuel source from the house to the grid. Efficiency now means using the right amount of electricity at the right time — a comfort, cost and carbon question at once.' }
    ],
    thinking: {
      idea: 'Rank by cost of saved energy. The order of measures matters more than the enthusiasm of the installer.',
      moves: [
        { t: 'Measure before you buy', d: 'A blower-door test and an infrared scan cost less than a window replacement and often find a cheaper saving.' },
        { t: 'Seal, insulate, then generate', d: 'Reducing load is always cheaper than supplying it. Solar on a leaky house is a subsidy for waste.' },
        { t: 'Do the whole assembly', d: 'Insulation without air sealing and ventilation creates moisture problems. Efficiency measures are a system, and the system must be designed together.' }
      ],
      tradeoff: 'Deep efficiency costs more upfront and pays back over decades; cheap measures pay back in months but have limits. The right mix depends on how long you will stay — which is not an engineering variable, but it dictates the engineering answer.',
      question: 'What is the payback period of your home\'s least efficient appliance?'
    },
    how: [
      { t: 'Air sealing', d: 'Closing the biggest leaks — attic penetrations, rim joists, recessed lights — often beats any other dollar.' },
      { t: 'Insulation', d: 'Slows conduction; performance depends on continuity and on installation quality.' },
      { t: 'Duct and pipe sealing', d: 'Stops conditioned air and hot water losing their value in unconditioned space.' },
      { t: 'Appliances and lighting', d: 'LEDs and heat-pump dryers cut end-use energy without changing behaviour.' }
    ],
    failure: { name: 'The tight-house-without-ventilation mistake', year: '1980s', text: 'Heavily sealed homes without fresh-air systems accumulated moisture and indoor pollutants, producing mould and health complaints that set back the efficiency industry for a decade.', lesson: 'Every efficiency measure removes a hidden in-built ventilation benefit; replace it deliberately.' },
    numbers: [
      { v: '3–4 ACH50', l: 'typical air-tightness target for a new efficient home (air changes at 50 Pa)' },
      { v: '~60%', l: 'of household energy goes to heating and cooling in a typical home' },
      { v: '1 : 10', l: 'typical cost ratio between saving a kWh and generating one' }
    ],
    today: 'Efficiency is no longer a sacrifice: it is the most reliable capacity source available to a utility, and the only one with no fuel or land requirement.',
    quiz: [
      { q: 'A blower door test measures:', o: ['Indoor air quality', 'Whole-house air leakage', 'Insulation value', 'Temperature distribution'], a: 1, why: 'It depressurises the house and measures how much air leaks in.' },
      { q: 'Why seal before insulating?', o: ['It is more expensive', 'Air movement defeats insulation, and sealing is cheaper', 'Insulation seals air anyway', 'It is required by code'], a: 1, why: 'Leakage carries far more heat than conduction, and the fix is cheaper.' },
      { q: 'A sealed house without ventilation can suffer:', o: ['Structural uplift', 'Moisture buildup and indoor pollutants', 'Increased heating cost', 'Loss of fire protection'], a: 1, why: 'Moisture and pollutants accumulate when indoor air has no route out.' }
    ],
    guidebook: 'Lecture 18',
    model: {
      name: 'Where the heat escapes',
      hint: 'Seal leaks and add insulation to see the heat-loss signature change.',
      controls: [{ id: 'leak', label: 'Air leakage', min: 0, max: 1, step: 0.01, value: 0.5, unit: '' }]
    }
  }
];

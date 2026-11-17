// Everyday Engineering — v3.6 per-model disassembly plans.
// Every one of the 50 models has its own ordered removal sequence, an
// explicit direction and travel for each step, and a caption built from the
// real part vocabulary. SceneMount resolves part ids to its pickable leaves,
// so no model file needs to know about the exploded view.
// Generated from the live part inventory (id / title / world centre).
// PROVISIONAL: directions and order are inferred from part names and
// world centres. They are teaching sequences, not measured assembly
// drawings or verified mechanical service procedures.
// v3.6: ten reference-backed CAD-detail groups are promoted to tagged parts
// and given explicit stages below (models 26, 27, 32, 101 and 103).

export const EXPLOSIONS = {
  1: {
    title: "Six systems of a house",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the specimen house", parts: ["house"], dir: [0.0,1.0,0.0], travel: 1.35, fan: false },
      { label: "Fan out the six system bands", parts: ["band-0","band-1","band-2","band-3","band-4","band-5"], dir: [1.0,0.0,0.0], travel: 1.15, fan: true },
      { label: "Expose the systems core", parts: ["systems"], dir: [0.0,-1.0,0.0], travel: 0.8, fan: false },
    ]
  },
  2: {
    title: "House layers",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the services", parts: ["air","power"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Lift the water system", parts: ["water"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Peel the envelope", parts: ["envelope"], dir: [1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the structure and foundation", parts: ["structure","foundation"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  3: {
    title: "Wall construction",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Strip the masonry skin", parts: ["masonry"], dir: [1.0,0.0,0.0], travel: 1.1, fan: false },
      { label: "Expose the frame", parts: ["frame"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Reveal the structural skeleton", parts: ["skeleton"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  4: {
    title: "Wall build-up",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Remove the inner board", parts: ["drywall"], dir: [1.0,0.0,0.0], travel: 1.2, fan: false },
      { label: "Withdraw the insulation", parts: ["insul"], dir: [1.0,0.0,0.0], travel: 0.95, fan: false },
      { label: "Expose the timber studs", parts: ["stud","plate","header"], dir: [0.0,1.0,0.0], travel: 0.8, fan: true },
      { label: "Peel the outer layers", parts: ["sheath","wrap","clad"], dir: [-1.0,0.0,0.0], travel: 1.05, fan: true },
      { label: "Lower the floor plate", parts: ["floor"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  5: {
    title: "Envelope section",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Peel the cladding", parts: ["clad"], dir: [-1.0,0.0,0.0], travel: 1.15, fan: false },
      { label: "Remove the sheathing", parts: ["sheath"], dir: [-1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Withdraw the insulation", parts: ["insul"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Expose the vapour barrier", parts: ["vapor"], dir: [1.0,0.0,0.0], travel: 0.65, fan: false },
      { label: "Reveal the inner board", parts: ["board"], dir: [0.0,1.0,0.0], travel: 0.55, fan: false },
    ]
  },
  6: {
    title: "Surface water chain",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the rainfall", parts: ["rain"], dir: [0.0,1.0,0.0], travel: 1.2, fan: false },
      { label: "Separate the surfaces", parts: ["paving","lawn"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Expose the drainage path", parts: ["inlet","swale"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: true },
    ]
  },
  7: {
    title: "Hydroelectric scheme",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the reservoir", parts: ["reservoir","gorge"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Withdraw the dam", parts: ["dam"], dir: [1.0,0.0,0.0], travel: 0.95, fan: false },
      { label: "Draw out the waterways", parts: ["penstock","spillway","aqueduct"], dir: [-1.0,0.0,0.0], travel: 1.0, fan: true },
      { label: "Expose the turbine", parts: ["turbine"], dir: [0.0,-1.0,0.0], travel: 0.8, fan: false },
    ]
  },
  8: {
    title: "Treatment stages",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the plant operator", parts: ["operator"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Withdraw coagulation and flocculation", parts: ["stage-0","stage-1"], dir: [-1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Lower the sedimentation basin", parts: ["stage-2"], dir: [0.0,-1.0,0.0], travel: 0.8, fan: false },
      { label: "Fan out filtration and the clear well", parts: ["stage-3","stage-4"], dir: [1.0,0.0,0.0], travel: 1.05, fan: true },
    ]
  },
  9: {
    title: "Sewage works",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Remove the incoming sewer", parts: ["sewer"], dir: [1.0,0.0,0.0], travel: 1.15, fan: false },
      { label: "Expose primary treatment", parts: ["primary"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Separate the aeration tank", parts: ["aeration"], dir: [1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Release the outfall and biogas", parts: ["river","biogas"], dir: [-1.0,0.0,0.0], travel: 0.85, fan: true },
    ]
  },
  10: {
    title: "Fuel to socket",
    axis: [1.0,0.0,0.0], micro: false,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Uncover the overburden", parts: ["overburden"], dir: [0.0,1.0,0.0], travel: 1.15, fan: false },
      { label: "Fan out the three seams", parts: ["seam-Coal seam","seam-Oil-bearing rock","seam-Gas reservoir"], dir: [0.0,-1.0,0.0], travel: 0.95, fan: true },
      { label: "Lift the extraction heads", parts: ["mine","oilwell","gaswell"], dir: [0.0,1.0,0.0], travel: 0.85, fan: true },
      { label: "Withdraw the transport network", parts: ["rail","pipeline"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: true },
      { label: "Split the power station and socket", parts: ["boiler","turbine","stack","house"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
    ]
  },
  11: {
    title: "Steam power plant",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the coal feed", parts: ["coal"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Separate the boiler", parts: ["boiler"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Withdraw the turbine and generator", parts: ["turbine","generator"], dir: [1.0,0.0,0.0], travel: 0.85, fan: true },
      { label: "Expose the condenser and outfall", parts: ["condenser","out"], dir: [-1.0,0.0,0.0], travel: 0.75, fan: true },
    ]
  },
  12: {
    title: "Combined cycle",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the containment", parts: ["containment"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Separate the steam cycle", parts: ["steam"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Withdraw the gas turbine and HRSG", parts: ["gt","hrsg"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Expose the second steam turbine", parts: ["st2"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
    ]
  },
  13: {
    title: "Renewables on a grid",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the wind source", parts: ["wind"], dir: [0.0,1.0,0.0], travel: 1.15, fan: false },
      { label: "Separate the solar array", parts: ["pv"], dir: [1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the grid", parts: ["grid"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal storage", parts: ["storage"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
    ]
  },
  14: {
    title: "Transmission chain",
    axis: [1.0,0.0,0.0], micro: false,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Remove the generator", parts: ["generator"], dir: [1.0,0.0,0.0], travel: 1.15, fan: false },
      { label: "Lift the step-up transformer", parts: ["stepup"], dir: [0.0,1.0,0.0], travel: 0.95, fan: false },
      { label: "Withdraw the transmission tower", parts: ["tower"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Split the local network", parts: ["stepdown","houses"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: true },
    ]
  },
  15: {
    title: "Distribution network",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the substation", parts: ["substation"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Withdraw the poles and transformer", parts: ["pole","pole-tx"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Expose the service drop", parts: ["service"], dir: [-1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the fuse", parts: ["fuse"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  16: {
    title: "Refrigeration loop",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Open the cabinet", parts: ["fridge"], dir: [1.0,0.0,0.0], travel: 1.15, fan: false },
      { label: "Separate the refrigerant loop", parts: ["loop"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Withdraw the compressor and valve", parts: ["compressor","valve"], dir: [-1.0,0.0,0.0], travel: 0.85, fan: true },
      { label: "Fan out the two heat exchangers", parts: ["evaporator","condenser"], dir: [0.0,0.0,1.0], travel: 0.8, fan: true },
    ]
  },
  17: {
    title: "Air handling unit",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Remove the room", parts: ["room"], dir: [1.0,0.0,0.0], travel: 1.2, fan: false },
      { label: "Withdraw the ducts", parts: ["return","supply"], dir: [-1.0,0.0,0.0], travel: 0.95, fan: true },
      { label: "Expose the filter and coils", parts: ["filter","coil","heat"], dir: [0.0,1.0,0.0], travel: 0.85, fan: true },
      { label: "Reveal the fan and heat recovery", parts: ["fan","erv"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: true },
    ]
  },
  18: {
    title: "Thermal envelope",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Peel the envelope", parts: ["envelope"], dir: [1.0,0.0,0.0], travel: 1.15, fan: false },
      { label: "Expose the insulation", parts: ["insulation"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Separate the air leaks", parts: ["air-leaks"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Reveal the heated space", parts: ["heated-space"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  19: {
    title: "Passive solar shell",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the shell", parts: ["shell"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Withdraw the eave", parts: ["eave"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Expose the glazing", parts: ["glazing"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Reveal the thermal mass", parts: ["mass"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  20: {
    title: "Telephone network",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Remove the handset", parts: ["phone"], dir: [1.0,0.0,0.0], travel: 1.1, fan: false },
      { label: "Withdraw the exchange and switch", parts: ["exchange","switch"], dir: [-1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Expose the power feed", parts: ["power"], dir: [0.0,1.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the voice path", parts: ["voice"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  21: {
    title: "Packet network",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Separate the link", parts: ["link"], dir: [1.0,0.0,0.0], travel: 1.1, fan: false },
      { label: "Expose the router", parts: ["router"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Fan out the nodes and edges", parts: ["node","edge"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: true },
    ]
  },
  22: {
    title: "Cellular handover",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the first cells", parts: ["cell-0","cell-1"], dir: [0.0,1.0,0.0], travel: 1.1, fan: true },
      { label: "Separate the middle cells", parts: ["cell-2","cell-3","cell-4"], dir: [1.0,0.0,0.0], travel: 0.95, fan: true },
      { label: "Withdraw the last cells", parts: ["cell-5","cell-6"], dir: [-1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Reveal the handover path", parts: ["handover"], dir: [0.0,-1.0,0.0], travel: 0.8, fan: false },
    ]
  },
  23: {
    title: "Satellite links",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the orbits", parts: ["geo","leo"], dir: [0.0,1.0,0.0], travel: 1.15, fan: true },
      { label: "Separate the satellite", parts: ["satellite"], dir: [1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the earth", parts: ["earth"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the ground station", parts: ["station"], dir: [-1.0,0.0,0.0], travel: 0.65, fan: false },
    ]
  },
  24: {
    title: "Lever",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the beam", parts: ["beam"], dir: [0.0,1.0,0.0], travel: 1.15, fan: false },
      { label: "Expose the fulcrum", parts: ["fulcrum"], dir: [0.0,-1.0,0.0], travel: 0.8, fan: false },
      { label: "Fan out load and effort", parts: ["load","effort"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
    ]
  },
  25: {
    title: "Screw lid",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift off the lid", parts: ["lid"], dir: [0.0,1.0,0.0], travel: 1.2, fan: false },
      { label: "Withdraw the handle", parts: ["handle"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Reveal the torque", parts: ["torque"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  26: {
    title: "Four-stroke engine",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the valves", parts: ["intake","exhaust"], dir: [0.0,1.0,0.0], travel: 1.15, fan: true },
      { label: "Withdraw the cylinder bore", parts: ["bore"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the crankshaft", parts: ["crank"], dir: [0.0,-1.0,0.0], travel: 0.8, fan: false },
      { label: "Reveal the engine block", parts: ["block"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Lift out the piston rings and rod", parts: ["piston-rings","conrod"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
    ]
  },
  27: {
    title: "Gear train",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Separate the driver", parts: ["driver"], dir: [1.0,0.0,0.0], travel: 1.1, fan: false },
      { label: "Expose the driven gear", parts: ["driven"], dir: [-1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Fan out torque and speed", parts: ["torque","speed"], dir: [0.0,1.0,0.0], travel: 0.8, fan: true },
      { label: "Withdraw shafts and bearing caps", parts: ["shaft","bearing-caps"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  28: {
    title: "Drivetrain",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Remove the engine", parts: ["engine"], dir: [1.0,0.0,0.0], travel: 1.2, fan: false },
      { label: "Withdraw the gearbox", parts: ["gearbox"], dir: [1.0,0.0,0.0], travel: 0.95, fan: false },
      { label: "Draw out the prop shaft and differential", parts: ["ujoint","diff"], dir: [-1.0,0.0,0.0], travel: 0.85, fan: true },
      { label: "Expose the wheel", parts: ["wheel"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  29: {
    title: "Braking",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the car", parts: ["car"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Separate the stopping distance", parts: ["stop"], dir: [1.0,0.0,0.0], travel: 0.85, fan: false },
      { label: "Reveal the skid", parts: ["skid"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  30: {
    title: "Road pavement",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Unstack the pavement layers", parts: ["layer-surface","layer-base course","layer-sub-base","layer-subgrade"], dir: [0.0,1.0,0.0], travel: 1.0, fan: true },
      { label: "Lift the load spread", parts: ["spread"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Expose the axle load", parts: ["axle-load"], dir: [1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the drainage", parts: ["drainage"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  31: {
    title: "Operating point",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the car", parts: ["car"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Separate the chart", parts: ["chart"], dir: [1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the curve", parts: ["curve"], dir: [0.0,1.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the operating point", parts: ["operating-point"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  32: {
    title: "Truss bridge",
    axis: [1.0,0.0,0.0], micro: false,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the deck and live load", parts: ["deck","live-load"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Withdraw the top chords", parts: ["chord-top-0-b","chord-top-1-b","chord-top-2-b","chord-top-3-b","chord-top-4-b","chord-top-5-b","chord-top-6-b","chord-top-7-b","chord-top-0-a","chord-top-1-a","chord-top-2-a","chord-top-3-a","chord-top-4-a","chord-top-5-a","chord-top-6-a","chord-top-7-a"], dir: [0.0,1.0,0.0], travel: 0.9, fan: true },
      { label: "Lower the bottom chords", parts: ["chord-bot-0-b","chord-bot-1-b","chord-bot-2-b","chord-bot-3-b","chord-bot-4-b","chord-bot-5-b","chord-bot-6-b","chord-bot-7-b","chord-bot-0-a","chord-bot-1-a","chord-bot-2-a","chord-bot-3-a","chord-bot-4-a","chord-bot-5-a","chord-bot-6-a","chord-bot-7-a"], dir: [0.0,-1.0,0.0], travel: 0.85, fan: true },
      { label: "Fan out the diagonals", parts: ["diag-0-b","diag-1-b","diag-2-b","diag-3-b","diag-4-a","diag-5-a","diag-6-a","diag-7-a"], dir: [0.0,0.0,1.0], travel: 0.8, fan: true },
      { label: "Split the verticals and posts", parts: ["vertical-0-b","vertical-1-b","vertical-2-b","vertical-3-b","vertical-4-b","vertical-5-b","vertical-6-b","vertical-7-b","vertical-0-a","vertical-1-a","vertical-2-a","vertical-3-a","vertical-4-a","vertical-5-a","vertical-6-a","vertical-7-a","post-0-b","post-1-b","post-2-b","post-3-b","post-4-b","post-5-b","post-6-b","post-7-b","post-0-a","post-1-a","post-2-a","post-3-a","post-4-a","post-5-a","post-6-a","post-7-a"], dir: [0.0,0.0,-1.0], travel: 0.75, fan: true },
      { label: "Expose the abutments", parts: ["abutment-a","abutment-b"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: true },
      { label: "Remove gusset plates and bolts", parts: ["gusset-plates","bridge-bolts"], dir: [0.0,0.0,1.0], travel: 0.65, fan: false },
    ]
  },
  33: {
    title: "Tunnelling",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Strip the ground above", parts: ["overburden","surface"], dir: [0.0,1.0,0.0], travel: 1.1, fan: true },
      { label: "Withdraw the portal", parts: ["portal"], dir: [1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Draw out the shield and cutterhead", parts: ["shield","cutterhead"], dir: [-1.0,0.0,0.0], travel: 0.85, fan: true },
      { label: "Expose the lining", parts: ["lining"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
    ]
  },
  34: {
    title: "Rail track",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the vehicle", parts: ["vehicle"], dir: [0.0,1.0,0.0], travel: 1.15, fan: false },
      { label: "Withdraw the bogie", parts: ["bogie"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Separate the rails", parts: ["rail"], dir: [1.0,0.0,0.0], travel: 0.8, fan: true },
      { label: "Expose the sleepers and ballast", parts: ["sleeper","ballast"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: true },
    ]
  },
  35: {
    title: "Materials recovery",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Fan out the three bins", parts: ["bin-recycling","bin-organics","bin-landfill"], dir: [1.0,0.0,0.0], travel: 1.05, fan: true },
      { label: "Lift the recovery facility", parts: ["mrf"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the mound", parts: ["mound"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the material loop", parts: ["loop"], dir: [-1.0,0.0,0.0], travel: 0.65, fan: false },
    ]
  },
  36: {
    title: "Carbon accounting",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the accounting", parts: ["accounting"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Separate existing and retrofit", parts: ["retrofit","existing"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Expose the new build", parts: ["newbuild","newbuild-model"], dir: [-1.0,0.0,0.0], travel: 0.75, fan: true },
    ]
  },
  101: {
    title: "Elephant clock",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the phoenix and falcon", parts: ["phoenix","falcon"], dir: [0.0,1.0,0.0], travel: 1.25, fan: true },
      { label: "Detach the castle and dial", parts: ["dragons","castle","dial"], dir: [0.0,1.0,0.0], travel: 1.0, fan: true },
      { label: "Withdraw the figures", parts: ["scribe","sultan","mahout"], dir: [0.0,0.0,1.0], travel: 0.9, fan: true },
      { label: "Slide out the vase", parts: ["vase"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Open the elephant and its tank", parts: ["elephant","tank"], dir: [-1.0,0.0,0.0], travel: 0.85, fan: true },
      { label: "Reveal the timing bowl and water", parts: ["bowl","water"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: true },
      { label: "Release the ball channel and trip lever", parts: ["ball-channel","trip-lever"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
    ]
  },
  102: {
    title: "Camera obscura",
    axis: [0.0,0.0,1.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the chamber", parts: ["chamber"], dir: [0.0,1.0,0.0], travel: 1.1, fan: false },
      { label: "Withdraw the aperture", parts: ["aperture"], dir: [0.0,0.0,1.0], travel: 0.9, fan: false },
      { label: "Expose the ray path", parts: ["rays","object"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: true },
      { label: "Reveal the screen and eye", parts: ["screen","eye"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: true },
    ]
  },
  103: {
    title: "Astrolabe",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the rule and alidade", parts: ["alidade","rule"], dir: [0.0,1.0,0.0], travel: 1.1, fan: true },
      { label: "Withdraw the rete", parts: ["rete"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Unstack the climate plates", parts: ["plates"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Expose the mater", parts: ["mater"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
      { label: "Reveal the throne", parts: ["throne"], dir: [-1.0,0.0,0.0], travel: 0.65, fan: false },
      { label: "Separate rete pointers and limb graduations", parts: ["rete-pointer","graduations"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
    ]
  },
  104: {
    title: "Sistan windmill",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the wind", parts: ["wind"], dir: [0.0,1.0,0.0], travel: 1.2, fan: false },
      { label: "Detach the sails", parts: ["sails"], dir: [1.0,0.0,0.0], travel: 1.0, fan: false },
      { label: "Withdraw the vertical shaft", parts: ["shaft"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Expose the millstones and grain", parts: ["millstones","grain"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: true },
      { label: "Reveal the tower and vents", parts: ["tower","vents"], dir: [-1.0,0.0,0.0], travel: 0.65, fan: true },
    ]
  },
  105: {
    title: "Reciprocating pump",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the paddle", parts: ["paddle"], dir: [0.0,1.0,0.0], travel: 1.2, fan: false },
      { label: "Withdraw the gears and crank", parts: ["gears","crank"], dir: [1.0,0.0,0.0], travel: 0.95, fan: true },
      { label: "Draw out the pistons", parts: ["pistons"], dir: [0.0,1.0,0.0], travel: 0.85, fan: true },
      { label: "Expose the valves and pipes", parts: ["valves","pipes"], dir: [-1.0,0.0,0.0], travel: 0.75, fan: true },
      { label: "Reveal the water", parts: ["water"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },
  106: {
    title: "Noria",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Fan out the buckets", parts: ["buckets"], dir: [0.0,1.0,0.0], travel: 1.1, fan: true },
      { label: "Withdraw the wheel and axle", parts: ["paddle","axle"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Draw out the aqueduct", parts: ["aqueduct"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Expose the field", parts: ["field"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: false },
      { label: "Reveal the channel and water", parts: ["channel","water"], dir: [0.0,0.0,1.0], travel: 0.65, fan: true },
    ]
  },
  107: {
    title: "Alembic",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the alembic head", parts: ["alembic"], dir: [0.0,1.0,0.0], travel: 1.15, fan: false },
      { label: "Withdraw the condenser", parts: ["condenser"], dir: [1.0,0.0,0.0], travel: 0.95, fan: false },
      { label: "Expose the vapour path", parts: ["vapour"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Separate the cucurbit and flame", parts: ["cucurbit","flame"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: true },
      { label: "Reveal the receiver and product", parts: ["receiver","product"], dir: [-1.0,0.0,0.0], travel: 0.65, fan: true },
    ]
  },
  108: {
    title: "Idrisi globe",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the mapped surface", parts: ["continents","climates"], dir: [0.0,1.0,0.0], travel: 1.1, fan: true },
      { label: "Detach the globe", parts: ["globe"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Expose the stand", parts: ["stand"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the compass and map", parts: ["compass","map"], dir: [1.0,0.0,0.0], travel: 0.65, fan: true },
    ]
  },
  109: {
    title: "Pointed arch",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the apex", parts: ["apex"], dir: [0.0,1.0,0.0], travel: 1.2, fan: false },
      { label: "Fan out the voussoirs", parts: ["voussoirs"], dir: [0.0,1.0,0.0], travel: 1.0, fan: true },
      { label: "Expose the ribs and thrust", parts: ["ribs","thrust"], dir: [1.0,0.0,0.0], travel: 0.8, fan: true },
      { label: "Reveal the springing", parts: ["springing","round"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: true },
    ]
  },
  110: {
    title: "Ibn Firnas glider",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the air", parts: ["air"], dir: [0.0,1.0,0.0], travel: 1.2, fan: false },
      { label: "Detach the wings", parts: ["wings"], dir: [1.0,0.0,0.0], travel: 1.0, fan: true },
      { label: "Withdraw the tail", parts: ["tail"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Expose the pilot and harness", parts: ["pilot","harness"], dir: [0.0,-1.0,0.0], travel: 0.7, fan: true },
      { label: "Reveal the hill", parts: ["hill"], dir: [0.0,-1.0,0.0], travel: 0.6, fan: false },
    ]
  },
  111: {
    title: "Surgical instruments",
    axis: [1.0,0.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the manuscript", parts: ["manuscript"], dir: [0.0,1.0,0.0], travel: 1.15, fan: false },
      { label: "Fan out the instruments", parts: ["scalpel","forceps","cautery","hook","catheter"], dir: [1.0,0.0,0.0], travel: 1.0, fan: true },
      { label: "Expose the tray", parts: ["tray"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: false },
    ]
  },
  112: {
    title: "Trick fountain",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the jets", parts: ["jets"], dir: [0.0,1.0,0.0], travel: 1.2, fan: true },
      { label: "Withdraw the float and valve", parts: ["valve","float"], dir: [0.0,1.0,0.0], travel: 0.95, fan: true },
      { label: "Draw out the pipes", parts: ["pipes"], dir: [1.0,0.0,0.0], travel: 0.85, fan: true },
      { label: "Expose the tank", parts: ["tank"], dir: [-1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Reveal the basin and water", parts: ["basin","water"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: true },
    ]
  },
  113: {
    title: "Six-cylinder pump",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the delivery header", parts: ["header"], dir: [0.0,1.0,0.0], travel: 1.25, fan: false },
      { label: "Withdraw the clack valves", parts: ["valves"], dir: [0.0,1.0,0.0], travel: 0.95, fan: false },
      { label: "Draw out the monobloc", parts: ["cylinders"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Expose the pistons", parts: ["pistons"], dir: [0.0,-1.0,0.0], travel: 0.75, fan: false },
      { label: "Slide out the drive train", parts: ["camshaft","wheel"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: true },
    ]
  },
  114: {
    title: "Scribe clock",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres",
    steps: [
      { label: "Lift the scribe and arc", parts: ["scribe","arc"], dir: [0.0,1.0,0.0], travel: 1.2, fan: true },
      { label: "Withdraw the pulley", parts: ["pulley"], dir: [0.0,1.0,0.0], travel: 0.95, fan: false },
      { label: "Expose the float and beaker", parts: ["float","beaker"], dir: [1.0,0.0,0.0], travel: 0.8, fan: true },
      { label: "Reveal the reservoir", parts: ["reservoir"], dir: [0.0,-1.0,0.0], travel: 0.65, fan: false },
    ]
  },

  /* ===== Robotics set 201-224 (v4.0 deepening) =====
     Every tagged part is claimed by an explicit step; children before
     parents; fasteners-adjacent parts first, structure last. Same
     provisional basis: teaching sequences, not service procedures. */

  201: {
    title: "A collaborative cell, stripped to the bench",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Lift off the safety envelope", parts: ["safety-zone"], dir: [0.0,1.0,0.0], travel: 0.55, fan: false },
      { label: "Set the operator and status light outside the cell", parts: ["operator","status-light"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Detach the workpiece from the gripper", parts: ["workpiece"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Withdraw the wrist assembly", parts: ["wrist"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "Fold out the elbow link", parts: ["elbow"], dir: [1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Fold out the upper arm", parts: ["upper-arm"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Swing the shoulder yaw clear", parts: ["shoulder-yaw"], dir: [-1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Lower the bench", parts: ["bench"], dir: [0.0,-1.0,0.0], travel: 0.55, fan: false },
      { label: "The pedestal stays bolted down", parts: ["pedestal"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  202: {
    title: "Six modules of an analysis robot",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Lift the perception cell", parts: ["cell-module"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Remove the sensor suite", parts: ["sensor-module"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Unclip the end-effector module", parts: ["hand-module"], dir: [1.0,0.7,0.2], travel: 0.8, fan: false },
      { label: "Withdraw the arm module", parts: ["arm-module"], dir: [1.0,0.35,0.0], travel: 0.75, fan: false },
      { label: "Raise the torso off its rails", parts: ["torso-module"], dir: [0.0,1.0,0.0], travel: 0.55, fan: false },
      { label: "The base and controller stay", parts: ["base-module"], dir: [0.0,-1.0,0.0], travel: 0.4, fan: false },
    ]
  },
  203: {
    title: "Four axes, read from the tool out",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Mark the tool centre point", parts: ["tcp"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Fan out the joint axes", parts: ["axes"], dir: [1.0,0.0,0.0], travel: 0.6, fan: true },
      { label: "Draw the reachable workspace", parts: ["reach"], dir: [0.0,-1.0,0.0], travel: 0.5, fan: false },
      { label: "Free the wrist axis", parts: ["joint-wrist"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Free the elbow axis", parts: ["joint-elbow"], dir: [0.0,1.0,0.0], travel: 0.65, fan: false },
      { label: "Free the shoulder axis", parts: ["joint-shoulder"], dir: [0.0,1.0,0.0], travel: 0.5, fan: false },
      { label: "The base axis stays", parts: ["joint-base"], dir: [0.0,-1.0,0.0], travel: 0.4, fan: false },
    ]
  },
  204: {
    title: "Sensors off the chassis, one per stage",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Scatter the test targets", parts: ["targets"], dir: [1.0,0.0,0.0], travel: 0.9, fan: true },
      { label: "Lift the lidar off the mast", parts: ["lidar"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Lift the camera", parts: ["camera"], dir: [1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Lift the ultrasonic ranger", parts: ["ultrasonic"], dir: [0.0,0.0,1.0], travel: 0.7, fan: false },
      { label: "Lift the inertial unit", parts: ["imu"], dir: [-1.0,0.0,0.0], travel: 0.55, fan: false },
      { label: "The chassis stays", parts: ["chassis"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  205: {
    title: "A control loop, laid out on the bench",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Move the setpoint lamp", parts: ["setpoint"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Lift the controller", parts: ["controller"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "Lift the position sensor", parts: ["sensor"], dir: [0.0,1.0,0.0], travel: 0.55, fan: false },
      { label: "Free the tail paddle", parts: ["paddle"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Lift the cart off the rail", parts: ["cart"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "The guide rail stays", parts: ["guide-rail"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  206: {
    title: "A planning problem, layer by layer",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Lift the planned route", parts: ["route"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Lift the expanded search", parts: ["search"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "Raise the obstacles", parts: ["obstacles"], dir: [0.0,1.0,0.0], travel: 0.4, fan: false },
      { label: "Lift the occupancy grid", parts: ["occupancy-grid"], dir: [1.0,0.0,0.0], travel: 0.5, fan: false },
      { label: "Move the goal", parts: ["goal"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Move the robot", parts: ["robot"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
    ]
  },
  207: {
    title: "Inside the bristlebot",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Open the walled arena", parts: ["walls"], dir: [1.0,0.0,0.0], travel: 1.0, fan: false },
      { label: "Remove the vibration motor", parts: ["motor"], dir: [0.0,1.0,0.0], travel: 0.9, fan: false },
      { label: "Remove the coin cell", parts: ["batt"], dir: [-1.0,0.0,0.0], travel: 0.6, fan: false },
      { label: "Lift the body shell", parts: ["body"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "Fan out the bristle legs", parts: ["legs"], dir: [0.0,-1.0,0.0], travel: 0.55, fan: true },
    ]
  },
  208: {
    title: "A circuit, unwired to the board",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Pull the wiring first", parts: ["wires"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Remove the motor load", parts: ["motor"], dir: [0.0,0.0,-1.0], travel: 0.7, fan: false },
      { label: "Remove the indicator LED", parts: ["led"], dir: [1.0,0.0,0.0], travel: 0.6, fan: false },
      { label: "Remove the series resistor", parts: ["resistor"], dir: [0.0,1.0,0.0], travel: 0.55, fan: false },
      { label: "Remove the battery pack", parts: ["battery"], dir: [-1.0,0.0,0.0], travel: 0.6, fan: false },
      { label: "The breadboard stays", parts: ["breadboard"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  209: {
    title: "The energy budget, itemised",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Remove the payload stack", parts: ["payload"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Remove the battery pack", parts: ["battery"], dir: [0.0,0.0,1.0], travel: 0.7, fan: false },
      { label: "Roll the wheel set clear", parts: ["wheel-set"], dir: [0.0,-1.0,0.0], travel: 0.6, fan: true },
      { label: "Lift the chassis plate", parts: ["chassis"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "The test track stays", parts: ["track"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  210: {
    title: "Coverage, decomposed",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Park the dust bin", parts: ["bin"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Lift the wall sensor", parts: ["wall-sensor"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "Unpin the roller brush", parts: ["brush"], dir: [0.0,0.0,-1.0], travel: 0.7, fan: false },
      { label: "Move the coverage robot", parts: ["robot"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "The soiled floor stays", parts: ["floor"], dir: [0.0,-1.0,0.0], travel: 0.25, fan: false },
    ]
  },
  211: {
    title: "A six-axis workcell, axis by axis",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Open the light guard", parts: ["guard"], dir: [1.0,0.0,0.0], travel: 1.1, fan: false },
      { label: "Remove the workpieces", parts: ["workpiece"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Move the outfeed pallet", parts: ["pallet"], dir: [1.0,0.0,0.0], travel: 0.85, fan: false },
      { label: "Detach the gripper fixture", parts: ["fixture"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "Free axis six", parts: ["axis-6"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "Free axes four and five", parts: ["axis-4","axis-5"], dir: [0.0,1.0,0.0], travel: 0.55, fan: true },
      { label: "Free axis three", parts: ["axis-3"], dir: [0.0,1.0,0.0], travel: 0.5, fan: false },
      { label: "Free axes one and two", parts: ["axis-1","axis-2"], dir: [0.0,1.0,0.0], travel: 0.45, fan: true },
      { label: "The pedestal stays bolted down", parts: ["pedestal"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  212: {
    title: "Taught motion, decomposed",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Lift the taught path", parts: ["taught"], dir: [0.0,1.0,0.0], travel: 0.85, fan: false },
      { label: "Remove the teaching tool", parts: ["tool"], dir: [1.0,0.0,0.0], travel: 0.75, fan: false },
      { label: "Fold the two-link arm", parts: ["arm"], dir: [0.0,1.0,0.0], travel: 0.65, fan: false },
      { label: "Free the shoulder joint", parts: ["shoulder"], dir: [-1.0,0.0,0.0], travel: 0.6, fan: false },
      { label: "Lower the work surface", parts: ["desk"], dir: [0.0,-1.0,0.0], travel: 0.5, fan: false },
      { label: "The fixed column stays", parts: ["column"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  213: {
    title: "Shared-space delivery",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Fan out the pedestrians", parts: ["people"], dir: [0.0,0.0,1.0], travel: 0.9, fan: true },
      { label: "Draw the safety margin", parts: ["margin"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "Lift the lidar ring", parts: ["lidar-ring"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Roll the drive wheels clear", parts: ["drive-wheels"], dir: [0.0,-1.0,0.0], travel: 0.55, fan: true },
      { label: "Move the courier body", parts: ["courier"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "The corridor stays", parts: ["corridor"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  214: {
    title: "A cruise-control loop, wheel by wheel",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Lift the forward sensor cone", parts: ["sensor-cone"], dir: [0.0,0.0,1.0], travel: 0.7, fan: false },
      { label: "Detach the camera pod", parts: ["camera-pod"], dir: [0.0,1.0,0.0], travel: 0.75, fan: false },
      { label: "Roll the wheel set clear", parts: ["wheel-set"], dir: [0.0,-1.0,0.0], travel: 0.55, fan: true },
      { label: "Move the test vehicle", parts: ["car"], dir: [0.0,0.0,-1.0], travel: 0.7, fan: false },
      { label: "Lower the road with its grade", parts: ["road"], dir: [0.0,-1.0,0.0], travel: 0.35, fan: false },
    ]
  },
  215: {
    title: "Hover, disturbed",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Show the wind field", parts: ["wind"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Mark the altitude setpoint", parts: ["setpoint"], dir: [0.0,1.0,0.0], travel: 0.5, fan: false },
      { label: "Unship the rotor set", parts: ["rotor-set"], dir: [0.0,1.0,0.0], travel: 0.85, fan: true },
      { label: "Drop the landing legs", parts: ["skids"], dir: [0.0,-1.0,0.0], travel: 0.55, fan: true },
      { label: "Move the airframe core", parts: ["airframe"], dir: [1.0,0.0,0.0], travel: 0.6, fan: false },
    ]
  },
  216: {
    title: "A depth machine, blown down to the hull",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Lift the depth scale", parts: ["gauge"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Blow the ballast tank", parts: ["ballast"], dir: [1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Unship the stern thruster", parts: ["thruster"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Free the stern fins", parts: ["stern-fins"], dir: [0.0,0.0,1.0], travel: 0.6, fan: true },
      { label: "Open the pressure hull", parts: ["hull"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "The seabed stays", parts: ["seabed"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
      { label: "The surface stays", parts: ["surface"], dir: [0.0,1.0,0.0], travel: 0.4, fan: false },
    ]
  },
  217: {
    title: "A teleoperated loop, stretched",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Fade the operator's ghost", parts: ["ghost"], dir: [1.0,0.0,0.0], travel: 0.85, fan: false },
      { label: "Draw the command link", parts: ["link"], dir: [0.0,1.0,0.0], travel: 0.5, fan: false },
      { label: "Remove the camera mast", parts: ["mast"], dir: [0.0,1.0,0.0], travel: 0.75, fan: false },
      { label: "Move the rover", parts: ["rover"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Separate the ground station", parts: ["station"], dir: [-1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "The terrain stays", parts: ["terrain"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  218: {
    title: "Heading hold, from the gyro out",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Mark the bearing scale", parts: ["bearing"], dir: [0.0,0.0,-1.0], travel: 0.8, fan: false },
      { label: "Remove the gyroscope", parts: ["gyro"], dir: [1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Unship the propeller", parts: ["propeller"], dir: [-1.0,0.0,0.0], travel: 0.7, fan: false },
      { label: "Move the torpedo body", parts: ["torpedo"], dir: [0.0,0.0,1.0], travel: 0.8, fan: false },
      { label: "The towing tank stays", parts: ["tank"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  219: {
    title: "A walker and its ground, leg by leg",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Free the front-left leg", parts: ["leg"], dir: [-1.0,0.0,-0.4], travel: 0.7, fan: false },
      { label: "Free the front-right leg", parts: ["leg-front-right"], dir: [1.0,0.0,-0.4], travel: 0.7, fan: false },
      { label: "Free the rear-left leg", parts: ["leg-rear-left"], dir: [-1.0,0.0,0.4], travel: 0.7, fan: false },
      { label: "Free the rear-right leg", parts: ["leg-rear-right"], dir: [1.0,0.0,0.4], travel: 0.7, fan: false },
      { label: "Lift the body", parts: ["body"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "The terrain stays", parts: ["terrain"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
  220: {
    title: "A flock, rule by rule",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Introduce the intruder", parts: ["hazard"], dir: [-1.0,0.0,0.0], travel: 0.85, fan: false },
      { label: "Isolate the rule weights", parts: ["rules"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Mark the neighbourhood radius", parts: ["neighbourhood"], dir: [0.0,1.0,0.0], travel: 0.55, fan: false },
      { label: "Fan out the agents", parts: ["agents"], dir: [0.0,1.0,0.0], travel: 0.75, fan: false },
    ]
  },
  221: {
    title: "A power budget in sunlight",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Draw the state of charge", parts: ["charge"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Move the sun", parts: ["sun"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Remove the solar panel", parts: ["panel"], dir: [0.0,1.0,0.0], travel: 0.7, fan: false },
      { label: "Remove the battery", parts: ["battery"], dir: [-1.0,0.0,0.0], travel: 0.65, fan: false },
      { label: "Lift the sensor mast", parts: ["sensor-mast"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "Roll the wheel set clear", parts: ["wheel-set"], dir: [0.0,-1.0,0.0], travel: 0.55, fan: true },
      { label: "Move the rover body", parts: ["rover"], dir: [1.0,0.0,0.0], travel: 0.6, fan: false },
    ]
  },
  222: {
    title: "A face, feature by feature",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Move the person", parts: ["person"], dir: [1.0,0.0,0.0], travel: 0.9, fan: false },
      { label: "Draw the gaze line", parts: ["gaze"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "Remove the mouth", parts: ["mouth"], dir: [0.0,0.0,1.0], travel: 0.6, fan: false },
      { label: "Remove the brows", parts: ["brows"], dir: [0.0,1.0,0.0], travel: 0.8, fan: false },
      { label: "Remove the eyes", parts: ["eyes"], dir: [1.0,0.0,0.0], travel: 0.65, fan: false },
      { label: "Lift the head off the neck", parts: ["head"], dir: [0.0,1.0,0.0], travel: 0.65, fan: false },
      { label: "Free the neck joint", parts: ["neck"], dir: [0.0,-1.0,0.0], travel: 0.4, fan: false },
    ]
  },
  223: {
    title: "Three benchmarks, one machine",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Remove the chess benchmark", parts: ["chess"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Remove the cup benchmark", parts: ["cup"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Lift the reasoning ledger", parts: ["ledger-abstract"], dir: [-1.0,0.6,0.0], travel: 0.7, fan: false },
      { label: "Lift the perception ledger", parts: ["ledger-sensor"], dir: [0.0,1.0,0.0], travel: 0.75, fan: false },
      { label: "Lift the dexterity ledger", parts: ["ledger-contact"], dir: [1.0,0.6,0.0], travel: 0.7, fan: false },
      { label: "Move the machine", parts: ["figure"], dir: [0.0,0.0,-1.0], travel: 0.8, fan: false },
    ]
  },
  224: {
    title: "Three lineages on one axis",
    axis: [0.0,1.0,0.0], micro: true,
    provisional: true, basis: "part ids + world centres; v4.0 reviewed",
    steps: [
      { label: "Move the year cursor", parts: ["cursor"], dir: [0.0,0.0,1.0], travel: 0.7, fan: false },
      { label: "Slide the manipulator lineage", parts: ["make-manipulator"], dir: [-1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "Slide the mobile lineage", parts: ["make-mobile"], dir: [0.0,1.0,0.0], travel: 0.6, fan: false },
      { label: "Slide the humanoid lineage", parts: ["make-humanoid"], dir: [1.0,0.0,0.0], travel: 0.8, fan: false },
      { label: "The timeline stays", parts: ["timeline"], dir: [0.0,-1.0,0.0], travel: 0.3, fan: false },
    ]
  },
};

export const EXPLOSION_COUNT = Object.keys(EXPLOSIONS).length;

// Everyday Engineering — TTC Robotics lab data (v4.0)
//
// Twenty-four robotics lectures, each with a bespoke 3D machine and a live
// simulator. The records reuse the exact shape of the other 50 lessons
// (story beats, how-it-works rows, thinking, failure, numbers, quiz, model
// controls), so every interaction the site already has — part chips, story
// mode, quiz scoring, Arabic UI, exploded view — applies here unchanged.
//
// What is new is `model.sim`: a short, honest description of what the sliders
// actually integrate. The numbers in a simulator are teaching values, not
// measured specifications.
//
// Source lectures: TTC — Robotics (TGC_1312, twenty-four video lectures,
// transcribed to markdown in the Drive folder "TTC - Robotics"). Each record
// below names the lecture it follows and the mechanism it builds.

export const ROBOTICS_SOURCE = {
  course: 'TTC — Robotics (TGC_1312), twenty-four lectures',
  lecturer: 'Dr John Long, Vassar College — biorobotics and evolutionary robotics',
  archive: 'https://drive.google.com/drive/folders/1TLu71iYtJdOo51JhyUyWe2cidKaU2shq',
  note: 'Models are interpretive teaching reconstructions built from the lecture material, not measured replicas of the machines shown on screen. Slider values, masses, ranges and timings are illustrative teaching figures chosen to make the physics legible; no manufacturer specification is claimed.'
};

const controls = (list) => list;

export const ROBOTICS = [
  /* ------------------------------------------------------------------- 201 */
  {
    n: 201,
    slug: 'robots-at-work',
    domain: 'Robotics',
    era: '1961 → today',
    title: 'Robots at Work: The Collaborative Cell',
    subtitle: 'A robot you can stand next to is a different machine from a robot you must fence off.',
    hero: { a: 'Working beside us', b: 'is the hard part.' },
    lede: 'Robots already explore Mars, fix pipelines and weld car bodies. The teaching model here is the one that changed the economics: a two-armed collaborative robot that a person can program by hand and stand next to without a cage.',
    story: [
      { era: '1961', head: 'The first industrial robot clocks in', text: 'Unimate went to work at a General Motors plant handling hot die castings — a job that was dangerous, dull and repetitive. The installation was fenced, because an arm built to move heavy metal cannot know where a person is. For fifty years the fence was the safety system.' },
      { era: '1996 → 2008', head: 'Robots leave the cage', text: 'Sensors, cheaper drives and better control loops slowly made robots safe enough to share space. In 2012 Rethink Robotics shipped Baxter, a two-armed robot with a screen for a face that could be guided by hand through a task. No code, no teach pendant, no fence.' },
      { era: '2012', head: 'Compliance replaces separation', text: 'The collaborative idea is not that the robot is weak; it is that the robot can feel. Torque sensing and elastic actuators let the arm notice contact and stop within a few millimetres, so the safety argument moves from "the human cannot reach it" to "the human cannot be hurt by it".' },
      { era: '2015', head: 'Speed becomes a variable', text: 'ISO 10218 and the technical specification TS 15066 formalised reduced-speed operation and power-and-force limits. The same robot now has a speed ceiling that depends on where the person is standing — safety stops being a fence and becomes a control law.' },
      { era: 'Now', head: 'Collaboration is a system property', text: 'A cobot cell is a partnership of robot, fixture, sensor, software and trained human. Most deployments that fail do not fail on mechanics; they fail because the task was never redesigned for a machine that must slow down when someone walks past.' }
    ],
    how: [
      { t: 'Six joints, two arms', d: 'Each arm is a chain of revolute joints: three at the shoulder, two at the elbow region and one at the wrist. The tool position is a product of six rotations, so moving the tip to one point has many solutions.' },
      { t: 'Series elastic actuation', d: 'A spring between motor and joint measures torque by measuring deflection. That spring is also a low-pass filter, which is why a compliant arm is gentler on contact and harder to control precisely at speed.' },
      { t: 'Monitored standstill', d: 'When the safety scanner reports a person inside the stop radius, the controller removes power from the drives and holds the brakes. The arm does not "decide" to be safe; a separate safety-rated path does.' },
      { t: 'Hand-guided teaching', d: 'In gravity-compensated mode the motors cancel the arm\'s own weight, so a person can push the tool along a path. The controller records joint angles at a fixed rate and replays them as a trajectory.' }
    ],
    thinking: {
      idea: 'Safety is a property of the whole cell, not of the arm.',
      moves: [
        { t: 'Bound the energy', d: 'Ask what the worst contact can deliver — mass, speed, compliance — before asking whether the robot is "safe".' },
        { t: 'Sense, then limit', d: 'A limit is only as good as the sensor that triggers it. Put the sensor where the risk is, and give it its own failure analysis.' },
        { t: 'Design the task, not just the robot', d: 'If the human must hand over parts at speed, the fixture and the timing matter more than the payload rating.' },
        { t: 'Rehearse the stop', d: 'A protective stop that strands a half-finished assembly is a productivity bug. Recoverability is part of the specification.' }
      ],
      tradeoff: 'Stiffer, faster and more precise arms are also the ones that hurt. Compliance buys safety and costs bandwidth, accuracy and cycle time.',
      question: 'If you halve the arm speed, what happens to the cycle time, the safety distance and the number of stations the cell can feed?'
    },
    failure: {
      name: 'The cage that taught the wrong lesson',
      year: '1990s',
      text: 'Plenty of early "collaborative" installations kept the fence and simply put a person inside it, assuming sensors made proximity safe. Audits found light curtains muted by maintenance overrides while the arm still ran at full speed.',
      lesson: 'A safety function that can be bypassed for convenience will be bypassed. Design the cell so that the safe state is also the convenient one.'
    },
    numbers: [
      { v: '6', l: 'joints per arm in the teaching cell' },
      { v: '250 mm/s', l: 'typical reduced-speed ceiling near a person' },
      { v: '±0.1 mm', l: 'repeatability class for a small cobot' },
      { v: '1.5 m', l: 'reach envelope of a bench-top arm' }
    ],
    today: 'Collaborative arms are now common in electronics assembly, machine tending, laboratory work and food handling — places where batches are small and the cell has to be reconfigured weekly rather than yearly.',
    quiz: [
      { q: 'What replaced the safety fence in a collaborative cell?', o: ['A faster controller', 'Sensing plus a speed/force limit that depends on where the person is', 'A lighter payload', 'A taller robot'], a: 1, why: 'The cell trades separation for measured contact: distance and force are monitored, and the speed ceiling follows the person.' },
      { q: 'Why does a compliant joint make control harder?', o: ['It costs more', 'The spring adds a resonance and a lag between motor and joint', 'It cannot be back-driven', 'It reduces payload to zero'], a: 1, why: 'Compliance is a spring in series with the load, which introduces a low-frequency resonance and delays what the encoder sees.' },
      { q: 'A protective stop that leaves a part half-assembled is:', o: ['Acceptable, safety first', 'A design bug in the task and the recovery plan', 'Impossible to avoid', 'The operator\'s fault'], a: 1, why: 'Stopping safely is only half the requirement; the cell also has to be recoverable without scrapping work in progress.' }
    ],
    model: {
      name: 'Collaborative cell, live',
      hint: 'Walk the operator in with the separation slider and watch the arm derate, then stop. The status lamp and the strip chart show the same decision.',
      sim: 'A pick-and-place cycle in joint space, gated by a distance-based speed ceiling: full speed outside the warning band, linear derating inside it, monitored stop inside the envelope.',
      controls: controls([
        { id: 'speed', label: 'Cycle speed', min: 0.05, max: 1, step: 0.05, value: 0.75, unit: '×' },
        { id: 'human', label: 'Operator separation', min: 0.35, max: 2.2, step: 0.05, value: 1.15, unit: 'm' },
        { id: 'envelope', label: 'Stop radius', min: 0.4, max: 1.6, step: 0.05, value: 0.9, unit: 'm' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 202 */
  {
    n: 202,
    slug: 'analysis-and-synthesis',
    domain: 'Robotics',
    era: 'method → machine',
    title: 'Analysis and Synthesis: The Anatomy of a Robot',
    subtitle: 'Take it apart to understand it; put it together to build one.',
    hero: { a: 'Destroy', b: 'then build.' },
    lede: 'Science takes machines apart, engineering puts them together. A robot is the clearest case in technology where the two methods are not rivals but a loop: the parts list you find by disassembly is the shopping list you need for synthesis.',
    story: [
      { era: 'Method', head: 'Two directions of the same arrow', text: 'Analysis decomposes: what are the parts, what does each do, how do they interact? Synthesis composes: given a function, choose parts and connect them so the whole behaves. Neither is complete. A parts list without a function is a heap; a function without parts is a wish.' },
      { era: 'The module', head: 'Where the two methods meet', text: 'Engineers manage complexity by defining modules — base, torso, arm, wrist, end-effector, sensor head, controller. A module is a decision to hide detail behind an interface. It is also a claim that this boundary will survive the next redesign, which is often wrong.' },
      { era: 'Failure', head: 'Interfaces are where it breaks', text: 'Inside a module, the physics is understood. Between modules you find the real problems: a cable that cannot survive the joint range, a connector that will not fit through the wrist, a controller that is one pin short. Most robot prototypes die at an interface.' },
      { era: 'Practice', head: 'Teardown as a discipline', text: 'A good teardown is not destructive; it is documented. Photograph each layer, measure the fasteners, note the order. The exploded diagram that results is a design tool: it shows which parts cluster, which carry load, and which exist only to hold something else.' },
      { era: 'Now', head: 'Digital twins of the same habit', text: 'CAD assemblies reproduce the same loop in software. You can explode a model, inspect the parts and reassemble them in seconds — which is exactly what the slider on this page does, and exactly why the physical habit is still worth learning.' }
    ],
    how: [
      { t: 'Decompose by function', d: 'Ask what each module must deliver at its boundary — torque, stiffness, power, data, a mounting face — and write those down before naming the parts.' },
      { t: 'Explode in assembly order', d: 'Dissect along the path the factory would use. The removal sequence usually reveals which parts are structural and which are covers.' },
      { t: 'Recompose with tolerances', d: 'Every joint has play, every sensor has offset, every link bends. Synthesis that ignores tolerance produces a machine that only works in CAD.' },
      { t: 'Close the loop', d: 'Test the reassembled machine against the original function. If it cannot do what the analysis said it should, the model of the parts was wrong.' }
    ],
    thinking: {
      idea: 'A machine is a set of interfaces that happen to have metal around them.',
      moves: [
        { t: 'Name the boundary', d: 'For each module, state what crosses it: force, heat, electrons, bytes, or a person\'s hand.' },
        { t: 'Ask what must never cross', d: 'Ground loops, stray torque, water and vibration all travel the wrong way along a well-designed interface.' },
        { t: 'Keep one thread of truth', d: 'Whether it is a CAD tree or a teardown notebook, one place must record what the machine really is.' },
        { t: 'Rebuild to check understanding', d: 'If you cannot reassemble it without the notes, you did not understand it.' }
      ],
      tradeoff: 'Modularity buys reuse and costs mass, stiffness and part count. The best robots are modular where change is likely and monolithic where stiffness matters.',
      question: 'Which three parts of your favourite machine could be deleted if the interfaces around them were redesigned?'
    },
    failure: {
      name: 'The parts bin that became a design',
      year: '1970s →',
      text: 'Many teaching robots were designed around whatever actuators the lab already owned. Each module worked; the assembly could not reach its own work envelope because the wrist servo was the only one on the shelf.',
      lesson: 'Synthesis driven by the parts you have produces a machine that inherits their constraints. Start from the function, then shop.'
    },
    numbers: [
      { v: '6', l: 'modules in the teaching anatomy' },
      { v: '1', l: 'controller for the whole chain' },
      { v: '3', l: 'energy domains crossing the modules: electrical, mechanical, thermal' },
      { v: '0', l: 'parts that exist only in the drawing' }
    ],
    today: 'Every commercial robot is documented as an assembly with serviceable modules, and every serious engineering course still begins with a teardown — the habit scales from a hobby servo to a surgical system.',
    quiz: [
      { q: 'Analysis and synthesis are described here as:', o: ['Opposing methods', 'Complementary halves of one loop', 'Both branches of mathematics', 'Old and new approaches'], a: 1, why: 'Disassembly gives the parts list; assembly tests whether the parts actually add up to the function.' },
      { q: 'Most prototype failures happen:', o: ['Inside a module', 'At the interfaces between modules', 'In the software only', 'In the paint'], a: 1, why: 'Each module can be right on its own; the cable route, connector and mounting face between them are where the assumptions collide.' },
      { q: 'A module boundary is really:', o: ['A drawing convention', 'A decision to hide detail behind an interface', 'A manufacturing step', 'A safety rule'], a: 1, why: 'Modularity is an information-hiding choice, and its value depends on whether that boundary survives the next redesign.' }
    ],
    model: {
      name: 'Anatomy, apart and together',
      hint: 'Drag the assembly slider from 0 to 1 to take the robot to pieces along its own module axes; the sweep slider rehearses each joint in turn.',
      sim: 'Module groups translate along stored direction vectors with a ghost silhouette of the assembled robot; a joint rehearsal drives one axis at a time so each degree of freedom can be identified.',
      controls: controls([
        { id: 'spread', label: 'Assembly → apart', min: 0, max: 1, step: 0.01, value: 0.15, unit: '' },
        { id: 'sweep', label: 'Joint rehearsal', min: 0, max: 1, step: 0.05, value: 0.35, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 203 */
  {
    n: 203,
    slug: 'joints-and-degrees-of-freedom',
    domain: 'Robotics',
    era: '1954 → today',
    title: 'Joints, Links and Degrees of Freedom',
    subtitle: 'A shoulder is not one joint. It is three, and that is the whole design trick.',
    hero: { a: 'Complex motion,', b: 'simple joints.' },
    lede: 'A human shoulder can swing, lift and twist. A robot does not have a shoulder; it has a stack of one-axis joints arranged so that the sum looks like a shoulder. Counting those axes is the first real skill in robotics.',
    story: [
      { era: '1954', head: 'DeVilbiss and the programmable arm', text: 'George Devol patented a programmable article-transfer machine whose arm moved in general space by combining rotary joints. The insight was not the arm; it was that a chain of simple rotations can place a tool anywhere in a six-dimensional space.' },
      { era: '1961', head: 'Unimate counts six', text: 'Unimate combined revolute and prismatic joints to move in three dimensions with orientation. Six independent axes — three for position, three for orientation — became the working definition of a general-purpose manipulator.' },
      { era: 'Physics', head: 'Each joint costs something', text: 'Every added axis brings mass out at the end of the chain, a motor, an encoder, a cable path and a new failure mode. Redundant arms with seven axes exist precisely because the extra axis buys reachability around obstacles, at the price of a harder control problem.' },
      { era: 'Geometry', head: 'Reachable is not the same as usable', text: 'A six-axis arm has a large workspace but cannot pass through itself. Self-collision, joint limits and singular configurations — where a small tool motion needs an enormous joint speed — cut the usable set far below the reachable one.' },
      { era: 'Now', head: 'Degrees of freedom everywhere', text: 'Mobile bases add three more (two translations and a heading), quadrotors add four, quadrupeds twelve. The vocabulary is the same: count the independent axes, then ask which ones the task actually needs.' }
    ],
    how: [
      { t: 'Hinge and slider', d: 'A revolute joint rotates about one axis; a prismatic joint slides along one. Both remove one relative freedom and both need one actuator to be controlled.' },
      { t: 'Compose the chain', d: 'Multiply joint transforms from base to tool. Each transform depends on one joint variable, so the tool pose is a function of the whole vector of angles.' },
      { t: 'Count position and orientation', d: 'Three coordinates place a point; three more orient a body. A general manipulator therefore needs six independent axes to hold an object in an arbitrary pose.' },
      { t: 'Beware singularities', d: 'Where two axes line up, the arm loses an effective direction and the solver demands infinite joint speed. Programmers keep the wrist away from straight-line configurations for a reason.' }
    ],
    thinking: {
      idea: 'Count the axes, then check where they stop being independent.',
      moves: [
        { t: 'Label every axis', d: 'Draw the axis of rotation on each joint before drawing the link. The picture that results is the machine.' },
        { t: 'Compute the reach you need', d: 'Work backwards from the task envelope rather than forwards from the parts you like.' },
        { t: 'Look for the singularity', d: 'At full extension and at wrist alignment the Jacobian loses rank; plan trajectories that go around, not through.' },
        { t: 'Spend axes where the task is', d: 'A welding robot needs orientation precision at the torch; a palletiser mostly needs reach and speed.' }
      ],
      tradeoff: 'More axes mean more reach and dexterity but more mass, cost and control difficulty. Every redundant axis must earn its place in the task.',
      question: 'Your arm can reach a point elbow-up or elbow-down. Which solution keeps the wrist further from its singularity?'
    },
    failure: {
      name: 'The wrist that ran away',
      year: '1980s',
      text: 'Early six-axis robots could be commanded through a wrist singularity; the inverse kinematics demanded a joint rate the motor could not deliver, and the arm tripped or lurched. Programmers learned to keep the tool axis away from the forearm axis.',
      lesson: 'A kinematic model that is mathematically valid can still be physically impossible. Check joint-rate and torque limits along the path, not just at the endpoints.'
    },
    numbers: [
      { v: '6', l: 'independent axes for arbitrary pose' },
      { v: '3', l: 'axes in a human-like shoulder' },
      { v: '2', l: 'parallel hinges that make the elbow fold' },
      { v: '1', l: 'singularity that ruins a straight-line path' }
    ],
    today: 'Six-axis arms dominate factories, seven-axis collaborative arms are common in labs, and mobile manipulators add a whole base to the count — but the questions are still "how many independent axes" and "where do they stop being independent".',
    quiz: [
      { q: 'Why does a general manipulator need six axes?', o: ['To look human', 'Three to place a point and three to orient a body', 'Because motors come in sixes', 'To reach the floor'], a: 1, why: 'Position is three numbers and orientation is three more, so six independent joint variables are needed to command an arbitrary pose.' },
      { q: 'A singularity is a configuration where:', o: ['The robot is broken', 'Two axes align so the arm loses an effective direction', 'The motors overheat', 'The payload is too heavy'], a: 1, why: 'The Jacobian loses rank, so a small tool motion can demand an unbounded joint rate.' },
      { q: 'Adding a seventh axis mainly buys:', o: ['Payload', 'Reach around obstacles at the cost of a harder control problem', 'Accuracy', 'Battery life'], a: 1, why: 'Redundancy gives the solver a family of solutions, which is useful for avoiding obstacles and joint limits — and harder to control.' }
    ],
    model: {
      name: 'Five-axis arm, joint by joint',
      hint: 'Each slider is one physical axis. The sweep slider rehearses them in order, and the orange trace is the path of the tool centre point.',
      sim: 'Forward kinematics through five revolute joints; the tool centre point is read from the world matrix each frame and pushed into a rolling trail, so the shape of the reachable path is drawn as it is explored.',
      controls: controls([
        { id: 'base', label: 'Joint 1 · base', min: -170, max: 170, step: 5, value: 0, unit: '°' },
        { id: 'shoulder', label: 'Joint 2 · shoulder', min: 0, max: 85, step: 5, value: 30, unit: '°' },
        { id: 'elbow', label: 'Joint 3 · elbow', min: 0, max: 115, step: 5, value: 60, unit: '°' },
        { id: 'wrist', label: 'Joint 4 · wrist', min: -60, max: 60, step: 5, value: 15, unit: '°' },
        { id: 'sweep', label: 'Axis rehearsal', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 204 */
  {
    n: 204,
    slug: 'sensors',
    domain: 'Robotics',
    era: '1966 → today',
    title: 'Sensors: How a Robot Asks Questions',
    subtitle: 'Every sensor answers exactly one question, badly.',
    hero: { a: 'Common sense', b: 'starts with sensors.' },
    lede: 'Baxter knows it has picked up a cup because four sensors in its wrist say so, and it knows where the cup is because a camera says so. A sensor is a question with a number for an answer — and a failure mode attached.',
    story: [
      { era: '1966', head: 'Shakey looks around', text: 'Shakey, built at the Stanford Research Institute between 1966 and 1972, combined a television camera, a rangefinder and bump sensors with a computer that could plan. Life magazine called it the first electronic person; what made it new was not the body but the loop from sensing to reasoning to motion.' },
      { era: '1980s', head: 'Encoders make repeatability', text: 'Optical encoders in every joint let a robot know its own configuration to a fraction of a degree. Repeatability — returning to the same place — became far more valuable than absolute accuracy, because a factory only needs the robot to do the same thing again.' },
      { era: '2000s', head: 'Depth and range', text: 'Lidar, structured light and stereo cameras turned the problem from "what is in this image" into "what is the geometry of this room". A 360° lidar gave mobile robots a reliable distance ring, which is still the backbone of indoor navigation.' },
      { era: '2010s', head: 'Touch comes back', text: 'Torque sensors, force/torque pucks and joint-current sensing let a robot feel contact. In a collaborative arm this is a safety function: the wrist camera answers "where is the object", the force sensor answers "did I just hit a person".' },
      { era: 'Now', head: 'Fusion is the real sensor', text: 'No single sensor is trustworthy. A practical robot fuses a fast, drifting inertial unit with a slow, absolute camera and a range ring, and then checks the three against each other. The number that matters is not the measurement but its uncertainty.' }
    ],
    how: [
      { t: 'Encoders: where am I?', d: 'A patterned disc and a light beam count increments of joint rotation. Absolute encoders also report which sector they are in at power-up, which saves a homing routine.' },
      { t: 'Cameras: what is out there?', d: 'A camera returns a projection, so depth must be inferred by geometry, by motion, by a known object size, or by a second camera.' },
      { t: 'Lidar: how far?', d: 'Time of flight, or triangulation. A spinner turns a single rangefinder into a 360° slice; the result is a point cloud, not a picture.' },
      { t: 'Force: did I touch it?', d: 'Strain gauges or elastic elements measure the torque a joint is transmitting. Subtract the arm\'s own weight and what is left is contact.' }
    ],
    thinking: {
      idea: 'Write down the question before choosing the sensor.',
      moves: [
        { t: 'State the question', d: '"Where is the cup on the table" is a different question from "is there anything within 2 m", and it needs a different sensor.' },
        { t: 'Name the failure mode', d: 'Ultrasonic misses soft cloth; cameras fail on reflective surfaces; lidar sees glass badly. Design the cell so that no single failure is fatal.' },
        { t: 'Quantify uncertainty', d: 'A measurement without a variance cannot be fused. Give every reading an error estimate, even a rough one.' },
        { t: 'Cross-check', d: 'If the camera and the force sensor disagree about whether the gripper is holding something, believe the force sensor.' }
      ],
      tradeoff: 'Sensitivity buys information and costs noise, latency and cost. The best sensor set is the smallest one that still answers the questions the task cannot survive without.',
      question: 'Your robot must detect a person entering its cell. Which sensor would you trust, and what would you check it against?'
    },
    failure: {
      name: 'The glass wall',
      year: '2000s',
      text: 'Mobile robots fitted with lidar drove confidently into glass partitions: the beam passed through or scattered away, so the map contained a doorway where a wall existed. Fixes ranged from frosted strips to ultrasonic backups.',
      lesson: 'Every sensor has a blind spot with a shape. Learn the shape, then design the environment or add a sensor that covers it.'
    },
    numbers: [
      { v: '4', l: 'wrist sensors that tell Baxter it has a cup' },
      { v: '3', l: 'accelerometer axes in the cuff' },
      { v: '360°', l: 'coverage of a spinning lidar slice' },
      { v: '50 Hz+', l: 'typical rate for a safety-rated scanner' }
    ],
    today: 'Sensor suites are the main cost driver in mobile robots, and the industry is moving steadily toward cheaper solid-state range sensing plus heavy computation — but the discipline is unchanged: one question, one sensor, one documented failure mode.',
    quiz: [
      { q: 'A camera answers which question best?', o: ['How far is the wall?', 'Where is that object in my field of view?', 'How heavy is the cup?', 'Am I touching something?'], a: 1, why: 'A camera returns a projection; distance has to be inferred, but object location within the image is exactly what it measures.' },
      { q: 'Why is repeatability more useful than absolute accuracy in a factory?', o: ['It is cheaper', 'The robot only needs to return to the same taught point', 'It sounds better', 'Motors cannot be accurate'], a: 1, why: 'Production is built around taught positions, so coming back to the same place reliably is what makes the cell work.' },
      { q: 'The lidar glass failure teaches that:', o: ['Glass is invisible', 'Every sensor has a blind spot with a shape you must design for', 'Lidar is useless', 'Cameras are better'], a: 1, why: 'The beam passed through the partition, so the map contained a doorway. The fix was to change the environment or add another sensor.' }
    ],
    model: {
      name: 'Sensor head, live field of view',
      hint: 'Widen the FOV, shorten the range, add noise. The green cones are the camera, the blue fan is the lidar, and the markers light up when they are detected.',
      sim: 'Five markers are tested every frame against a field-of-view cone and a range limit, with a noise term that produces false positives and dropouts; a 48-ray lidar fan is analytic against the same marker positions.',
      controls: controls([
        { id: 'fov', label: 'Camera field of view', min: 12, max: 120, step: 2, value: 52, unit: '°' },
        { id: 'range', label: 'Sensing range', min: 0.5, max: 4, step: 0.1, value: 2.4, unit: 'm' },
        { id: 'noise', label: 'Sensor noise', min: 0, max: 0.5, step: 0.02, value: 0.06, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 205 */
  {
    n: 205,
    slug: 'controllers',
    domain: 'Robotics',
    era: '1940s → today',
    title: 'Controllers: The Loop That Makes It Autonomous',
    subtitle: 'Sensors collect; actuators act. The controller is the thing in between that decides.',
    hero: { a: 'The robot', b: 'is the loop.' },
    lede: 'What separates a remote-controlled machine from a robot is self-control. A microcontroller reads sensors, compares what it sees with what it wants, and writes a command — thousands of times a second, forever.',
    story: [
      { era: '1940s', head: 'The loop gets a name', text: 'Servo mechanisms in gun directors and aircraft autopilots formalised feedback: measure the error, act on it, measure again. Norbert Wiener\'s cybernetics gave the idea a vocabulary — and made it clear that the stability of the loop, not the power of the motor, is the hard part.' },
      { era: '1971', head: 'The microcontroller arrives', text: 'A single chip with a processor, memory and I/O made it affordable to put a computer inside a toy. The first consumer robots of the 1980s ran tiny control loops on exactly this hardware.' },
      { era: '1986', head: 'Subsumption', text: 'Rodney Brooks argued that intelligence could be layered behaviour rather than a central model: simple reactive loops, each overriding the one below, produced competent walking and wandering without a world model. The controller became an architecture, not just a gain.' },
      { era: '1990s', head: 'PID as the default', text: 'Proportional, integral and derivative terms became the universal starting point: P reacts to error, I removes steady offset, D damps overshoot. Most industrial motion in the world still runs on some variant of these three letters.' },
      { era: 'Now', head: 'Model predictive control', text: 'Cheap computation lets controllers optimise over a horizon, respecting torque limits and obstacles before they are reached. The loop is faster and smarter, but the question is unchanged: what do I do with the error, right now?' }
    ],
    how: [
      { t: 'Sense, compare, act', d: 'Read the sensor, subtract the setpoint, compute a command, write it to the actuator. Everything else is refinement.' },
      { t: 'The P term', d: 'Command is proportional to error. Too small and the robot is sluggish; too large and it oscillates around the target.' },
      { t: 'The I and D terms', d: 'The integral removes steady-state error (a slope, a constant load); the derivative anticipates, damping the approach.' },
      { t: 'Timing is part of the algorithm', d: 'A controller that runs at an irregular rate behaves like a different controller. Deterministic timing matters more than a fast average.' }
    ],
    thinking: {
      idea: 'Autonomy is a loop that closes faster than the world changes.',
      moves: [
        { t: 'Find the error signal', d: 'Every controller acts on a difference. If you cannot name the error, you do not have a controller.' },
        { t: 'Tune in the order P, D, I', d: 'Get the response roughly right, damp the overshoot, then remove the offset. Tuning all three at once is guesswork.' },
        { t: 'Check the limits', d: 'A controller that asks for 200% torque will saturate; saturation plus integral action causes wind-up and a sluggish recovery.' },
        { t: 'Test the disturbance', d: 'A step on the setpoint is easy. A step on the load is what separates a demo from a product.' }
      ],
      tradeoff: 'Aggressive gains give a fast, precise response and a fragile, oscillating one. Every tuning decision is a bet about how much the world will change under you.',
      question: 'Your robot overshoots and then creeps back. Which term would you change first, and what would you watch to confirm?'
    },
    failure: {
      name: 'The tadpole that only swam in circles',
      year: 'Teaching demo',
      text: 'A one-eyed tadpole robot steering toward light is the classic build: a light sensor, a microcontroller and a tail. With the gain set too high it overshoots the lamp on every pass and orbits it forever — the loop is stable, the behaviour is not.',
      lesson: 'Stability of the loop is necessary but not sufficient. The closed-loop behaviour must also be the behaviour you wanted.'
    },
    numbers: [
      { v: '3', l: 'terms in the default PID law' },
      { v: '1 kHz', l: 'typical inner-loop rate on a hobby servo drive' },
      { v: '2', l: 'sensors needed for a one-eyed tadpole to steer' },
      { v: '0', l: 'world models required for reactive control' }
    ],
    today: 'Every drone, vacuum robot and collaborative arm runs nested control loops: current, velocity, position and sometimes force. The gains change; the structure has not.',
    quiz: [
      { q: 'What makes a machine autonomous?', o: ['A battery', 'A closed loop from sensors to actuators that decides for itself', 'A remote control', 'A camera'], a: 1, why: 'Self-control is the definition: sensing is used to choose the next action without a human in the loop.' },
      { q: 'The integral term exists to:', o: ['Speed up the response', 'Remove steady-state error', 'Damp oscillation', 'Save power'], a: 1, why: 'It accumulates the error over time, so a persistent offset eventually produces enough command to cancel it.' },
      { q: 'A robot that orbits its target forever is:', o: ['Unstable', 'Stable but with the wrong closed-loop behaviour', 'Broken', 'Underpowered'], a: 1, why: 'The loop settles into a limit cycle: bounded, repeatable, and not what the designer wanted.' }
    ],
    model: {
      name: 'Control loop, live',
      hint: 'Set the target, then push Kp up until it rings. The chart plots setpoint, position and the command; the tail beats faster as the error grows.',
      sim: 'A second-order position loop with proportional and derivative action and a saturating command, integrated at the frame rate. The tail paddle rate is driven by the command magnitude, so an unstable loop visibly thrashes.',
      controls: controls([
        { id: 'kp', label: 'Proportional gain Kp', min: 0, max: 8, step: 0.1, value: 2.5, unit: '' },
        { id: 'kd', label: 'Derivative gain Kd', min: 0, max: 3, step: 0.05, value: 0.6, unit: '' },
        { id: 'target', label: 'Setpoint', min: 0, max: 1, step: 0.02, value: 0.6, unit: '' },
        { id: 'load', label: 'Disturbance load', min: 0, max: 1, step: 0.05, value: 0.2, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 206 */
  {
    n: 206,
    slug: 'deliberative-navigation',
    domain: 'Robotics',
    era: '1966 → 1972',
    title: 'Deliberative Navigation: Shakey and the Map',
    subtitle: 'The first robot that could change its mind.',
    hero: { a: 'Think first,', b: 'then move.' },
    lede: 'Shakey was slow, ugly and revolutionary: it built a model of its room, planned a route, drove it, noticed when the world disagreed, and planned again. That loop — sense, model, plan, act, replan — is still the backbone of mobile autonomy.',
    story: [
      { era: '1966', head: 'A robot with a world model', text: 'The Stanford Research Institute built Shakey with a TV camera, a rangefinder, bump sensors and a computer the size of a wardrobe. It could not be teleoperated: it had to decide where to go, so it needed an internal representation of the room.' },
      { era: '1969', head: 'STRIPS and the planner', text: 'The STRIPS planner represented the world as facts and actions as preconditions and effects. Given a goal, it searched for a sequence. For the first time a machine could work out that it had to move a box before it could pass.' },
      { era: '1970', head: 'Fame, and the limits', text: '"First electronic person" made the cover of Life. In the lab it worked; outside, the assumptions failed. Rooms are not tidy, lighting changes, and the plan is only as good as the map.' },
      { era: '1980s', head: 'The reactive backlash', text: 'Brooks and others pointed out that insects navigate without models. Deliberation fell out of fashion for a decade — until probabilistic methods could handle an uncertain map honestly.' },
      { era: 'Now', head: 'Plan, but cheaply', text: 'Modern navigation stacks still plan on a map, but they plan constantly and locally: a global route plus a rolling local planner that reacts in milliseconds. Deliberation survived by becoming incremental.' }
    ],
    how: [
      { t: 'Model the world', d: 'A grid or graph of free and occupied space, built from sensors and updated as the robot moves.' },
      { t: 'Search for a path', d: 'A* expands the cell with the lowest estimated total cost — distance so far plus distance to go — which is why it beats blind search.' },
      { t: 'Execute and watch', d: 'The robot follows the path while comparing what its sensors see with what the map predicted. Disagreement is information.' },
      { t: 'Replan', d: 'When the world changes, patch the map and search again. The expensive part is knowing when to stop and recompute.' }
    ],
    thinking: {
      idea: 'A plan is a hypothesis about the world, and the world gets a vote.',
      moves: [
        { t: 'Separate the map from the plan', d: 'The map is what you believe; the plan is what you intend. Mixing them makes both untestable.' },
        { t: 'Price the uncertainty', d: 'A cell near an obstacle is not simply free or blocked; give it a cost that reflects how sure you are.' },
        { t: 'Replan often, cheaply', d: 'Frequent local repairs beat one perfect global plan, because the world changes while you compute.' },
        { t: 'Log the disagreement', d: 'The gap between predicted and observed is the best debugging signal a mobile robot produces.' }
      ],
      tradeoff: 'Deliberation buys optimality and costs time. A robot that thinks for ten seconds can be outrun by a robot that reacts in ten milliseconds.',
      question: 'If the map is wrong but the plan is optimal, what is the robot\'s actual chance of arriving?'
    },
    failure: {
      name: 'The map that believed the furniture',
      year: '1970s →',
      text: 'Shakey-era robots assumed a static world. Move a chair and the map is wrong; the planner routes through a space that is now occupied. The robot needed a bump to discover the truth.',
      lesson: 'Any map is a snapshot. Replanning is not an optimisation, it is the mechanism that keeps a stale belief survivable.'
    },
    numbers: [
      { v: '6', l: 'years of Shakey development' },
      { v: '1', l: 'wardrobe-sized computer on board (off board, really)' },
      { v: 'A*', l: 'the search that made grid planning practical' },
      { v: '10 Hz', l: 'typical modern local replanning rate' }
    ],
    today: 'Warehouse robots, delivery robots and every autonomous vehicle run a version of Shakey\'s loop at a thousand times the speed, on maps built probabilistically rather than by hand.',
    quiz: [
      { q: 'What made Shakey different from a remote-controlled cart?', o: ['It was faster', 'It planned routes using an internal world model and replanned', 'It had a camera', 'It was electric'], a: 1, why: 'The novelty was the sense-model-plan-act loop: the robot decided where to go instead of being driven.' },
      { q: 'A* finds a path quickly because it:', o: ['Tries every route', 'Expands the cell with the lowest cost-so-far plus estimated cost-to-go', 'Moves in a straight line', 'Uses a camera'], a: 1, why: 'The heuristic steers the search toward the goal, so far fewer cells are expanded than in a blind search.' },
      { q: 'Why does a modern robot replan constantly?', o: ['Because planning is cheap', 'Because the map is always a stale snapshot of a changing world', 'To use more CPU', 'Because A* is unreliable'], a: 1, why: 'The world disagrees with the map, so the loop must repair the belief and the route continuously.' }
    ],
    model: {
      name: 'Grid planner, live',
      hint: 'Density changes the obstacle field; clearance changes the safety margin; the robot replans as the map updates. Green cells are the expanded search, the cyan line is the route.',
      sim: 'A 14×10 occupancy grid with A* over 4-neighbours, an inflation penalty from the clearance slider, and a roaming obstacle that invalidates the plan and forces a live replan while the robot drives.',
      controls: controls([
        { id: 'obstacles', label: 'Obstacle density', min: 0, max: 10, step: 1, value: 6, unit: '' },
        { id: 'clearance', label: 'Safety clearance', min: 0.2, max: 1, step: 0.05, value: 0.55, unit: 'cell' },
        { id: 'replan', label: 'Replan interval', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 207 */
  {
    n: 207,
    slug: 'sensorless-robots',
    domain: 'Robotics',
    era: '1990s → today',
    title: 'Sensorless Robots and Reactive Behaviour',
    subtitle: 'Take away the sensors and the map, and the body still knows things.',
    hero: { a: 'No eyes,', b: 'still moving.' },
    lede: 'A bristle-bot has no sensor, no controller and no map. It has a vibrating motor and curved legs, and it still finds its way around a room. That is not a trick; it is a lesson in how much behaviour lives in mechanics.',
    story: [
      { era: '1990s', head: 'BEAM robotics', text: 'Mark Tilden built robots from solar cells, capacitors and analogue circuits that reacted to light and collision without a processor. Behaviour came from wiring, and the machines were robust precisely because there was no program to crash.' },
      { era: '2000s', head: 'The bristle bot', text: 'A pager motor with an offset mass, glued to a toothbrush head, vibrates the bristles. The legs are curved and flexible, so the vibration is rectified into forward motion. The "gait" is a property of the material, not of software.' },
      { era: '2010s', head: 'The toy that proves the point', text: 'Hexbug Nano is the commercial version: no sensors at all, and yet it explores floors, rights itself and bounces off walls. Watching it, you attribute intention to a machine that has none.' },
      { era: 'Theory', head: 'Morphological computation', text: 'The idea has a name: some of the computation a robot needs is done by its body. Compliance, geometry and dynamics can substitute for sensing and control, and they never need a battery to think.' },
      { era: 'Now', head: 'Cheap swarms', text: 'Vibration-driven and purely mechanical robots are being revisited for disposable or very large-number applications, where a robot that costs pennies and cannot be programmed is exactly the right machine.' }
    ],
    how: [
      { t: 'Vibration to motion', d: 'An offset mass spins and shakes the body. Flexible angled legs grip on one half of the cycle and slip on the other, rectifying the shake into a net displacement.' },
      { t: 'Random walk as a strategy', d: 'With no map, the best coverage strategy is often a random trajectory with a bias away from the last collision. It is inefficient and extremely robust.' },
      { t: 'Collision as the only sensor', d: 'Walls stop it and turn it. The environment supplies the feedback that the electronics do not.' },
      { t: 'Righting by geometry', d: 'A low centre of mass and curved legs mean that being flipped is a temporary state, not a failure.' }
    ],
    thinking: {
      idea: 'Every behaviour you can put in the body is a behaviour you do not have to compute.',
      moves: [
        { t: 'Ask what the body can do', d: 'Before adding a sensor, check whether a shape, a spring or a mass could produce the same behaviour.' },
        { t: 'Use the world as memory', d: 'A wall is a free sensor; a slope is free energy. Design so the environment does work for you.' },
        { t: 'Prefer robustness to optimality', d: 'A random walk covers a floor slowly and never gets confused. An optimal planner covers it quickly and breaks when the map is wrong.' },
        { t: 'Test in the mess', d: 'Sensorless machines shine exactly where models fail: carpets, thresholds, clutter.' }
      ],
      tradeoff: 'Removing sensors makes a robot cheaper and tougher and blind. The design question is which affordance you are willing to lose.',
      question: 'Which of your robot\'s “sensors” could be replaced by a piece of geometry that does the same job for free?'
    },
    failure: {
      name: 'The robot that could not tell when it was stuck',
      year: '2000s',
      text: 'Cheap sensorless sweepers have no way to detect a corner: the vibration continues, the machine stays put, and the floor never gets cleaned. Without any sensing, there is no failure signal at all.',
      lesson: 'A robot with no sensors cannot report its own failure. Somewhere in the system there must be one channel that says “I am not making progress”.'
    },
    numbers: [
      { v: '0', l: 'sensors in a bristle bot' },
      { v: '1', l: 'actuator, vibrating an offset mass' },
      { v: '6', l: 'flexible legs doing the rectification' },
      { v: '100%', l: 'of the map it needs is the room itself' }
    ],
    today: 'Morphological computation is a serious research theme: soft robots, passive dynamic walkers and vibration-driven micro-robots all exploit the body as computing hardware.',
    quiz: [
      { q: 'What does a bristle bot use instead of sensors?', o: ['A camera', 'Its own mechanics and the environment', 'A remote control', 'A map'], a: 1, why: 'The angled flexible legs rectify vibration into motion, and walls provide the only feedback the machine needs.' },
      { q: 'Morphological computation means:', o: ['Calculating shapes', 'The body itself performing part of the control job', 'Computing in the cloud', 'A software library'], a: 1, why: 'Geometry, compliance and dynamics can substitute for sensing and control, which is why a sensorless robot still behaves.' },
      { q: 'The main weakness of a sensorless robot is:', o: ['It is slow', 'It cannot detect its own failure or being stuck', 'It cannot move', 'It needs a big battery'], a: 1, why: 'With no sensing there is no error signal, so a stuck machine simply vibrates forever.' }
    ],
    model: {
      name: 'Bristle bot, live walk',
      hint: 'Vibration sets the shake amplitude, leg count changes the gait, and the surface slider changes how much the legs grip. The trail shows the random walk accumulating.',
      sim: 'A stochastic walk with heading noise proportional to vibration, reflection at the walls, and a speed envelope derived from leg count and surface grip. No map and no planner: only the walls and a random turn on contact.',
      controls: controls([
        { id: 'vibrate', label: 'Vibration', min: 0, max: 1, step: 0.05, value: 0.7, unit: '' },
        { id: 'legs', label: 'Leg count', min: 3, max: 12, step: 1, value: 8, unit: '' },
        { id: 'surface', label: 'Surface grip', min: 0, max: 1, step: 0.05, value: 0.45, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 208 */
  {
    n: 208,
    slug: 'hacking-hardware',
    domain: 'Robotics',
    era: 'craft → machine',
    title: 'Hacking Hardware: Circuits, Tools and Kits',
    subtitle: 'A multimeter, a breadboard and the honesty to measure before you believe.',
    hero: { a: 'Check it', b: 'with a meter.' },
    lede: 'Every complex robot began as a hacked toy. The skills are unglamorous: measure continuity, respect the voltage, keep the polarity straight, and never trust a connection you have not tested.',
    story: [
      { era: 'Toolkit', head: 'The first instrument is a meter', text: 'A multimeter turns an invisible circuit into numbers. Continuity tells you whether a joint is real, voltage tells you whether the supply is what you think, current tells you whether the motor is stalling.' },
      { era: 'Technique', head: 'Breadboard first, solder later', text: 'A breadboard lets a circuit be wrong cheaply. Solder is a commitment; a prototype should earn it. Colour-coded jumpers and a photographed layout are the difference between a hack and a hazard.' },
      { era: 'Safety', head: 'Eyes, heat and polarity', text: 'Safety glasses are for solder spatter and cut leads, not for show. Reversing power on a lithium cell or a microcontroller is the fastest way to convert a five-dollar part into smoke.' },
      { era: 'Hacking', head: 'A toy is a robot with a nicer body', text: 'Most cheap robots contain a motor, a battery box and a switch. Cut into that circuit and the toy becomes a platform: the mechanics are already paid for, and the interesting work is the control.' },
      { era: 'Now', head: 'The same skills at every scale', text: 'A technician at a robot company uses the same habits on a six-axis cell that a hobbyist uses on a breadboard: measure, isolate, substitute, retest. The scale changes; the method does not.' }
    ],
    how: [
      { t: 'Ohm\'s law as a first check', d: 'Voltage equals current times resistance. If a measured current is far from the prediction, something is shorted, stalled or mis-specified.' },
      { t: 'Test continuity first', d: 'Before powering anything, buzz out the connections. Most “dead” circuits are a wire in the wrong row.' },
      { t: 'Separate power and signal', d: 'Motors pull spikes that reset microcontrollers. Give the motor its own supply, join the grounds, and add capacitance.' },
      { t: 'Document the hack', d: 'Photograph the board, label the wires, write down what you changed. A hack you cannot reverse is a bug you cannot fix.' }
    ],
    thinking: {
      idea: 'Measure the world before modelling it.',
      moves: [
        { t: 'Isolate the fault', d: 'Divide the circuit in half, test each half. Guessing is slower than bisecting.' },
        { t: 'Substitute, do not argue', d: 'Swap the suspect component for a known-good one; a two-minute test beats an hour of theory.' },
        { t: 'Design for the mistake', d: 'Series protection, keyed connectors, a fuse. Assume someone will plug it in backwards.' },
        { t: 'Leave the meter on the bench', d: 'A robot project with no meter on the bench is a project that will debug by superstition.' }
      ],
      tradeoff: 'Cheap parts and quick hacks get you moving and hide your worst failure modes. Buy the margin where the robot could hurt someone or itself.',
      question: 'Your motor spins slowly and the controller resets when it starts. What do you measure first?'
    },
    failure: {
      name: 'The brownout that looked like software',
      year: 'any week, any lab',
      text: 'A hacked toy stalls its motor against a table edge; the current spike drags the shared supply down, the microcontroller browns out and reboots, and the robot behaves “randomly”. Hours get lost in the code.',
      lesson: 'Electrical faults masquerade as software bugs. When behaviour is erratic and correlated with motion, measure the supply rail before reading the source.'
    },
    numbers: [
      { v: '1', l: 'multimeter worth more than any tutorial' },
      { v: '0.1 Ω', l: 'a dry joint hiding in a continuity test' },
      { v: '2', l: 'supplies recommended: one for motors, one for logic' },
      { v: '5 V', l: 'the rail most hobby logic expects' }
    ],
    today: 'Kits and 3D printing lowered the barrier to a working prototype, but the diagnosis skills are unchanged and still the difference between a toy and a machine.',
    quiz: [
      { q: 'Before powering a new circuit you should:', o: ['Read the datasheet again', 'Check continuity of every connection', 'Add more voltage', 'Solder everything twice'], a: 1, why: 'Most failures are wiring errors, and continuity testing finds them before anything can be damaged.' },
      { q: 'Motors and microcontrollers share a supply. The classic failure is:', o: ['The motor runs backwards', 'A current spike browns out the logic', 'The code compiles slowly', 'The battery charges'], a: 1, why: 'Stall current collapses the rail, the logic resets, and the symptom looks like a software bug.' },
      { q: 'Why breadboard before soldering?', o: ['It looks tidy', 'It lets the circuit be wrong cheaply and reversibly', 'Solder is expensive', 'Breadboards are faster'], a: 1, why: 'A prototype should earn the commitment of solder; a breadboard makes mistakes cheap to fix.' }
    ],
    model: {
      name: 'Breadboard circuit, live',
      hint: 'Voltage and resistance set the current; the load slider simulates a stalled motor. The LED brightness and the motor speed follow the numbers, not the other way round.',
      sim: 'Ohm\'s law with a stall factor: current equals voltage divided by resistance, times a load term; LED emission is proportional to power and the motor spins at a rate set by the remaining headroom.',
      controls: controls([
        { id: 'volts', label: 'Supply voltage', min: 0, max: 12, step: 0.5, value: 6, unit: 'V' },
        { id: 'ohms', label: 'Series resistance', min: 1, max: 40, step: 1, value: 12, unit: 'Ω' },
        { id: 'load', label: 'Mechanical load', min: 0, max: 1, step: 0.05, value: 0.3, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 209 */
  {
    n: 209,
    slug: 'scaling-up',
    domain: 'Robotics',
    era: '2000s → today',
    title: 'Scaling Up: Teams, Money and a Clear Goal',
    subtitle: 'Complex robots are built by organisations, not by heroes.',
    hero: { a: 'People, budget,', b: 'and a spec.' },
    lede: 'A kit robot needs an afternoon. A complex robot needs a biologist, a mechanical engineer, an electrical engineer, a systems integrator — and a written goal that survives the first prototype.',
    story: [
      { era: '2000s', head: 'Madeleine and the team', text: 'The Vassar biorobotics group built an amphibious robot turtle, Madeleine, with Nekton Research. The team included a biologist, a cognitive scientist, a conceptual designer, a mechanical engineer, an electrical engineer and a systems integrator, because no two of those people cared about the same failure.' },
      { era: 'Budget', head: 'Money is a design constraint', text: 'Every subsystem competes for the same budget. A better actuator means a worse battery or one less sensor. Deciding what the robot will not do is the cheapest engineering available.' },
      { era: 'Spec', head: 'Write the requirement that can fail', text: '"Be agile" cannot be tested. "Turn within one body length at walking speed, in 30 cm of water, for 20 minutes" can. Requirements that cannot fail cannot guide a team.' },
      { era: 'Interface', head: 'The systems integrator earns their seat', text: 'Integration is a discipline: someone must own the boundaries — connectors, protocols, power budget, mass budget — or every subsystem will be individually correct and jointly incompatible.' },
      { era: 'Now', head: 'Small teams, big machines', text: 'Modern robotics startups do with twelve people what needed two hundred in 1990, because simulation, standard actuators and open software removed most of the cost of being wrong.' }
    ],
    how: [
      { t: 'Decompose the goal', d: 'Turn the mission into measurable requirements per subsystem: speed, endurance, mass, cost, environment.' },
      { t: 'Allocate the budgets', d: 'Mass, power, thermal and monetary budgets are allocated top-down and tracked like money, because they are money.' },
      { t: 'Integrate in stages', d: 'Bring up subsystems on the bench, then in pairs, then the whole robot. Integration surprises are cheapest early.' },
      { t: 'Hold a design review that can say no', d: 'A review without the authority to cancel a subsystem is a status meeting.' }
    ],
    thinking: {
      idea: 'A complex robot is a set of promises between teams.',
      moves: [
        { t: 'Make the requirement testable', d: 'If you cannot write the test, you have not written the requirement.' },
        { t: 'Spend the margin early', d: 'Mass and power margins evaporate in the last third of a project; reserve them explicitly.' },
        { t: 'Name the integrator', d: 'One person must be accountable for the boundaries, not for the subsystems.' },
        { t: 'Plan the failure demo', d: 'Decide in advance which subsystem you will drop when the schedule slips. Everyone will pretend this is unnecessary.' }
      ],
      tradeoff: 'Ambitious requirements attract funding and break schedules. A programme needs enough ambition to matter and enough slack to survive its own optimism.',
      question: 'Which single requirement, if relaxed by 20%, would buy the most schedule on your project?'
    },
    failure: {
      name: 'The integration that never happened',
      year: 'recurring',
      text: 'A common pattern in student and startup robotics: every subsystem passes its own test, and the assembled robot runs for eleven minutes because nobody owned the power budget. The failure is organisational, not technical.',
      lesson: 'Budgets that no one owns are budgets that will be exceeded. Assign the mass, power and thermal ledgers to a named person with authority.'
    },
    numbers: [
      { v: '6', l: 'disciplines on the Madeleine team' },
      { v: '3', l: 'budgets that sink projects: mass, power, schedule' },
      { v: '1', l: 'systems integrator who owns the interfaces' },
      { v: '20%', l: 'margin worth reserving on every budget' }
    ],
    today: 'Robot companies organise around systems engineering for exactly the reason the lecture gives: the machine is now too complex for any one person to hold, so the organisation has to hold it instead.',
    quiz: [
      { q: 'Why does a complex robot need a systems integrator?', o: ['To write code', 'Someone must own the interfaces and budgets between subsystems', 'To buy parts', 'To run meetings'], a: 1, why: 'Each subsystem can pass its own test while the combination fails; the integrator is accountable for the boundaries.' },
      { q: 'A good requirement is one that:', o: ['Sounds impressive', 'Can fail a test you can actually run', 'Is short', 'Uses numbers'], a: 1, why: 'Requirements guide engineering only if there is an observable test that can prove them false.' },
      { q: 'Which budget most often breaks a prototype?', o: ['Paint', 'Power and thermal budget', 'Screws', 'Documentation'], a: 1, why: 'Mass and power margins are quietly consumed by every subsystem, and the assembled robot runs out of current or cooling.' }
    ],
    model: {
      name: 'Mass and power budget, live',
      hint: 'Add mass and payload, then trade battery capacity against it. The runtime read-out is the whole lecture in one number: endurance is a budget, not a feature.',
      sim: 'A first-order energy model: runtime equals usable battery energy divided by (rolling resistance plus hill-climb power plus payload penalty), with a payload fraction that also raises the mass.',
      controls: controls([
        { id: 'mass', label: 'Chassis mass', min: 1, max: 20, step: 0.5, value: 6, unit: 'kg' },
        { id: 'battery', label: 'Battery energy', min: 5, max: 60, step: 1, value: 24, unit: 'Wh' },
        { id: 'payload', label: 'Payload', min: 0, max: 5, step: 0.25, value: 1.5, unit: 'kg' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 210 */
  {
    n: 210,
    slug: 'service-robots-at-home',
    domain: 'Robotics',
    era: '2002 → today',
    title: 'Service Robots at Home: Dustbot and the Trash',
    subtitle: 'The hardest part of a home robot is the home.',
    hero: { a: 'Someone has to', b: 'take out the trash.' },
    lede: 'Dustbot came when called, collected rubbish in cramped Italian streets and took it to a depot. Roomba has sold tens of millions of units. Neither is impressive in a lab; both have to work in a house.',
    story: [
      { era: '1991', head: 'Indoor couriers first', text: 'Helpmate began moving supplies around a hospital in 1991, following ceiling markers. It proved the economics: a robot that carries things for eight hours is worth more than a robot that demonstrates dexterity for eight minutes.' },
      { era: '2002', head: 'Roomba changes the price', text: 'iRobot put a disc with two driven wheels and a bump sensor into homes for the price of a good vacuum. It did not map; it wandered, and it worked because a house is small and the customer only cares about the floor.' },
      { era: '2009', head: 'Dustbot and the city', text: 'The European Dustbot project sent a wheeled robot through narrow streets to collect bags on request. The robot worked; the business model did not. Households still had to carry the bag to the kerb.' },
      { era: '2010s', head: 'Mapping arrives', text: 'Cameras and lidar made cheap mapping possible, so vacuum robots stopped wandering and started planning. Coverage went up, complaints went down, and the software became the product.' },
      { era: 'Now', head: 'Reliability is the feature', text: 'A home robot has to survive pet hair, thresholds, cables and children, for years, with no maintenance. The design driver is not capability but the long tail of mess.' }
    ],
    how: [
      { t: 'Coverage strategy', d: 'Random bounce is robust and slow; boustrophedon (back-and-forth) lanes are efficient and need localisation; spirals work in open rooms. Most products blend all three.' },
      { t: 'Sensors that survive a home', d: 'Bump switches, cliff sensors, wheel odometry and a camera. Nothing is allowed to be fragile, because the user will not maintain it.' },
      { t: 'Docking and charging', d: 'A home robot has to find its own charger, align to it and survive being moved. That is a docking problem, not a driving problem.' },
      { t: 'Cheap autonomy', d: 'Coverage does not require a perfect map. A robot that cleans 95% of the floor and never gets stuck is better than one that plans perfectly and needs rescuing.' }
    ],
    thinking: {
      idea: 'A consumer robot is judged by the failures it avoids, not the features it lists.',
      moves: [
        { t: 'Design for the worst room', d: 'Cables, rugs, pet accidents. The tail of the mess distribution is the product.' },
        { t: 'Prefer recovery to perfection', d: 'A robot that gets unstuck is worth more than one that never gets stuck.' },
        { t: 'Measure coverage, not path length', d: 'The customer buys a clean floor; the path is an implementation detail.' },
        { t: 'Make maintenance invisible', d: 'Emptying a bin should be the only task the user ever performs.' }
      ],
      tradeoff: 'Cost buys adoption and forces sensor frugality; every extra sensor must earn its price in reduced support calls.',
      question: 'Your robot cleans 90% of a room in 30 minutes or 97% in 90 minutes. Which do you ship to a customer who is home?'
    },
    failure: {
      name: 'The robot that ate the rug',
      year: '2000s',
      text: 'Early vacuum robots tangled in tassels and cables, stopping dead in the middle of a room. The navigation was fine; the mechanical interaction with household clutter was not.',
      lesson: 'In a home, the environment is the adversary. Test with the mess, not with the tidy test room.'
    },
    numbers: [
      { v: '1991', l: 'Helpmate, the first hospital courier' },
      { v: '2002', l: 'Roomba reaches homes' },
      { v: '2', l: 'driven wheels and one caster in a classic vacuum robot' },
      { v: '95%', l: 'coverage that feels complete to a customer' }
    ],
    today: 'Home robots now map, remember rooms and empty themselves, but the industry still competes on the same two metrics the lecture identifies: coverage and the number of times the human has to intervene.',
    quiz: [
      { q: 'Why did Roomba wander instead of mapping?', o: ['Mapping was illegal', 'A house is small enough that robust random coverage works, and it was cheap', 'Cameras did not exist', 'Customers preferred it'], a: 1, why: 'Cheap bump-and-turn coverage was good enough for a small floor, and the price is what made the product succeed.' },
      { q: 'The Dustbot lesson is mainly about:', o: ['Wheels', 'The gap between a working robot and a viable service', 'Batteries', 'Sensors'], a: 1, why: 'The machine worked; the chain of human tasks around it did not change, so the business case collapsed.' },
      { q: 'In a home, the design driver is:', o: ['Maximum speed', 'The long tail of mess and the cost of a support call', 'Elegance', 'Payload'], a: 1, why: 'Reliability against cables, pets and thresholds decides whether the product survives its first month.' }
    ],
    model: {
      name: 'Coverage robot, live',
      hint: 'Change the cleaning pattern and speed. The pale floor cells turn green as they are covered; the read-out shows coverage and the number of rescues.',
      sim: 'A wheeled robot integrating a coverage policy (bounce, lane sweep or spiral) on a discretised floor, marking cells as cleaned and counting wall contacts as rescues.',
      controls: controls([
        { id: 'pattern', label: 'Cleaning pattern', min: 0, max: 2, step: 1, value: 1, unit: '' },
        { id: 'speed', label: 'Drive speed', min: 0.2, max: 1.2, step: 0.05, value: 0.7, unit: 'm/s' },
        { id: 'dirt', label: 'Dirt concentration', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 211 */
  {
    n: 211,
    slug: 'industrial-manipulators',
    domain: 'Robotics',
    era: '1961 → today',
    title: 'Industrial Manipulators: The Factory Workcell',
    subtitle: 'A million robots at work, almost none of them humanoid.',
    hero: { a: 'Repetition,', b: 'perfected.' },
    lede: 'The robots that built the modern economy are not shaped like us. They are arms in cages doing the same motion a million times, and their value comes from the part of the job that never changes.',
    story: [
      { era: '1973', head: 'KUKA\'s first arm', text: 'KUKA built its first industrial robot in 1973; by the 1980s the six-axis arm was the standard shape of factory automation. Its world is structured by design: fixtures hold the part, the floor is flat, and the lighting never changes.' },
      { era: '1985', head: 'Robots building robots', text: 'Fanuc pioneered robots making robots, which is the purest expression of the idea: the task is so repeatable that it can be automated by a machine that itself was automated.' },
      { era: '1990s', head: 'Tools, not hands', text: 'Industrial robots rarely grip; they carry tools. Weld guns, paint atomisers, grinders and sealant nozzles turn a general arm into a specific machine. The end-effector is where the process knowledge lives.' },
      { era: '2000s', head: 'Accuracy and cycle time', text: 'Competition moved to seconds and tenths of a millimetre. Absolute accuracy requires calibration because the kinematic model is never exactly the built machine; repeatability is easier and often enough.' },
      { era: 'Now', head: 'Same arm, new senses', text: 'Vision, force control and simulation let arms do shorter runs and pick from bins, but the workcell idea survives: the robot is fast because everything around it was designed to be boring.' }
    ],
    how: [
      { t: 'Link and joint', d: 'A rigid link holds two joints a fixed distance apart; the motor often lives in the previous link and drives through a reducer, which keeps moving mass down.' },
      { t: 'Taught positions', d: 'An operator jogs the arm to each waypoint and stores the joint angles. The controller interpolates; the accuracy of the job depends on the repeatability of the machine, not on a model of the world.' },
      { t: 'Cycle time arithmetic', d: 'Time is the sum of move times, which scale with distance and with the acceleration the structure allows. Payload reduces acceleration, so it lengthens the cycle.' },
      { t: 'Workcell design', d: 'Fixtures, part presentation, safety fencing and tool changing decide throughput more than the arm\'s top speed.' }
    ],
    thinking: {
      idea: 'Automation pays when the world can be made boring.',
      moves: [
        { t: 'Fixture the part', d: 'Every degree of freedom you remove from the work is accuracy you do not have to buy from the robot.' },
        { t: 'Measure repeatability, not brochures', d: 'What matters in production is returning to the taught point, under load, all shift.' },
        { t: 'Put the process in the tool', d: 'The robot moves; the tool does the work. Design the tool for the process, not the arm for the tool.' },
        { t: 'Count seconds', d: 'A tenth of a second per cycle is a business case at a million cycles. Do the arithmetic before the demo.' }
      ],
      tradeoff: 'Higher payload and longer reach mean a heavier arm, slower dynamics and more structure. Payload is bought with cycle time.',
      question: 'Your cell must make 1,200 parts per shift. What does the arm\'s cycle time have to be, and what has to be true about the fixture?'
    },
    failure: {
      name: 'The accurate robot that missed',
      year: '1990s',
      text: 'A robot with excellent repeatability was installed on a foundation that settled by a few millimetres. Every part was placed perfectly relative to the wrong origin, and the line produced scrap for a week.',
      lesson: 'Accuracy is a property of the installation, not only of the machine. Calibrate the cell, and check the foundation before blaming the controller.'
    },
    numbers: [
      { v: '1M+', l: 'industrial robots installed worldwide' },
      { v: '6', l: 'axes in the standard arm' },
      { v: '±0.02 mm', l: 'repeatability of a good small robot' },
      { v: '100k+', l: 'new robots installed each year' }
    ],
    today: 'Collaborative arms are taking the small-batch work, but the high-volume world is still ruled by fast, fenced, tool-carrying arms — and by the fixtures around them.',
    quiz: [
      { q: 'Why do industrial robots rarely use hands?', o: ['Hands are expensive', 'They carry tools, and the process knowledge lives in the tool', 'Hands are unsafe', 'Tools are lighter'], a: 1, why: 'A weld gun or paint atomiser turns a general arm into a process machine; gripping is only one of many end-effectors.' },
      { q: 'Repeatability differs from accuracy because:', o: ['They are the same', 'Repeatability is returning to the same point; accuracy is hitting the commanded point', 'Accuracy is mechanical', 'Repeatability needs vision'], a: 1, why: 'Production is built around taught points, so returning to them reliably matters more than absolute truth.' },
      { q: 'Adding payload usually:', o: ['Speeds up the cycle', 'Slows it, because the arm must be heavier and accelerate less', 'Has no effect', 'Improves accuracy'], a: 1, why: 'A bigger payload rating implies more structure and less acceleration, so cycle time grows.' }
    ],
    model: {
      name: 'Six-axis workcell, live',
      hint: 'Cycle time, payload and reach change the pick-and-place rhythm. Watch the joint load meters: the arm slows when the payload is high.',
      sim: 'A joint-space pick-and-place interpolation between taught waypoints with a payload-dependent speed cap; a counter totals completed cycles, and a load meter shows the shoulder demand.',
      controls: controls([
        { id: 'cycle', label: 'Cycle time', min: 0.3, max: 2, step: 0.05, value: 1, unit: 's' },
        { id: 'payload', label: 'Payload', min: 0, max: 20, step: 0.5, value: 6, unit: 'kg' },
        { id: 'reach', label: 'Reach scale', min: 0.5, max: 1, step: 0.05, value: 0.8, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 212 */
  {
    n: 212,
    slug: 'trainable-home-robot',
    domain: 'Robotics',
    era: '2012 → today',
    title: 'The Trainable Home Robot',
    subtitle: 'Program by hand: drag the arm, and let it remember.',
    hero: { a: 'Taught,', b: 'not coded.' },
    lede: 'A domestic robot has to be configured by someone who is not a programmer. Hand-guided teaching moves the difficulty from code to mechanics: if the arm can be pushed, the task can be demonstrated.',
    story: [
      { era: '1962', head: 'Rosie the Robot', text: 'The Jetsons promised a housekeeper in 2062. The fantasy set expectations that shaped a whole industry: the home robot should be general, and it should be trained rather than installed.' },
      { era: '2012', head: 'Baxter is taught by hand', text: 'Rethink Robotics designed a robot that switches into gravity-compensated mode when you hold its wrist. You move the arm through the motion; it records joint angles and replays them. No teach pendant, no code.' },
      { era: 'Mechanics', head: 'Gravity compensation is the trick', text: 'To be pushable, the controller must cancel the arm\'s weight — which requires a model of the links and a torque sensor or a current estimate. Teaching is a control problem dressed as ergonomics.' },
      { era: 'Limits', head: 'A recorded path is not a skill', text: 'Replaying a trajectory works until the object moves. Generalisation needs perception or a human in the loop, which is why the trainable home robot remains a research target rather than a product.' },
      { era: 'Now', head: 'Imitation learning', text: 'Modern systems learn from demonstrations with cameras and neural policies, but the interaction design is the same one Baxter proved: the easiest way to program a robot is to move it.' }
    ],
    how: [
      { t: 'Gravity-compensated mode', d: 'The controller computes the torque needed to hold the arm still and supplies it, so the arm feels weightless and a person can move it.' },
      { t: 'Record at a fixed rate', d: 'Joint angles are sampled on a clock, not on space. Playback speed is therefore independent of the speed at which you taught.' },
      { t: 'Smooth the path', d: 'Human motion is jittery. A filter and a spline fit make the replay look like a robot move rather than a shaky hand.' },
      { t: 'Check the endpoints', d: 'A taught task usually fails at the grasp and the release, where the world has to cooperate.' }
    ],
    thinking: {
      idea: 'Make the machine teachable and you have removed the programmer from the loop.',
      moves: [
        { t: 'Design the mode, not just the robot', d: 'Teaching is a distinct operating mode with its own safety case and its own feel.' },
        { t: 'Let physics do the feedback', d: 'Feeling the arm move is faster than reading numbers; use the human as a sensor.' },
        { t: 'Record less, generalise more', d: 'A trajectory is brittle. A demonstration plus perception generalises.' },
        { t: 'Trust the endpoint', d: 'The task succeeds or fails where the robot touches the world.' }
      ],
      tradeoff: 'A trainable arm is compliant, heavy to make stiff, and imprecise; the price of teachability is bandwidth.',
      question: 'If a guest could teach your home robot one task by hand, which task would have to work 100% of the time?'
    },
    failure: {
      name: 'The replay that drifted',
      year: '2010s',
      text: 'A taught trajectory that relied on an object being in exactly the taught place fails the moment the object is 2 cm off. The robot executes perfectly and completely misses.',
      lesson: 'Recording motion is not the same as capturing intent. If the task depends on the world, the system must sense the world.'
    },
    numbers: [
      { v: '2', l: 'arms in the teaching cell' },
      { v: '1', l: 'wrist touch to enter teach mode' },
      { v: 'gravity', l: 'the force the controller must cancel to be pushable' },
      { v: '0', l: 'lines of code a user writes' }
    ],
    today: 'Imitation learning, teleoperation rigs and “program by demonstration” interfaces are all descendants of the same insight: the person already knows the task, so make the robot watch their hands.',
    quiz: [
      { q: 'What must a controller cancel to make an arm hand-guideable?', o: ['Friction only', 'The arm\'s own weight', 'The payload', 'Nothing'], a: 1, why: 'Gravity compensation makes the arm feel weightless, which is what lets a person push it along a path.' },
      { q: 'A recorded joint trajectory fails when:', o: ['The robot is switched off', 'The world is not in the taught configuration', 'The speed changes', 'The arm is too fast'], a: 1, why: 'Playback reproduces motion, not intent; if the object moved, the perfect replay misses.' },
      { q: 'Teaching robot by hand is popular because:', o: ['It is cheaper', 'The user already knows the task, so demonstration beats coding', 'It needs no sensors', 'It is faster'], a: 1, why: 'Demonstration moves the specification problem to the person who has the knowledge.' }
    ],
    model: {
      name: 'Teach and replay, live',
      hint: 'The teach slider drags the arm through a demonstration; playback replays the buffered path at a chosen speed. The pale line is what was taught, the dark line what is being replayed.',
      sim: 'A two-link planar arm with inverse kinematics to a demonstrated tool path; the taught trajectory is buffered and replayed with a speed multiplier, and the endpoint error is reported.',
      controls: controls([
        { id: 'teach', label: 'Demonstrate position', min: 0, max: 1, step: 0.02, value: 0.5, unit: '' },
        { id: 'playback', label: 'Playback speed', min: 0.2, max: 2, step: 0.1, value: 1, unit: '×' },
        { id: 'clearance', label: 'Table clearance', min: 0.2, max: 1, step: 0.05, value: 0.6, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 213 */
  {
    n: 213,
    slug: 'hospital-robots',
    domain: 'Robotics',
    era: '1991 → today',
    title: 'Robots in the Hospital',
    subtitle: 'Three workplaces in one building: corridors, operating theatres, and people.',
    hero: { a: 'One building,', b: 'three robots.' },
    lede: 'Hospital robots look unlike each other because a hospital is three environments stacked together: a social corridor full of people, a sterile theatre, and the intimate space of a body wearing an exoskeleton.',
    story: [
      { era: '1991', head: 'Helpmate runs the corridors', text: 'Transitions Research Corporation installed Helpmate at Danbury Hospital in January 1991 to carry meals, specimens and supplies. It followed ceiling-mounted beacons and taught the industry that logistics, not surgery, was the first hospital market.' },
      { era: '2000', head: 'The surgical arm', text: 'The da Vinci system put a robot between the surgeon\'s hands and the instruments: it filtered tremor, scaled motion and let the surgeon work through small ports. The robot is not autonomous; it is a precision interface.' },
      { era: '2010s', head: 'Prosthetics and exoskeletons', text: 'Powered limbs read the user\'s intent from residual muscle signals or from the mechanics of walking and supply torque in the right phase. Here the robot\'s workplace is a person, and comfort is a control specification.' },
      { era: '2020', head: 'Pandemic logistics', text: 'Disinfection robots and delivery robots went from novelty to necessity when staff were the scarcest resource. The value proposition was measured in nurse-hours saved.' },
      { era: 'Now', head: 'Trust is the constraint', text: 'A hospital is full of people who cannot be asked to change their behaviour. Robots have to be legible: obvious in intent, predictable in motion, and harmless when they fail.' }
    ],
    how: [
      { t: 'Corridor navigation', d: 'Map, localise, avoid people. The hard part is social: a courier that stops dead in a corridor blocks it. Behaviour has to be polite, not merely collision-free.' },
      { t: 'Surgical teleoperation', d: 'The surgeon commands, the robot scales and filters. Motion scaling and tremor suppression turn coarse hand motion into precise instrument motion.' },
      { t: 'Powered prosthetics', d: 'Sensors in the limb or the shoe predict the phase of gait; the controller supplies torque accordingly. The loop must be faster than a stumble.' },
      { t: 'Sterilisation', d: 'UV or hydrogen peroxide robots work where people are absent, which simplifies the safety case to exclusion rather than detection.' }
    ],
    thinking: {
      idea: 'In a hospital the robot is a colleague with no social skills — and that is an engineering requirement.',
      moves: [
        { t: 'Design for the crowd', d: 'Assume a person will step in front of it. Speed, braking distance and the ability to give way are the specification.' },
        { t: 'Legibility over intelligence', d: 'People cooperate with a machine whose intent is obvious, not with one that is merely clever.' },
        { t: 'Count the staff time saved', d: 'A courier robot is bought to move work, not to be admired.' },
        { t: 'Separate the safety cases', d: 'A sterilisation robot that runs in an empty room and a surgical robot next to an open patient need completely different arguments.' }
      ],
      tradeoff: 'Autonomy buys staff time and costs trust. Every decision the robot makes without asking is a liability the hospital has to accept.',
      question: 'Your courier robot meets a bed being wheeled down a corridor. What should it do, and how would it know?'
    },
    failure: {
      name: 'The courier that blocked the corridor',
      year: '1990s →',
      text: 'Early hospital couriers stopped whenever a person broke their path, which in a busy corridor meant stopping permanently. The robots were safe and unusable.',
      lesson: 'Collision avoidance is not social navigation. A robot must be able to yield, re-route and continue, or it becomes an obstacle itself.'
    },
    numbers: [
      { v: '1991', l: 'Helpmate installed at Danbury Hospital' },
      { v: '3', l: 'distinct hospital workplaces for robots' },
      { v: '50+', l: 'instruments a surgical teleoperator can carry' },
      { v: '24/7', l: 'duty cycle a logistics robot is bought for' }
    ],
    today: 'Logistics robots are routine in large hospitals, surgical teleoperators are standard for some procedures, and powered prosthetics are leaving the lab — each with a completely different safety argument.',
    quiz: [
      { q: 'What was the first successful hospital robot application?', o: ['Surgery', 'Logistics: carrying supplies around the building', 'Rehabilitation', 'Disinfection'], a: 1, why: 'Helpmate carried meals and specimens in 1991; moving things is valuable and far easier to make safe than operating on people.' },
      { q: 'A surgical teleoperator is best described as:', o: ['An autonomous surgeon', 'A precision interface that scales and filters the surgeon\'s motion', 'A nurse', 'A camera'], a: 1, why: 'The human makes every decision; the robot removes tremor and scales motion, which is a control problem, not an autonomy problem.' },
      { q: 'Why did early courier robots fail socially?', o: ['They were too slow', 'They stopped permanently when someone crossed their path', 'They were too loud', 'They were too big'], a: 1, why: 'Being collision-free is not enough; a robot that cannot yield and resume becomes the obstruction.' }
    ],
    model: {
      name: 'Hospital corridor, live',
      hint: 'Add people and raise their speed. The courier must give way and re-route; the counter shows how often it had to stop dead.',
      sim: 'A corridor with moving pedestrians on crossing paths; the courier uses a repulsion field plus a yield rule, and reports speed, blockage time and completed deliveries.',
      controls: controls([
        { id: 'people', label: 'Pedestrians', min: 0, max: 8, step: 1, value: 4, unit: '' },
        { id: 'speed', label: 'Courier speed', min: 0.3, max: 1.5, step: 0.05, value: 0.8, unit: 'm/s' },
        { id: 'risk', label: 'Caution radius', min: 0, max: 1, step: 0.05, value: 0.4, unit: 'm' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 214 */
  {
    n: 214,
    slug: 'robot-cars',
    domain: 'Robotics',
    era: '1788 → today',
    title: 'Robot Cars: Speed Versus Safety',
    subtitle: 'Your car has been a robot since the first cruise control.',
    hero: { a: 'Fast', b: 'is easy. Safe is not.' },
    lede: 'Cruise control is sensor-guided motion: a robot loop that holds speed while the road changes. Everything hard about self-driving is already in that sentence.',
    story: [
      { era: '1788', head: 'Watt\'s governor', text: 'James Watt and Matthew Boulton used a spinning flyball governor to hold a steam engine at a set speed. It is a mechanical proportional controller: the balls rise with speed and close the valve. Automatic speed control is older than the car.' },
      { era: '1948', head: 'Cruise control in a car', text: 'The first production speed-control systems used a governor driven by the driveshaft. Modern versions use wheel-speed sensors and an electronic throttle — the same loop with better sensing.' },
      { era: '1990s', head: 'Stability control', text: 'ABS and electronic stability control made the car act on its own when it detected a skid, taking authority away from the driver for a fraction of a second. Autonomy arrived quietly, as a safety feature.' },
      { era: '2010s', head: 'Perception at speed', text: 'Cameras, radar and lidar let a car see far enough ahead to plan, but the fundamental trade-off sharpens: the faster you go, the more distance you need, and the less time you have to decide.' },
      { era: 'Now', head: 'The trade-off is the product', text: 'Every automated driving feature is a negotiated position between speed and safety, expressed as a following distance, a speed limit or an operational design domain.' }
    ],
    how: [
      { t: 'Proportional control', d: 'Throttle proportional to speed error: simple, stable, and it leaves a steady offset on hills because it needs an error to produce a command.' },
      { t: 'Integral action', d: 'Accumulating the error removes the hill offset, at the cost of overshoot if it is too aggressive. This is why cruise control learns and then settles.' },
      { t: 'Derivative damping', d: 'Reacting to the rate of change of error stops the loop from overshooting on a crest.' },
      { t: 'The safety distance', d: 'Braking distance grows with the square of speed, so following distance must too. That quadratic is the whole speed-safety trade-off in one equation.' }
    ],
    thinking: {
      idea: 'A control loop is a promise about how the machine will behave when the world changes.',
      moves: [
        { t: 'Separate the loop from the policy', d: 'Holding speed is control; choosing the speed is policy. Mixing them makes safety unauditable.' },
        { t: 'Design for the disturbance you fear', d: 'A hill, a headwind, a wet road. Tune to those, not to the flat test track.' },
        { t: 'Respect saturation', d: 'Full throttle is a limit, not a decision. When the actuator saturates, the loop changes character.' },
        { t: 'Make the safe state obvious', d: 'For a car it is deceleration to a stop out of the traffic lane; write it down before the demo.' }
      ],
      tradeoff: 'Every metre per second is bought with stopping distance. Safety features that feel slow get disabled by users, which is its own failure mode.',
      question: 'On a downhill grade with the integral term disabled, what does cruise control do, and why does that matter for an electric car?'
    },
    failure: {
      name: 'The governor and the hill',
      year: '1788 →',
      text: 'A purely proportional speed controller holds a lower speed on a climb than on the flat, because it needs a persistent error to open the throttle further. Drivers notice it as “cruise control sag”.',
      lesson: 'Proportional-only control always leaves an offset under a constant disturbance. If the offset matters, you need integral action — and the stability analysis that comes with it.'
    },
    numbers: [
      { v: '1788', l: 'Watt\'s centrifugal governor' },
      { v: '3', l: 'terms in the classic PID law' },
      { v: 'v²', l: 'how braking distance scales with speed' },
      { v: '2 s', l: 'a common following-time rule of thumb' }
    ],
    today: 'Adaptive cruise control and lane keeping are standard, and the industry is still arguing about the same trade-off the lecture opens with — just at higher speeds and with much more sensing.',
    quiz: [
      { q: 'Cruise control counts as a robot system because:', o: ['It uses a computer', 'It closes a loop from measured speed to throttle without a human', 'It is in a car', 'It has a display'], a: 1, why: 'Sensor-guided motion with a controller making the decision is the definition, and Watt\'s governor did it mechanically in 1788.' },
      { q: 'Proportional-only speed control on a hill:', o: ['Holds exact speed', 'Settles at a speed offset below the setpoint', 'Overshoots badly', 'Cuts out'], a: 1, why: 'It needs a persistent error to produce a persistent command, so the steady-state speed sags.' },
      { q: 'Braking distance grows with:', o: ['Speed', 'The square of speed', 'Mass only', 'The cube of speed'], a: 1, why: 'Kinetic energy scales with velocity squared, so stopping distance does too — hence the quadratic safety-distance rule.' }
    ],
    model: {
      name: 'Cruise control on a hill, live',
      hint: 'Tune Kp, Ki and Kd and watch the speed trace. Turn the hill up and Ki down to reproduce the classic sag.',
      sim: 'A longitudinal vehicle model with mass, drag, rolling resistance and a grade disturbance, closed by a PID speed loop with a saturating throttle; the chart plots setpoint, speed and error.',
      controls: controls([
        { id: 'kp', label: 'Proportional Kp', min: 0, max: 5, step: 0.05, value: 1.6, unit: '' },
        { id: 'ki', label: 'Integral Ki', min: 0, max: 2, step: 0.02, value: 0.4, unit: '' },
        { id: 'kd', label: 'Derivative Kd', min: 0, max: 2, step: 0.02, value: 0.3, unit: '' },
        { id: 'hill', label: 'Road grade', min: -8, max: 8, step: 0.5, value: 3, unit: '%' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 215 */
  {
    n: 215,
    slug: 'aerial-robots',
    domain: 'Robotics',
    era: '1914 → today',
    title: 'Aerial Robots and the Autopilot',
    subtitle: 'Flying is the easiest place to be a robot and the hardest place to be wrong.',
    hero: { a: 'Lift, drag,', b: 'and a fast loop.' },
    lede: 'Aircraft were robots before robots were famous. An autopilot flies the plane while the pilot is busy; a quadrotor flies only because a controller is correcting it hundreds of times a second.',
    story: [
      { era: '1914', head: 'Sperry\'s autopilot', text: 'Lawrence Sperry demonstrated a gyroscopic stabiliser that kept an aircraft on course while the pilot lifted his hands. The gyroscope gave the machine a sense of attitude, and a servo acted on it: a complete control loop in the air.' },
      { era: '1970s', head: 'Fly-by-wire', text: 'Digital flight control replaced cables with computers that could refuse a dangerous command. The aircraft became a machine that interprets the pilot rather than transmits them.' },
      { era: '2000s', head: 'Small, cheap, unstable', text: 'MEMS gyros and accelerometers made a quadrotor practical. A quadrotor is inherently unstable — without a control loop it falls — so autonomy is not a feature, it is the only reason it flies.' },
      { era: '2010s', head: 'Sensing outdoors', text: 'GNSS, barometers and magnetometers give position; cameras and lidar give local avoidance. The control problem splits into a slow outer loop that decides where to go and a fast inner loop that keeps the aircraft level.' },
      { era: 'Now', head: 'Weight is the design driver', text: 'Every gram spent on battery is a gram not spent on payload, and every gram of structure is flight time. In the air, the budget is brutal and the loop must still be fast.' }
    ],
    how: [
      { t: 'Thrust and torque', d: 'Each rotor produces thrust along its axis and drag torque about it. Differential thrust gives pitch and roll; differential torque gives yaw.' },
      { t: 'Nested loops', d: 'A fast attitude loop runs at hundreds of hertz inside a slower position loop. The inner loop stabilises, the outer loop navigates.' },
      { t: 'Sensor fusion', d: 'Accelerometers are noisy but absolute; gyros are smooth but drift. Fusing them with a model gives an attitude estimate good enough to control.' },
      { t: 'Energy arithmetic', d: 'Hover power is roughly constant, so endurance is battery energy divided by hover power — which is why payload and flight time trade directly.' }
    ],
    thinking: {
      idea: 'In the air, the loop rate is a safety parameter.',
      moves: [
        { t: 'Stabilise before you navigate', d: 'Attitude control has to work before position control can mean anything.' },
        { t: 'Count the grams', d: 'Every subsystem competes with flight time. The mass budget is the design.' },
        { t: 'Design the failure mode', d: 'A lost link, a dead motor, a flat battery: each needs a scripted response, not a crash.' },
        { t: 'Respect the wind', d: 'A disturbance rejection margin is not optional outdoors; tune with wind on.' }
      ],
      tradeoff: 'More sensors mean better state estimation and less endurance. Every gram of autonomy is bought from the battery.',
      question: 'Your quadrotor can hover for 18 minutes or carry a 400 g camera for 12. How would you decide what the mission actually needs?'
    },
    failure: {
      name: 'The autopilot that flew into a hill',
      year: 'recurring',
      text: 'Autopilots flying a barometric altitude hold have flown aircraft into terrain, because pressure altitude is not height above ground and the loop faithfully tracked the wrong variable.',
      lesson: 'A controller will hold exactly the quantity you give it, however wrong that quantity is. Choose the measured variable as carefully as the gain.'
    },
    numbers: [
      { v: '1914', l: 'Sperry demonstrates a gyroscopic autopilot' },
      { v: '4', l: 'rotors: the minimum for full attitude control' },
      { v: '400 Hz', l: 'typical inner attitude loop rate' },
      { v: '20 min', l: 'representative small-quadrotor endurance' }
    ],
    today: 'Autopilots fly airliners, quadrotors photograph crops and delivery drones hover over doorsteps, all on the same nested-loop architecture with better sensors.',
    quiz: [
      { q: 'A quadrotor needs a control loop because:', o: ['It is heavy', 'It is inherently unstable — without correction it falls', 'It has no GPS', 'It is electric'], a: 1, why: 'The airframe has no inherent stability, so the flight controller is the thing that keeps it in the air.' },
      { q: 'Nested loops exist because:', o: ['One loop is too slow', 'Attitude must be stabilised much faster than position is navigated', 'It saves battery', 'Sensors require it'], a: 1, why: 'The inner attitude loop runs at hundreds of hertz inside a slower navigation loop, giving stability without giving up planning.' },
      { q: 'The autopilot-terrain failure teaches that:', o: ['Autopilots are unreliable', 'A controller will faithfully hold whatever variable you give it, even the wrong one', 'Pressure sensors are broken', 'Pilots are needed'], a: 1, why: 'Barometric altitude is not height above ground; the loop was correct and the measurement was the wrong question.' }
    ],
    model: {
      name: 'Hover control, live',
      hint: 'Raise the wind and drop the gain: the quad drifts, overshoots and recovers. Rotor speed follows the command and the altitude trace is on the chart.',
      sim: 'A vertical and lateral point-mass model with rotor thrust, quadratic drag and a gust disturbance, closed by a proportional-derivative altitude loop; rotor speeds are the command signal.',
      controls: controls([
        { id: 'thrust', label: 'Collective thrust', min: 0, max: 1.2, step: 0.02, value: 0.62, unit: '' },
        { id: 'wind', label: 'Gust strength', min: 0, max: 1, step: 0.05, value: 0.25, unit: '' },
        { id: 'gain', label: 'Altitude gain', min: 0, max: 3, step: 0.05, value: 1.1, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 216 */
  {
    n: 216,
    slug: 'underwater-robots',
    domain: 'Robotics',
    era: '1866 → today',
    title: 'Underwater Robots: Water and Electronics',
    subtitle: 'Four big differences, and one of them is that water conducts.',
    hero: { a: 'Denser, darker,', b: 'and conductive.' },
    lede: 'A robot that works in a river, a lake or the ocean is redesigned from the body out. Water blocks radio, conducts electricity, carries heat away fast and changes every force balance on the machine.',
    story: [
      { era: '1866', head: 'The first autonomous weapon', text: 'Whitehead\'s torpedo held its depth with a mechanical pressure sensor and a trim actuator. It is the first modern robot: self-propelled, sensor-guided, with a closed loop that worked underwater where no operator could see.' },
      { era: '1960s', head: 'Work-class ROVs', text: 'Remotely operated vehicles went to work on wellheads and pipelines, tethered to a ship for power and data. The tether solved the two hardest problems — energy and communication — at the cost of a pilot and a cable.' },
      { era: '1990s', head: 'AUVs cut the cord', text: 'Autonomous underwater vehicles carried their own batteries and made their own decisions, surfacing to report. Without a tether, the mission must be planned in advance and the robot must be trustworthy alone.' },
      { era: '2010s', head: 'Gliders and endurance', text: 'Underwater gliders change buoyancy to fly through the water for months, using almost no energy. Endurance became a design variable rather than a battery purchase.' },
      { era: 'Now', head: 'The four differences', text: 'Water conducts, so connectors and pressure housings are the design; radio does not propagate, so communication is acoustic and slow; density means buoyancy is a first-class force; and heat transfer is fast, which changes thermal design entirely.' }
    ],
    how: [
      { t: 'Pressure housings', d: 'Electronics live in a sealed cylinder with a rated depth. Seals, penetrators and cable glands are the reliability problem, not the computer.' },
      { t: 'Buoyancy control', d: 'Neutral buoyancy means the vehicle neither sinks nor floats. Ballast tanks or a piston change displacement; thrusters then only have to overcome drag.' },
      { t: 'Depth control', d: 'A pressure sensor feeds a loop that drives ballast or pitch. Because water is dense, small changes produce large forces — the loop gains are tiny compared with air.' },
      { t: 'Acoustic communication', d: 'Sound travels for kilometres underwater and data rates are pitiful. Most AUVs work alone and report on surfacing because the channel cannot support teleoperation.' }
    ],
    thinking: {
      idea: 'Change the medium and every subsystem changes with it.',
      moves: [
        { t: 'List what the medium forbids', d: 'Radio, GPS, sunlight and dry air are all gone. Design around the absences first.' },
        { t: 'Make buoyancy a control variable', d: 'If you can change displacement, you can hover without thrusters — the single biggest endurance win underwater.' },
        { t: 'Assume you will lose the link', d: 'Mission scripts, geofences and autonomous return are mandatory, not optional.' },
        { t: 'Test the seals, not the software', d: 'Most AUV failures are water where water should not be.' }
      ],
      tradeoff: 'A pressure housing buys depth and costs mass and volume. Every extra metre of rating is structure the thrusters must push.',
      question: 'Your AUV is 2% positively buoyant. What happens at the end of the mission if the thrusters fail?'
    },
    failure: {
      name: 'The connector that was almost sealed',
      year: 'recurring',
      text: 'A single O-ring seated with a grain of sand will flood a housing at depth. The electronics do not fail gracefully; they fail completely, and the vehicle is lost with its data.',
      lesson: 'Underwater, reliability is a sealing problem before it is a computing problem. Redundant seals and leak detectors are cheaper than a lost mission.'
    },
    numbers: [
      { v: '2', l: 'bar of pressure added per 10 m of depth' },
      { v: '1500 m/s', l: 'speed of sound in water — and radio goes nowhere' },
      { v: '4', l: 'differences that force a complete redesign' },
      { v: 'months', l: 'endurance of a buoyancy glider' }
    ],
    today: 'AUVs map the seafloor, inspect pipelines and count fish; gliders cross oceans on milliwatts; and the design constraints are exactly the four the lecture names.',
    quiz: [
      { q: 'Why can an underwater robot not use radio?', o: ['It is too heavy', 'Seawater attenuates radio almost immediately, so acoustic links are used instead', 'It is illegal', 'Antennas corrode'], a: 1, why: 'Salt water is conductive, so radio does not propagate usefully; acoustic communication is the only practical channel and it is slow.' },
      { q: 'Neutral buoyancy matters because:', o: ['It looks better', 'Thrusters then only need to overcome drag, saving energy', 'It is required by law', 'It increases mass'], a: 1, why: 'If the vehicle neither floats nor sinks, propulsion only has to push it sideways or down against drag.' },
      { q: 'The most common cause of AUV failure is:', o: ['Software bugs', 'Water ingress through seals and connectors', 'Battery chemistry', 'GPS loss'], a: 1, why: 'Every mission ends in salt water; sealing is the dominant reliability problem.' }
    ],
    model: {
      name: 'Depth control, live',
      hint: 'Set the target depth and trim the ballast. The hull pitches as ballast moves; the trace shows depth against the setpoint.',
      sim: 'A buoyancy-depth model: net buoyancy from ballast, drag proportional to speed squared, and a proportional loop on depth error that drives the ballast piston; hovering costs almost nothing at neutral trim.',
      controls: controls([
        { id: 'ballast', label: 'Ballast trim', min: -1, max: 1, step: 0.05, value: 0.1, unit: '' },
        { id: 'thrust', label: 'Thruster command', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' },
        { id: 'depth', label: 'Target depth', min: 0, max: 20, step: 0.5, value: 8, unit: 'm' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 217 */
  {
    n: 217,
    slug: 'space-robots',
    domain: 'Robotics',
    era: '1970 → today',
    title: 'Space Robots and the Long Delay',
    subtitle: 'When the round trip is twenty minutes, autonomy stops being optional.',
    hero: { a: 'Too far', b: 'to steer.' },
    lede: 'A rover on Mars cannot be driven in real time. The operator sees an old picture, sends a plan, and waits. Everything about the design — speed, software, even the shape of the commands — follows from that delay.',
    story: [
      { era: '1970', head: 'Luna and Lunokhod', text: 'The Soviet Lunokhod rovers were driven from Earth by a crew looking at television pictures. With a delay of seconds, careful teleoperation was possible; the drivers learned to think several metres ahead.' },
      { era: '1997', head: 'Sojourner', text: 'The first Mars rover was a microwave-oven-sized machine that moved metres per day. Its autonomy was modest, but the mission proved that a small robot could be operated across a 10-minute light-time delay.' },
      { era: '2012', head: 'Curiosity lands', text: 'Curiosity arrived with a plutonium power source, a laser, a drill and a robotic arm carrying cameras. Its daily plan is written the night before, checked in simulation, and executed with onboard hazard checks.' },
      { era: 'Engineering', head: 'Hardened, not merely robust', text: 'Radiation, thermal cycling, dust and vacuum force a design philosophy: no moving part without a reason, no mechanism that cannot be diagnosed from telemetry, and no assumption that anyone can come and fix it.' },
      { era: 'Now', head: 'Autonomy as a bandwidth problem', text: 'Every decision made onboard is a decision that does not need to cross 225 million kilometres. Onboard navigation, hazard detection and sample caching exist because the link is the scarcest resource in the mission.' }
    ],
    how: [
      { t: 'Light-time delay', d: 'The round trip to Mars is between about 6 and 44 minutes depending on orbits. A joystick is useless; commands must be sequences with conditional checks.' },
      { t: 'Hazard avoidance', d: 'Stereo cameras build a local map; the rover stops and picks a path around rocks it did not expect. This is the autonomy the delay pays for.' },
      { t: 'Power and thermal', d: 'A radioisotope source makes power slowly and steadily; heaters take much of it. Instruments and driving compete for the same watts.' },
      { t: 'Diagnosability', d: 'Every actuator reports current, position and temperature. Without a technician on site, telemetry is the only sense of touch the team has.' }
    ],
    thinking: {
      idea: 'Autonomy is what you buy when communication is too slow.',
      moves: [
        { t: 'Compute the delay first', d: 'The link budget and the light time decide the command vocabulary before any mechanism is chosen.' },
        { t: 'Make the safe state survivable', d: 'A stopped rover must still keep its heaters on and its batteries alive.' },
        { t: 'Design for diagnosis', d: 'If a joint jams, telemetry must say which joint and how.' },
        { t: 'Spend autonomy where it pays', d: 'Hazard checks and terrain-relative navigation are worth more than a faster drive.' }
      ],
      tradeoff: 'More onboard autonomy means fewer commands and more risk of doing the wrong thing confidently, a long way from help.',
      question: 'If a command takes 12 minutes to arrive, how would you design a driving interface that does not depend on reaction time?'
    },
    failure: {
      name: 'The rover that buried its wheels',
      year: '2009',
      text: 'Spirit became trapped in soft soil and could not be extricated; the team spent months driving it in simulation before trying moves on Mars. The failure was not a crash but a terrain interaction nobody could feel.',
      lesson: 'Remote operation without force feedback has to be rehearsed in a model good enough to predict getting stuck — and the escape plan must exist before it is needed.'
    },
    numbers: [
      { v: '3–22 min', l: 'one-way light time to Mars' },
      { v: 'm/day', l: 'typical rover driving budget' },
      { v: '14', l: 'years Curiosity has been on the surface' },
      { v: '0', l: 'mechanics available for a repair visit' }
    ],
    today: 'Perseverance caches samples, Ingenuity proved powered flight on Mars, and every mission inherits the same design law: if you cannot fix it, make it diagnosable and make it slow.',
    quiz: [
      { q: 'Why can a Mars rover not be driven with a joystick?', o: ['The joystick would melt', 'Round-trip light time is minutes, so reaction-time control is impossible', 'It has no wheels', 'Radio is banned'], a: 1, why: 'The operator sees the past and commands the future, so driving must be planned as a sequence with onboard checks.' },
      { q: 'Onboard hazard avoidance exists because:', o: ['Cameras are cheap', 'It lets the rover make decisions that would otherwise need a delayed link', 'It saves power', 'It is required'], a: 1, why: 'Autonomy converts a communication problem into a computation problem, which is the only way to move quickly at 200 million km.' },
      { q: 'Spirit\'s trapping shows that:', o: ['Rovers should be faster', 'Terrain interaction without force feedback must be rehearsed in a trustworthy model', 'Mars is dangerous', 'Software is unreliable'], a: 1, why: 'Nobody could feel the soil, so escape had to be simulated — and the simulation is only as good as the terrain model.' }
    ],
    model: {
      name: 'Rover under delay, live',
      hint: 'Increase the delay and try to steer. The pale ghost is the command; the solid rover is what the onboard loop actually executes.',
      sim: 'A command queue with a configurable delay: waypoints are buffered and executed later, while an onboard hazard checker slows or stops the rover when the terrain ahead is unsafe.',
      controls: controls([
        { id: 'delay', label: 'Round-trip delay', min: 0, max: 20, step: 1, value: 6, unit: 'min' },
        { id: 'command', label: 'Commanded heading', min: 0, max: 1, step: 0.02, value: 0.5, unit: '' },
        { id: 'speed', label: 'Drive speed', min: 0.1, max: 1, step: 0.05, value: 0.5, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 218 */
  {
    n: 218,
    slug: 'military-robots',
    domain: 'Robotics',
    era: '1866 → today',
    title: 'Military Robots: The Torpedo Lineage',
    subtitle: 'The first modern robot was a weapon that steered itself.',
    hero: { a: 'The torpedo', b: 'came first.' },
    lede: 'Whitehead\'s torpedo of 1866 held its depth with a pressure sensor and its heading with a gyroscope. It was self-propelled, sensor-guided and autonomous — the pattern every later robot inherited.',
    story: [
      { era: '1866', head: 'Whitehead\'s self-propelled torpedo', text: 'Robert Whitehead delivered a torpedo to the Austrian navy that could run a preset depth using a hydrostatic pressure sensor and a trim actuator. For the first time a machine carried a control loop into a place where no operator could go.' },
      { era: '1898', head: 'The gyroscope steadies the heading', text: 'Adding a gyroscope let the torpedo hold a course, not just a depth. Sensor, actuator and feedback: the same three-part diagram used for every drone today.' },
      { era: 'Cayley', head: 'Reading nature for shape', text: 'George Cayley studied bird wings and dolphin bodies a century earlier and identified lift, drag, weight and thrust. Streamlining is not decoration: it is a control decision, because a torpedo-shaped body goes fast and straight.' },
      { era: '1990s', head: 'Robots before soldiers', text: 'UAVs took over reconnaissance because flying a sensor into danger costs nothing politically and little financially. The pattern repeats: military robotics leads wherever the environment is too dangerous for people.' },
      { era: 'Now', head: 'The uncomfortable lead', text: 'Military funding has driven autonomy, sensing and actuation for 150 years, and the ethical questions have never been separable from the engineering. The design questions — who is responsible, what can it decide, what happens when it fails — are engineering questions too.' }
    ],
    how: [
      { t: 'Depth by pressure', d: 'A hydrostatic capsule compresses with depth and moves a valve that drives a trim piston. Pure mechanical feedback, no computation.' },
      { t: 'Heading by gyroscope', d: 'A spinning rotor resists changes in orientation; any yaw deflects a sensing element that commands the rudder back. The gyro turned a projectile into a guided vehicle.' },
      { t: 'Hydrodynamics', d: 'Streamlined bodies reduce drag and stabilise the run. Shape does work that would otherwise need control effort.' },
      { t: 'Teleoperation and autonomy', d: 'Modern systems split the job: a human designates, the vehicle navigates. The split is a policy decision expressed as software.' }
    ],
    thinking: {
      idea: 'When the environment is hostile, autonomy arrives first in weapons.',
      moves: [
        { t: 'Identify the loop that cannot close through a human', d: 'If a cable or a reaction time cannot reach the task, autonomy is forced — and the same reasoning applies to space and deep water.' },
        { t: 'Use the medium for stability', d: 'Shape and mass distribution are free control authority. Use them before adding actuators.' },
        { t: 'Make the responsibility explicit', d: 'Every autonomous function has an owner, and the safe state must be defined before the demo.' },
        { t: 'Read the civilian spillover', d: 'Gyros, GPS, MEMS and autonomy all arrived through this lineage; the engineering is neutral, the applications are not.' }
      ],
      tradeoff: 'Autonomy keeps people out of danger and removes a human judgement at the moment it might matter most.',
      question: 'Which functions should a machine never decide for itself, and how would you enforce that in the architecture rather than in a policy document?'
    },
    failure: {
      name: 'The torpedo that circled back',
      year: '1866 →',
      text: 'Early torpedoes with failed depth or steering mechanisms could turn and run back at the launching vessel. The failure mode of an autonomous weapon is that it does exactly what its loop says, including when the loop is wrong.',
      lesson: 'A self-guided machine has no common sense about its own error. Failsafes — timers, arming distances, self-destructs — exist because the loop cannot be trusted with the interpretation.'
    },
    numbers: [
      { v: '1866', l: 'Whitehead torpedo delivered to Austria' },
      { v: '1898', l: 'gyroscopic heading control added' },
      { v: '150 yrs', l: 'of military-led autonomy research' },
      { v: '0', l: 'humans aboard' }
    ],
    today: 'Drones, EOD robots and autonomous maritime systems are standard military equipment, and the civilian spillover — MEMS sensors, GPS, autonomy stacks — is what made consumer robotics possible.',
    quiz: [
      { q: 'What made the Whitehead torpedo a robot rather than a projectile?', o: ['It exploded', 'It carried a sensor-driven loop that controlled its own depth', 'It was launched from a tube', 'It was fast'], a: 1, why: 'A pressure sensor and trim actuator kept it at a set depth: sensor-guided, self-propelled, autonomous motion.' },
      { q: 'The gyroscope added in 1898 provided:', o: ['Speed', 'Heading hold — a feedback loop about the vertical axis', 'Buoyancy', 'Range'], a: 1, why: 'The rotor resists yaw, and the resulting deflection drove the rudder, giving course control rather than just depth control.' },
      { q: 'The military lineage matters to civilian robotics because:', o: ['It does not', 'Gyros, GPS, MEMS and autonomy methods all spilled over into civilian products', 'It was cheaper', 'It was safer'], a: 1, why: 'The funding and the urgency came from defence, and the sensing and autonomy technology became the base of consumer and industrial robots.' }
    ],
    model: {
      name: 'Torpedo heading hold, live',
      hint: 'Turn the gyro gain up to steady the run; add disturbance to see what happens without it. The trail shows the actual course over the ground.',
      sim: 'A heading loop on a simplified underwater body: a disturbance torque perturbs the yaw, the gyro gain applies a restoring rudder moment, and the trail plots the resulting course.',
      controls: controls([
        { id: 'gain', label: 'Gyro gain', min: 0, max: 3, step: 0.05, value: 1.2, unit: '' },
        { id: 'disturb', label: 'Cross-current', min: 0, max: 1, step: 0.05, value: 0.35, unit: '' },
        { id: 'speed', label: 'Run speed', min: 1, max: 12, step: 0.5, value: 7, unit: 'm/s' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 219 */
  {
    n: 219,
    slug: 'legged-robots',
    domain: 'Robotics',
    era: '1968 → today',
    title: 'Legged Robots: The Inverted Pendulum',
    subtitle: 'Walking is controlled falling; running is controlled falling with a flight phase.',
    hero: { a: 'Balance', b: 'is the whole trick.' },
    lede: 'A wheeled robot only falls if something goes wrong. A legged robot is falling continuously and using each step to catch itself. That is why the control problem is harder and why legs go where wheels cannot.',
    story: [
      { era: '1968', head: 'The hopping machine', text: 'Marc Raibert\'s leg laboratory built machines that hopped, walked and ran on one, two and four legs. The insight was to control energy and balance separately: keep the hopping height constant and place the foot where it needs to be to correct the body.' },
      { era: '2005', head: 'BigDog', text: 'Boston Dynamics\' BigDog walked on ice, snow and rubble with a hydraulic quadruped. Terrain that would stop a wheeled robot was traversable because each foot could be placed independently.' },
      { era: 'Physics', head: 'Inverted pendulum and pogo stick', text: 'Walking approximates an inverted pendulum: the body pivots over the stance foot and must be caught. Running approximates a pogo stick: a spring stores and returns energy, with flight between contacts.' },
      { era: 'Scale extremes', head: 'From T-Radino to microrobots', text: 'The largest walking machines weigh tonnes and move at a metre per second; the smallest are insect-scale. Both stretch the same dynamics: at large scale, structure dominates; at small scale, surface forces do.' },
      { era: 'Now', head: 'Model-based and learned', text: 'Modern quadrupeds combine model predictive control of the centre of mass with learned policies for foot placement. The inverted-pendulum abstraction still organises the maths.' }
    ],
    how: [
      { t: 'Gait and duty factor', d: 'A trot has diagonal pairs in phase; a walk has three or more feet down. Duty factor — the fraction of the cycle a foot is on the ground — separates walking from running.' },
      { t: 'Foot placement', d: 'Where you put the foot determines whether you are caught. Raibert\'s rule: place it ahead of the neutral point in proportion to speed error.' },
      { t: 'Energy management', d: 'Legs inject energy on push-off and absorb it on landing. Springs and compliant actuators store it, which is why running robots have springs.' },
      { t: 'Stability margin', d: 'Static walkers keep the centre of mass over the support polygon; dynamic runners do not, and rely on the next step instead.' }
    ],
    thinking: {
      idea: 'Stability is not the absence of falling; it is catching yourself in time.',
      moves: [
        { t: 'Separate height from balance', d: 'Control the bounce with energy, control the direction with foot placement. Two simple loops beat one complicated one.' },
        { t: 'Use the ground', d: 'The world provides the reaction force; the robot only has to place the foot where that force helps.' },
        { t: 'Design the fall', d: 'A legged robot will fall. Protecting the head, the sensors and the operator is part of the mechanical design.' },
        { t: 'Count the contacts', d: 'Every foot down is a constraint. Fewer contacts mean less authority and more computation.' }
      ],
      tradeoff: 'Legs buy terrain capability and cost energy, complexity and speed on flat ground — where wheels still win.',
      question: 'Your quadruped must carry a payload up a slope. Which changes first: gait frequency, stride length, or duty factor?'
    },
    failure: {
      name: 'The robot that walked off the kerb',
      year: 'recurring',
      text: 'Legged robots that rely purely on proprioception cannot see a step down, and a gait tuned for flat ground collapses when a foot finds air. Blind quadrupeds need either a map or a very forgiving controller.',
      lesson: 'A gait is a hypothesis about the ground. Without perception, the hypothesis is untested until the foot lands.'
    },
    numbers: [
      { v: '4', l: 'legs: the practical compromise for payload and simplicity' },
      { v: '2', l: 'regimes: walking (inverted pendulum) and running (pogo)' },
      { v: '22,000 lb', l: 'mass of the largest walking machine' },
      { v: '1.1 mph', l: 'its top speed — scale does not buy agility' }
    ],
    today: 'Quadrupeds inspect industrial sites, climb stairs and carry sensors; bipeds walk in labs and warehouses. The control abstraction — inverted pendulum plus foot placement — has survived thirty years of hardware.',
    quiz: [
      { q: 'Walking is described as controlled falling because:', o: ['Legs are weak', 'The body pivots over the stance foot and each step catches it', 'It uses gravity as fuel', 'It is unstable by design'], a: 1, why: 'The inverted-pendulum model captures it: the body falls forward and the next foot placement stops the fall.' },
      { q: 'Running differs from walking mainly by:', o: ['Speed', 'A flight phase, so the body acts like a pogo stick rather than a pendulum', 'Leg count', 'Payload'], a: 1, why: 'In running there is no double support: energy is stored in springs and returned, with the body airborne between contacts.' },
      { q: 'Raibert\'s foot placement rule places the foot:', o: ['Under the hip always', 'Ahead of the neutral point in proportion to speed error', 'As far forward as possible', 'On the nearest clear spot'], a: 1, why: 'The offset corrects the body velocity, which is how a hopping or running machine stays upright.' }
    ],
    model: {
      name: 'Quadruped trot, live',
      hint: 'Raise the gait frequency and stride, and watch the body bob. The magenta line is the centre-of-mass path; the bars show which feet are on the ground.',
      sim: 'A trot gait driven by phase oscillators with a duty factor, per-foot vertical placement and a body bob derived from the support pattern; the centre of mass is integrated from the stance feet.',
      controls: controls([
        { id: 'gait', label: 'Gait frequency', min: 0.5, max: 3, step: 0.1, value: 1.6, unit: 'Hz' },
        { id: 'stride', label: 'Stride length', min: 0.2, max: 1, step: 0.05, value: 0.55, unit: '×' },
        { id: 'duty', label: 'Duty factor', min: 0.4, max: 0.9, step: 0.02, value: 0.62, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 220 */
  {
    n: 220,
    slug: 'swarm-robotics',
    domain: 'Robotics',
    era: '1986 → today',
    title: 'Swarm Robotics',
    subtitle: 'Simple rules, enacted locally, produce behaviour nobody wrote.',
    hero: { a: 'No leader.', b: 'No plan.' },
    lede: 'A swarm has no central controller and no shared map. Each robot follows three or four local rules, and the group does something none of them could do alone.',
    story: [
      { era: '1986', head: 'Boids', text: 'Craig Reynolds showed that three rules — separation, alignment and cohesion — reproduce the flocking of birds. Nobody in the flock has the flock\'s plan; the pattern is emergent.' },
      { era: '1990s', head: 'Self-propelled particles', text: 'Physicists formalised the same idea as particles that move under local rules, and found phase transitions: below a density, nothing; above it, ordered motion appears suddenly.' },
      { era: '2000s', head: 'Swarm robotics', text: 'Robots were built specifically to test the theory: dozens of small, identical, cheap machines with short-range sensing. The engineering problem is communication and interference, not intelligence.' },
      { era: 'Trade-off', head: 'Scale against certainty', text: 'A swarm is robust because no individual matters and inefficient because the group cannot plan. It is the right architecture when the environment is unknown and losses are acceptable.' },
      { era: 'Now', head: 'Where swarms earn their keep', text: 'Environmental monitoring, agriculture, warehouse fleets and inspection. The winning applications are ones where coverage or redundancy matters more than optimality.' }
    ],
    how: [
      { t: 'Separation', d: 'Steer away from neighbours that are too close. This one rule prevents collisions and produces the spacing that makes the group look organised.' },
      { t: 'Alignment', d: 'Match the average heading of neighbours. Alignment is what turns a crowd into a flow.' },
      { t: 'Cohesion', d: 'Steer toward the local centre of mass. Cohesion keeps the group together without a leader.' },
      { t: 'Density matters', d: 'The same rules produce nothing in a sparse group and a rigid crystal in a dense one. Density is a design parameter, not an accident.' }
    ],
    thinking: {
      idea: 'If you want group behaviour, specify the local rule and the density — not the outcome.',
      moves: [
        { t: 'Write the rule, not the pattern', d: 'Anything you specify at the group level becomes a central controller and a single point of failure.' },
        { t: 'Tune the density', d: 'Phase transitions mean small changes in spacing produce large changes in behaviour.' },
        { t: 'Accept inefficiency', d: 'Swarms waste motion. They buy robustness with it.' },
        { t: 'Test with losses', d: 'Remove robots from the simulation. A swarm that degrades gracefully is the point.' }
      ],
      tradeoff: 'Decentralisation buys robustness and costs efficiency: a flock covers an area more slowly than a planned sweep and much more reliably.',
      question: 'If you delete half the robots mid-mission, what should the remaining swarm do — and does your rule set already do it?'
    },
    failure: {
      name: 'The swarm that collapsed into a blob',
      year: '1990s →',
      text: 'Set cohesion too high and separation too low and the group contracts into a dense cluster that stops exploring. Every robot is following its rules correctly, and the mission fails.',
      lesson: 'Emergent behaviour is not automatically good behaviour. A swarm needs an objective term, not just a social one.'
    },
    numbers: [
      { v: '3', l: 'classic boid rules' },
      { v: 'dozens', l: 'robots in a typical swarm testbed' },
      { v: '1', l: 'shared rule set, no shared map' },
      { v: '0', l: 'leaders' }
    ],
    today: 'Warehouse fleets now coordinate hundreds of vehicles with local rules and a traffic layer, which is swarm engineering with a central exception for safety.',
    quiz: [
      { q: 'A swarm has no leader because:', o: ['Leaders are expensive', 'Group behaviour emerges from identical local rules', 'Radios are unreliable', 'It is faster'], a: 1, why: 'The pattern is a property of the interaction rules and the density, not of any one robot\'s plan.' },
      { q: 'Increasing cohesion too far produces:', o: ['Better exploration', 'A dense cluster that stops exploring', 'Faster motion', 'More collisions'], a: 1, why: 'Cohesion pulls the group together until separation saturates and the flock becomes a blob.' },
      { q: 'The main cost of decentralisation is:', o: ['Money', 'Efficiency: the group cannot plan optimally', 'Battery', 'Range'], a: 1, why: 'Robustness is bought with wasted motion, because no agent knows what the group should be doing.' }
    ],
    model: {
      name: 'Flocking, live',
      hint: 'Add robots, then balance separation against cohesion. The trail fades behind every agent, so the flow is visible.',
      sim: 'An N-agent boids simulation with separation, alignment and cohesion within a sensing radius, bounded by a soft wall and integrated at the frame rate.',
      controls: controls([
        { id: 'count', label: 'Number of robots', min: 6, max: 40, step: 1, value: 18, unit: '' },
        { id: 'separation', label: 'Separation', min: 0, max: 2, step: 0.05, value: 0.8, unit: '' },
        { id: 'cohesion', label: 'Cohesion', min: 0, max: 2, step: 0.05, value: 0.6, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 221 */
  {
    n: 221,
    slug: 'energy-harvesting',
    domain: 'Robotics',
    era: '2009 → today',
    title: 'Energy: Harvesting, Eating and Staying Alive',
    subtitle: 'Being alive means you must find energy. So does being autonomous.',
    hero: { a: 'Find power,', b: 'or stop.' },
    lede: 'A robot that cannot charge itself is a robot with a deadline. The interesting engineering starts when the machine has to notice its own battery, find a source and connect to it.',
    story: [
      { era: '1991', head: 'The robot that keeps its own appointment', text: 'Some of the first commercial floor robots drove back to a charger when their batteries ran low. It sounds trivial; it requires localisation, a docking procedure and a decision made by the machine about its own future.' },
      { era: '2009', head: 'PR2 plugs itself in', text: 'Willow Garage\'s PR2 could open doors, and if a socket was free, it could locate a standard wall outlet and plug itself in. Autonomy extended from motion to self-maintenance.' },
      { era: '2009', head: 'Wave Glider', text: 'A surface vehicle with no engine: wave motion propels it and solar panels run the electronics. Endurance is measured in months because energy comes from the environment rather than the battery.' },
      { era: 'Biology', head: 'Animals digest', text: 'The biological version is chemical: eat, break the food down, extract energy. Robots that “eat” have been built — from sugar-powered cells to machines that consume biomass — but the energy density and the mess are both worse than a battery.' },
      { era: 'Now', head: 'Energy is the architecture', text: 'Duty cycling, sleep modes, opportunistic charging and energy-aware planning decide whether a robot can be deployed at all. Autonomy ends where the battery does.' }
    ],
    how: [
      { t: 'Budget the energy', d: 'Average power times mission time equals energy needed; battery capacity must exceed it with margin for cold, age and hills.' },
      { t: 'Harvest opportunistically', d: 'Solar gives roughly 100–200 W per square metre in full sun; harvesting works best when the robot can stop and wait.' },
      { t: 'Dock and charge', d: 'The last metre is the hardest: alignment, contacts, and a safe charging protocol. It is a mechanical problem more often than an electrical one.' },
      { t: 'Decide when to stop working', d: 'Energy-aware planning reserves enough for the return trip. A robot that plans work but not the trip home is a robot that will be found in a field.' }
    ],
    thinking: {
      idea: 'An energy budget is a schedule, not a component.',
      moves: [
        { t: 'Work in averages and margins', d: 'Peak power is a component question; average power and margin decide the mission.' },
        { t: 'Plan the return first', d: 'Reserve the trip home before allocating work. The rescue trip is the most expensive failure.' },
        { t: 'Use waiting time', d: 'A solar robot should do its heavy work when the sun is up and sleep otherwise.' },
        { t: 'Make state of charge visible', d: 'The robot needs to know its own energy state as reliably as it knows its position.' }
      ],
      tradeoff: 'Battery buys endurance and costs mass, which costs endurance. Harvesting buys endurance and ties you to the weather.',
      question: 'A rover must return 3 km with 12% charge. What is your rule for turning back, and what does it assume about the terrain?'
    },
    failure: {
      name: 'The stranded rover',
      year: 'recurring',
      text: 'Energy-blind planners drive until the low-voltage cut-off, which strands the robot a long walk from the dock — and may also corrupt the file system on the way down.',
      lesson: 'Battery protection is not mission planning. The plan must reserve the energy for the return before it starts the work.'
    },
    numbers: [
      { v: '100–200 W/m²', l: 'solar power in full sun, before efficiency' },
      { v: '1', l: 'docking procedure between a robot and autonomy' },
      { v: 'months', l: 'endurance of a wave-and-solar vehicle' },
      { v: '0', l: 'missions completed by a flat battery' }
    ],
    today: 'Warehouse robots dock themselves, agricultural robots swap batteries, and solar-powered vehicles cross oceans slowly and reliably — all of it energy-aware planning rather than a bigger battery.',
    quiz: [
      { q: 'Why is energy-aware planning necessary even with a large battery?', o: ['Batteries leak', 'The robot must reserve enough energy for the return trip and for cold or hills', 'It saves money', 'It is required'], a: 1, why: 'Capacity is finite and conditions vary; reserving the trip home is what keeps a mission recoverable.' },
      { q: 'Solar harvesting works best when:', o: ['The robot moves fast', 'The robot can stop and wait with a well-oriented panel', 'It is cloudy', 'The battery is full'], a: 1, why: 'Harvesting power is limited by area and orientation, so a machine that waits in the sun gains far more than one driving.' },
      { q: 'Docking is hard mainly because:', o: ['It is electrical', 'The final alignment and contact are a mechanical and control problem', 'Batteries are heavy', 'It is slow'], a: 1, why: 'Finding the dock is easy; mating contacts repeatably with tolerance and safety is the engineering.' }
    ],
    model: {
      name: 'Solar rover energy budget, live',
      hint: 'Raise the light and shrink the load: the state of charge climbs. The trace shows charge over time; the rover only drives above a reserve threshold.',
      sim: 'A state-of-charge integrator with solar input proportional to panel area and light, a constant house load and a drive load when the robot is moving; the rover pauses when charge falls under a reserve.',
      controls: controls([
        { id: 'light', label: 'Sunlight', min: 0, max: 1, step: 0.05, value: 0.7, unit: '' },
        { id: 'panel', label: 'Panel area', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' },
        { id: 'load', label: 'Drive load', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 222 */
  {
    n: 222,
    slug: 'social-robots',
    domain: 'Robotics',
    era: '1990s → today',
    title: 'Social Robots: Reading and Sending Signals',
    subtitle: 'One raised eyebrow communicates faster than any status message.',
    hero: { a: 'Interface,', b: 'not personality.' },
    lede: 'A robot that works near people needs to show what it is about to do. Eyes, posture and tone are not decoration; they are the feedback path that makes collaboration possible.',
    story: [
      { era: '1990s', head: 'Kismet and expressive faces', text: 'Cynthia Breazeal built Kismet with eyebrows, ears and a gaze system that reacted to a human\'s tone of voice. The lesson was not that faces are friendly, but that social signals make the robot legible.' },
      { era: '2012', head: 'Baxter\'s eyes', text: 'Baxter had a screen face that looked at its own hand while working and showed a puzzled expression when it needed attention. Operators resolved problems faster because the robot asked with a face instead of an error code.' },
      { era: '2010s', head: 'Social signal processing', text: 'Gaze, gesture, prosody and timing can be recognised and generated. A robot that turns toward you before speaking feels predictable, which is a safety property as much as a social one.' },
      { era: 'Hospitality', head: 'Service robots in public', text: 'Delivery robots in hotels and malls use simple eyes and voice lines to negotiate space with people. Their social behaviour is doing real work: it prevents the awkward standoff where neither party knows what the other will do.' },
      { era: 'Now', head: 'The uncanny trade-off', text: 'The more human a robot looks, the more its failures matter. Many designers deliberately keep robots slightly abstract so the interface reads as a machine and forgiveness comes easily.' }
    ],
    how: [
      { t: 'Gaze as pointing', d: 'Where the robot looks tells you what it is about to act on. Gaze is the cheapest, fastest communication channel available.' },
      { t: 'Expressions as state', d: 'A small state machine — idle, working, blocked, done — rendered as eyes and brow tilt. The mapping must be consistent, or trust collapses.' },
      { t: 'Prosody and timing', d: 'A pause before a movement signals intent. Tempo matters more than words for making a machine predictable.' },
      { t: 'Turn-taking', d: 'Social interaction is a control loop with a human in it. The robot must yield, wait and resume.' }
    ],
    thinking: {
      idea: 'Legibility beats intelligence in a shared space.',
      moves: [
        { t: 'Show intent before motion', d: 'A half-second look, then move. The pause is the interface.' },
        { t: 'Keep the mapping honest', d: 'If the eyes say working, the arm must be moving. Contradiction costs more trust than silence.' },
        { t: 'Design the failure face', d: 'What the robot does when blocked is the most important expression it has.' },
        { t: 'Choose your abstraction', d: 'Enough face to be understood, not enough to invite expectations you cannot meet.' }
      ],
      tradeoff: 'A friendlier robot gains compliance and invites the assumption that it understands more than it does.',
      question: 'Your robot is waiting for a human to move out of the way. What is the smallest signal that resolves the standoff?'
    },
    failure: {
      name: 'The polite robot nobody could pass',
      year: '2010s',
      text: 'Robots in corridors programmed to stop for people created deadlocks: the person stops to let the robot pass, which the robot interprets as a block, and both wait. The social rule was correct and the joint behaviour was not.',
      lesson: 'Social behaviour is a shared protocol. If the human cannot predict the robot\'s rule, politeness becomes obstruction.'
    },
    numbers: [
      { v: '1', l: 'raised eyebrow: enough to ask for help' },
      { v: '4', l: 'basic robot states worth expressing' },
      { v: '0.5 s', l: 'a pause that makes intent legible' },
      { v: '2', l: 'parties in every social loop' }
    ],
    today: 'Social signals are standard in service robots because they reduce friction in places where no one has read the manual — which is every public space.',
    quiz: [
      { q: 'Why does a working robot need a face?', o: ['To be friendly', 'To make its intent legible so people can cooperate', 'To sell toys', 'For no reason'], a: 1, why: 'Gaze and expression are the fastest way to show what the machine is about to do, which is what makes collaboration safe.' },
      { q: 'Baxter\'s puzzled look is an example of:', o: ['Emotion', 'A state machine made visible so an operator can act', 'A bug', 'A gimmick'], a: 1, why: 'The face rendered the robot\'s internal state, so the human could resolve the block quickly.' },
      { q: 'The corridor deadlock shows that:', o: ['Robots are rude', 'Social behaviour is a shared protocol that both parties must be able to predict', 'People should move', 'Speed matters'], a: 1, why: 'Both parties yielded politely and nothing moved; legible rules matter more than courteous ones.' }
    ],
    model: {
      name: 'Expressive head, live',
      hint: 'Cycle the expression, point the attention, and let it blink. The eyes track the target, and the brow state changes with the emotion slider.',
      sim: 'A small affect state machine mapped to eye aperture, brow tilt, pupil tracking of a moving attention target, and a blink timer with a randomised interval.',
      controls: controls([
        { id: 'emotion', label: 'Expression state', min: 0, max: 3, step: 1, value: 1, unit: '' },
        { id: 'attention', label: 'Attention target', min: 0, max: 1, step: 0.02, value: 0.6, unit: '' },
        { id: 'blink', label: 'Blink rate', min: 0, max: 1, step: 0.05, value: 0.4, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 223 */
  {
    n: 223,
    slug: 'humanoids-and-ai',
    domain: 'Robotics',
    era: '1920 → today',
    title: 'Humanoids and AI: Moravec\'s Paradox',
    subtitle: 'Reasoning is easy; seeing and walking are hard.',
    hero: { a: 'Easy', b: 'is not simple.' },
    lede: 'A computer can beat a grandmaster and cannot cross a cluttered room. Hans Moravec noticed the inversion in 1988, and it still describes the gap between artificial intelligence and artificial bodies.',
    story: [
      { era: '1920', head: 'The word arrives', text: 'Karel Čapek\'s play R.U.R. gave us “robot”, from the Czech for forced labour. The fiction set the agenda: machines that look like us and work for us, which is exactly what turned out to be hardest.' },
      { era: '1988', head: 'Moravec states the paradox', text: 'Moravec observed that it is comparatively easy to make computers exhibit adult-level performance on intelligence tests and difficult or impossible to give them the perceptual and motor skills of a one-year-old. Evolution solved the second problem first.' },
      { era: '2011', head: 'AI wins a quiz show', text: 'IBM\'s Watson could parse natural language, search and answer. Meanwhile robots still struggled with stairs. The asymmetry was visible to everyone with a television.' },
      { era: '2010s', head: 'Learning closes some of the gap', text: 'Deep learning, big datasets and simulation let robots learn grasping and locomotion that defied hand-written rules. Perception stopped being hand-coded and became data-driven.' },
      { era: 'Now', head: 'The body is the frontier', text: 'The remaining hard problems are physical: dexterous manipulation, contact-rich assembly, robust locomotion. They are hard because the real world is high-dimensional, noisy and unforgiving.' }
    ],
    how: [
      { t: 'Two kinds of difficulty', d: 'Abstract reasoning compresses into symbols; perception and motion must handle every pixel and every contact. The second is a search over continuous, noisy space.' },
      { t: 'Why evolution agrees', d: 'Brains spent hundreds of millions of years on sensing and moving, and only recently added explicit reasoning. The easy-for-us, hard-for-robots split mirrors that history.' },
      { t: 'What learning changed', d: 'Instead of specifying rules, train a policy on examples or in simulation. It works where data is plentiful and transfer is reliable — grasping, walking, some manipulation.' },
      { t: 'What remains', d: 'Contact-rich tasks, novel objects, long-horizon planning and safety guarantees. These need models and guarantees, not just more data.' }
    ],
    thinking: {
      idea: 'Difficulty is not where intuition puts it.',
      moves: [
        { t: 'Test the body, not the demo', d: 'A robot that walks in a video may not walk on gravel. The test set is the world.' },
        { t: 'Respect the long tail', d: 'The last ten percent of physical situations contains most of the engineering effort.' },
        { t: 'Combine learning with models', d: 'Learning is good at perception, models are good at guarantees; systems need both.' },
        { t: 'Design the benchmark before the algorithm', d: 'If you cannot measure manipulation, you cannot claim progress in it.' }
      ],
      tradeoff: 'Humanoid form fits our world and inherits our instability: two legs, a high centre of mass and arms that can hurt people.',
      question: 'Which is harder to build: a robot that plays chess well or one that reliably washes dishes, and why?'
    },
    failure: {
      name: 'The demo that did not survive the floor',
      year: 'recurring',
      text: 'Humanoid demonstrations are often filmed on known floors with known objects. Move the robot to a real workshop and the same policy stumbles on a cable, a threshold and a lighting change.',
      lesson: 'Perception and locomotion generalise badly. Evaluate in the environment you intend to sell into, with the mess in place.'
    },
    numbers: [
      { v: '1988', l: 'Moravec states the paradox' },
      { v: '1 yr', l: 'the perceptual age robots struggle to match' },
      { v: '1920', l: 'R.U.R. gives us the word robot' },
      { v: '6', l: 'degrees of freedom in an arm; the human body has far more' }
    ],
    today: 'Large models gave robots better language and perception, while dexterous manipulation remains the frontier — exactly the asymmetry Moravec described.',
    quiz: [
      { q: 'Moravec\'s paradox says:', o: ['AI is impossible', 'Abstract reasoning is comparatively easy for computers; perception and motor skill are hard', 'Robots are smarter than people', 'Humans are obsolete'], a: 1, why: 'Symbolic problems compress well; sensing and moving in a noisy continuous world does not.' },
      { q: 'Why did evolution find sensing easier than reasoning?', o: ['It did not', 'Sensing and moving were survival-critical long before explicit reasoning appeared', 'Brains are recent', 'Reasoning is unnecessary'], a: 1, why: 'Perception and locomotion are ancient and heavily optimised; abstract reasoning is a recent layer on top.' },
      { q: 'Deep learning changed robotics mainly by:', o: ['Making robots cheaper', 'Replacing hand-written perception and control rules with learned policies', 'Removing the need for sensors', 'Solving manipulation'], a: 1, why: 'Data-driven policies beat hand-coded rules for grasping and locomotion, but contact-rich manipulation is still open.' }
    ],
    model: {
      name: 'Difficulty ledger, live',
      hint: 'Move the three sliders to see which tasks fall inside today\'s capability. The bars are abstract reasoning, perception and contact-rich manipulation.',
      sim: 'Three capability envelopes compared against a task demand: symbolic difficulty, sensory noise and contact complexity, with the humanoid rehearsing a balance pose in the background.',
      controls: controls([
        { id: 'abstract', label: 'Symbolic difficulty', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' },
        { id: 'sensor', label: 'Sensory noise', min: 0, max: 1, step: 0.05, value: 0.4, unit: '' },
        { id: 'contact', label: 'Contact complexity', min: 0, max: 1, step: 0.05, value: 0.6, unit: '' }
      ])
    }
  },

  /* ------------------------------------------------------------------- 224 */
  {
    n: 224,
    slug: 'many-futures-many-pasts',
    domain: 'Robotics',
    era: '1866 → 2040',
    title: 'Many Futures, Many Pasts',
    subtitle: 'Robotics has at least three origin stories, and they are still running in parallel.',
    hero: { a: 'Not one future', b: 'but several.' },
    lede: 'The factory, the battlefield and the laboratory each produced a lineage of machines. What we call robotics is three traditions sharing a vocabulary — and their futures are still being negotiated.',
    story: [
      { era: 'Lineage 1', head: 'The factory', text: 'Unimate and its descendants optimised for precise, repeatable manipulation in a structured world. Actuators, kinematic degrees of freedom and cycle time are the stars of this story, and its future is lights-out manufacturing.' },
      { era: 'Lineage 2', head: 'The battlefield', text: 'The Whitehead torpedo and its descendants optimised for sensor-guided motion in places people cannot go. Feedback control, navigation and autonomy are the stars here, and the lineage runs through drones and self-driving.' },
      { era: 'Lineage 3', head: 'The laboratory', text: 'Shakey, the biorobotics labs and the AI community optimised for understanding: perception, planning, learning. This lineage produces the algorithms the other two now borrow.' },
      { era: 'Convergence', head: 'The arms are moving onto the robots', text: 'Manipulators have migrated onto mobile bases, into surgical systems, onto spacecraft and onto people as prostheses. The old split between “arm” and “vehicle” is dissolving into mobile manipulation.' },
      { era: 'Futures', head: 'Choose the one you can build', text: 'The interesting question is not which future arrives, but which constraints a team is willing to accept: safety, cost, autonomy, or capability. Every roadmap is a different answer to that question.' }
    ],
    how: [
      { t: 'Three vocabularies', d: 'Manipulation talks about joints; autonomy talks about loops; intelligence talks about representations. A modern system needs all three and a translator.' },
      { t: 'Convergence in hardware', d: 'Cheap actuators, batteries and sensors let one platform be mobile, dexterous and perceptive. That is why the lineages are merging now rather than in 1980.' },
      { t: 'Convergence in software', d: 'Middleware and open stacks (ROS and its descendants) let the planning of the lab meet the repeatability of the factory.' },
      { t: 'Reading a roadmap', d: 'For any announced robot, ask which lineage it inherits and which constraint it is trading away. The answer predicts its failure modes.' }
    ],
    thinking: {
      idea: 'Every robot is a bet about which constraint matters most.',
      moves: [
        { t: 'Place the machine on a lineage', d: 'Factory, field or lab origins predict the design language and the blind spots.' },
        { t: 'Name the constraint being traded', d: 'Autonomy against safety, capability against cost, precision against reach.' },
        { t: 'Watch the interfaces', d: 'Convergence happens where the vocabularies meet: mobile manipulation, human-robot interaction, robot learning.' },
        { t: 'Build for the second product', d: 'The first demo is about capability; the second product is about the constraints you refused to compromise.' }
      ],
      tradeoff: 'A general robot that does everything is expensive, slow and hard to certify. A specialised robot does one thing perfectly and cannot be repurposed.',
      question: 'Pick any robot in the news. Which lineage does it come from, and which constraint did its designers accept?'
    },
    failure: {
      name: 'The general-purpose promise',
      year: 'recurring',
      text: 'Every decade produces a well-funded general-purpose humanoid that can, in a video, do many things badly. The products that ship are the ones that did one thing well enough to be bought twice.',
      lesson: 'Generality is a research programme, not a product plan. Ship a task, then generalise on revenue.'
    },
    numbers: [
      { v: '3', l: 'lineages: factory, field, laboratory' },
      { v: '1M+', l: 'industrial robots already installed' },
      { v: '0', l: 'consensus on what the next decade looks like' },
      { v: '2026', l: 'the year this page was written' }
    ],
    today: 'Mobile manipulators, surgical systems and autonomous vehicles are the places where the three lineages are meeting — and where the vocabulary problem is the hardest.',
    quiz: [
      { q: 'Which lineage does the Whitehead torpedo belong to?', o: ['The factory', 'The field: sensor-guided motion where people cannot go', 'The laboratory', 'The home'], a: 1, why: 'Its lineage is feedback control and autonomy in hostile environments, which leads directly to drones and autonomous vehicles.' },
      { q: 'Convergence is happening now because:', o: ['Robots are fashionable', 'Cheap actuators, batteries and sensors let one platform be mobile, dexterous and perceptive', 'Codes changed', 'AI arrived'], a: 1, why: 'The hardware cost of being mobile and dexterous at once has fallen enough that the lineages can share platforms.' },
      { q: 'The general-purpose humanoid promise usually fails because:', o: ['Humanoids are impossible', 'Generality makes certification, cost and reliability much harder than shipping one task', 'Motors are weak', 'People dislike robots'], a: 1, why: 'Products that ship solve one valuable task reliably; generality is a research programme funded by those products.' }
    ],
    model: {
      name: 'Three lineages, one timeline',
      hint: 'Drag the year from 1866 to 2040 and watch which lineage is in the lead. The focus slider tilts the exhibit toward factory, field or lab.',
      sim: 'A timeline of milestones with lineage weights that shift with the year slider; three representative machines scale and fade according to their era, and a focus term biases the whole exhibit.',
      controls: controls([
        { id: 'year', label: 'Year', min: 1866, max: 2040, step: 1, value: 2026, unit: '' },
        { id: 'focus', label: 'Lineage focus', min: 0, max: 1, step: 0.05, value: 0.5, unit: '' }
      ])
    }
  }
];

/* Topic tags, one per lecture, so the collection index can group and badge
   them the way the thirty-six lectures are grouped by domain. */
const ROB_TOPICS = {
  201: 'Industrial cell', 202: 'Foundations', 203: 'Foundations', 204: 'Sensing',
  205: 'Control', 206: 'Navigation', 207: 'Embodiment', 208: 'Hardware',
  209: 'Teams & budgets', 210: 'Service robots', 211: 'Industrial cell',
  212: 'Service robots', 213: 'Service robots', 214: 'Field robotics',
  215: 'Aerial', 216: 'Underwater', 217: 'Space', 218: 'Military',
  219: 'Legged', 220: 'Swarms', 221: 'Energy', 222: 'Social',
  223: 'Humanoids & AI', 224: 'Futures'
};
ROBOTICS.forEach((r) => { if (ROB_TOPICS[r.n]) r.domain = ROB_TOPICS[r.n]; });

export const ROBOTICS_BY_N = Object.fromEntries(ROBOTICS.map((r) => [r.n, r]));
export const roboticsByN = (n) => ROBOTICS_BY_N[n] || null;

export const ROBOTICS_COUNT = ROBOTICS.length;

# Guidebook_2_1.pdf — Extracted text

> Automatically extracted from the supplied PDF. Figures and layout are not preserved; some symbols may be incorrect. Page numbers below refer to PDF pages.

## PDF page 1

192
LECTURE 21—The Global Telecommunications Network
Lecture
21
The Global  
Telecommunications Network
T
he public switched telephone network (PSTN) is a vast array 
of conventional phone lines, ﬁber-optic cables, microwave 
links, 
communications 
satellites, 
and 
undersea 
cables 
that are interconnected at exchanges using standardized 
communications protocols and are fully integrated with cellular networks 
and the Internet. Thanks to this vast network—and the international 
standards that ensure consistent transmission of information across it—
your phone can connect to any other telephone in the world in a matter 
of seconds. In this lecture, you will learn how the PSTN operates as a 
communications network.
Telecommunications Networks
▷
There are two basic types of telecommunications networks: circuit-
switched networks and packet-switched networks. In a circuit-switched 
network, information is transmitted through a dedicated communications 
channel from one terminal through one or more intermediate nodes to 
another end station. The connection must be fully established, end to 
end, before the transmission can begin, and then it’s released after the 
transmission is complete. 
▷
Circuit-switched communications are characterized as continuous, 
exclusive, and temporary: continuous, because once the connection 
is established, it’s maintained for the duration of the call; exclusive, 
because the channel isn’t shared with any other users during the 
transmission; and temporary, because the connection only exists for the 
duration of the call. 
▷
The quintessential example of a circuit-switched network is the public 
switched telephone network (PSTN). In the PSTN, the terminals are 
usually telephones. And the nodes are switches, located at the local, 
tandem, and toll exchanges. The switch was once a human, plugging

## PDF page 2

193
Everyday Engineering: Understanding the Marvels of Daily Life
wires into a switchboard manually, but today, the term “switch” refers 
to a specialized computer that’s used to establish connections between 
transmission lines. 
▷
A fundamental characteristic of the PSTN is that the switches are 
smart, so your telephone doesn’t have to be. When you dial a phone 
number, it’s the switches that ﬁgure out the optimum path through 
the network to your recipient, taking into account the current level of 
traffic and working around any trunks or switches that are currently out 
of service. It’s the switches that generate dial tones, ringtones, call-
waiting, and busy signals. And it’s the switches that establish, and later 
release, your connection. 
▷
The principal advantage of the PSTN’s circuit-switched architecture is 
quality of service. Once the connection is established, there’s minimal 
latency (delay), so the system is optimal for real-time voice traffic. The 
disadvantage is relative inefficiency, resulting from that fact that most 
= line or trunk
= temporary connection
terminals
terminals
local
exchange
nodes
local
exchange
circuit-switched network

## PDF page 3

LECTURE 21—The Global Telecommunications Network 
194
phone conversations consist of approximately 50% silence. As such, 
that dedicated communication channel is usually operating far below 
its capacity.
▷
This limitation is ingeniously addressed in the packet-switched network, 
a fundamentally different network architecture that’s the basis for the 
Internet. In a packet-switched network, a transmission (which might 
be voice or data) is broken up into many small chunks, called packets, 
which are then transmitted independently across a shared network, with 
each packet potentially following a different route. 
▷
At the network nodes are devices called routers, which receive packets 
and forward them onward through the network. Each packet incorporates 
a header containing two key pieces of information: the address of the 
packet’s destination and a sequence number, which is ultimately used to 
reassemble the packets in the correct order at their destination. 
▷
At each node, the router processes packets independently, on a ﬁrst-in–
ﬁrst-out basis—determining only the next node in each packet’s journey. 
This determination is based on a routing protocol that, typically, attempts 
to minimize the number of nodes along the remainder of the path. All 
>EVERYDAY
>EVERYDAY
EVERYDAY
>ENGINEERING
ENGINEERING
EVER YDA Y
ENGIN EERI NG
N
VR
G
E
E
E
E Y
N I
E
V
G
E
E
EY
N I
E
E
V
EY Y
EN
G
IE IG
Router
D
A Y
RI
N G
Router
R
D A
NE R N
Router
Y
I G
Router
R
D A
NE R N
EN
G
I
NE
E
R
I
N
G
>ENGINEERING
ENGINEERING
E
V
E
R
Y
DA
Y
>EVERYDAY
EVERYDAY
packet-switched network

## PDF page 4

195
Everyday Engineering: Understanding the Marvels of Daily Life
transmission lines in a packet-switched network are shared, so packets 
originating from many different sources are constantly arriving in the 
queues of the routers. During periods of heavy traffic, these queues 
can cause considerable latency, and if any queue exceeds the storage 
capacity of its associated router, the overﬂow packets are simply lost. 
▷
The major advantage of packet switching is its highly efficient use of 
network resources. In comparison with the circuit-switched model, 
packet switching also represents a decentralization of intelligence from 
the core of the network to its periphery. Internet routers don’t need 
to be as smart as PSTN switches, because processors at the source 
and destination do most of the heavy lifting, creating and addressing 
packets and then reassembling them after transmission. 
▷
This characteristic—decentralized intelligence—enhances the system’s 
redundancy and resilience while also enabling the Internet’s most 
characteristic feature: its capacity to grow and change in creative new 
ways, seemingly on a daily basis, without any centralized control. 
▷
The disadvantages of packet switching—latency and data loss—reﬂect 
the fact that the Internet was originally designed for the efficient 
transmission of so-called bursty data—that is, data sent in short spurts, 
separated by long periods of inactivity. 
▷
Today, however, we’re demanding much more from the Internet—
streaming video, voice over Internet protocol (VoIP) telephone service, 
interactive online gaming—communications that are anything but bursty. 
And the Internet is changing to accommodate these new demands.
The Public Switched Telephone Network 
▷
The PSTN was designed and optimized for transmission of the human 
voice. Voice transmissions can take either of two forms: analog or digital. 
In the modern PSTN, most voice signals start out as analog in the local 
loop, are converted to digital for transmission through the core, and then 
are converted back to analog for the “last mile” to the recipient.

## PDF page 5

LECTURE 21—The Global Telecommunications Network 
196
▷
For analog transmission, when pressure waves propagating from your 
vocal chords encounter the microphone in your landline telephone, 
these continuous variations in volume are converted into similar 
variations in both electrical current and voltage, which then propagate 
through the subscriber line to your local exchange. Digital transmission 
is a bit more complicated, because it requires that we represent this 
irregular, continuous waveform as a series of ones and zeroes. 
▷
The transmission medium that was once used throughout the PSTN is 
a pair of twisted copper wires. Today, most of the copper in the core of 
the network has been replaced by transmission media with far greater 
capacity, but the twisted pair is still used extensively in the local loop of 
the plain old telephone service. Copper wires are both less expensive 
and easier to work with than all of the alternatives.
▷
The bandwidth and speed of copper cables pale in comparison with 
other transmission media. And beyond their limited capacity, copper 
wires suffer from severe signal attenuation, which causes the signal to 
get weaker over a very short distance, and high susceptibility to noise 
and interference, which introduce errors into the data stream.
▷
In the local loop of the PSTN, these limitations are addressed simply 
by locating local exchanges or concentrators within 2 miles of the 
subscribers they serve. But in a long-distance trunk, the only way to 
compensate for signal attenuation is to place ampliﬁers at approximately 
one-mile intervals along its length. An ampliﬁer uses externally supplied 
energy to boost the power of an input signal and then sends the 
ampliﬁed output signal down the line.
▷
Because ampliﬁers work in only one direction, the core of the PSTN was 
developed with four-wire circuits, rather than the two-wire conﬁguration 
of your local loop. When two people have a conversation over a four-
wire circuit, half of the conversation travels in one pair of wires and the 
other half goes the other direction in the other pair. 
▷
However, in modern interexchange voice transmissions, you’ll never 
have one set of wires all to yourself. Various types of multiplexing are

## PDF page 6

197
Everyday Engineering: Understanding the Marvels of Daily Life
used to squeeze many simultaneous calls into one circuit. The original 
type, called frequency-division multiplexing, was the principal form of 
multiplexing used in the PSTN until the system’s digital transition in the 
mid-20th century.
▷
For telephone, only 24 conversations (at most) can be multiplexed onto 
a standard four-wire copper circuit. Beyond that, the higher frequencies 
required for multiplexing cause excessive power loss. This limitation was 
overcome with the development of coaxial cable. 
▷
Although coaxial cable, or coax, can support a bandwidth of 370 times 
more than a twisted pair, the use of coax is severely constrained by 
the need for ampliﬁers spaced at roughly 1.5-mile intervals along 
transmission lines. This limitation led to a new technology—microwave 
communications—deployed into the core of the PSTN as a replacement 
for coax on long-distance trunks. 
coaxial cable

## PDF page 7

LECTURE 21—The Global Telecommunications Network 
198
▷
Microwave is a form of electromagnetic radiation, a very high-frequency 
radio wave, which can be focused into a narrow beam and used for 
point-to-point communication. Microwaves provided a substantial 
improvement over coax in terms of both capacity and ﬂexibility of 
deployment. 
▷
Today, microwave trunks in the PSTN have mostly been replaced by 
ﬁber-optic cable, but microwave remains valuable for situations where 
stringing cable can be problematic—for crossing deserts or mountainous 
regions and for connecting to remote locations. The microwave band is 
also used for satellite communications. And this technology is ﬁnding 
all kinds of new applications in private, commercial point-to-point 
communications over relatively short distances. 
From Analog to Digital
▷
In the latter half of the 20th century, the PSTN was gradually converted 
from entirely analog to mostly digital. There were two principal drivers 
for this transition: Analog signals are far more susceptible to loss of 
ﬁdelity than digital signals, and digital communications are well suited to 
a fundamentally different and more powerful type of multiplexing, called 
time-division multiplexing. 
▷
In the modern world of telecommunications, nothing is more remarkable 
than optical ﬁber. First deployed in 1979, ﬁber-optic communication 
involves the transmission of a digitally encoded light beam through a 
tiny ﬁber of glass. The digital encoding is accomplished by a computer-
controlled laser, which sends pulses of light through an optical ﬁber to 
represent ones and zeroes. 
▷
The performance of optical ﬁber as a transmission medium is simply 
mind-boggling. Not only is its rate of attenuation so low that repeaters 
are typically needed only every 500 miles, and not only is optical ﬁber 
immune to electromagnetic interference, but each of the tiny strands 
of glass can comfortably carry the equivalent of more than 600,000

## PDF page 8

199
Everyday Engineering: Understanding the Marvels of Daily Life
simultaneous digitally multiplexed phone conversations. With new, 
advanced multiplexing methods currently being ﬁelded, that number 
grows to about 3 million. Optical ﬁber has sparked a communications 
revolution, while fundamentally changing the PSTN.
TERMS
ampliﬁer: In telecommunications, a device that uses externally supplied 
energy to boost the power of an input signal.
bandwidth: A range of frequencies.
core
cladding
plastic coating
protective jacket
Kevlar
RSWLFDOÀEHU
cladding
coating
core

## PDF page 9

LECTURE 21—The Global Telecommunications Network 
200
bursty data: Data transmitted through a network in short spurts, separated 
by longer periods of inactivity.
circuit-switched network: A communications network in which information 
is transmitted through a dedicated communications channel from one 
terminal through one or more intermediate nodes to another terminal. The 
connection must be fully established, end to end, before the transmission 
can begin, and then it is released after the transmission is complete.
ﬁber-optic communication: Transmission of information by directing a 
digitally encoded light beam through a tiny ﬁber of glass. 
frequency-division multiplexing: A form of multiplexing in which the 
total bandwidth available for transmission is subdivided into a series of 
nonoverlapping frequency subbands, each of which constitutes a separate 
communications channel.
latency: Delay in a telecommunications transmission.
microwave communication: Use of very high-frequency electromagnetic 
radiation for point-to-point communication. 
noise: In telecommunications, the progressive corruption of a signal as it 
moves along a transmission path.
packet-switched network: A network in which a transmission is broken 
up into many small chunks (called packets), which are then transmitted 
independently across a shared network, with each packet potentially 
following a different route.
router: A device that manages the ﬂow of information through a node in a 
packet-switched network.
time-division multiplexing: A form of multiplexing in which multiple signals 
are transmitted over a common path by assigning a unique sequential time 
slot to each signal.

## PDF page 10

201
Everyday Engineering: Understanding the Marvels of Daily Life
READINGS
Goleniewski, Telecommunications Essentials, chapters 4, 5, 8, and 11.
Hayes, Infrastructure, chapter 7.
QUESTIONS
1 
What can we learn about the nature of technological development from 
the evolution of communications media, from twisted copper wire to 
coaxial cable to microwave to optical ﬁber?
2 
Explain the concept of multiplexing.

## PDF page 11

202
LECTURE 22—Cellular Phone Technology
Lecture
22
Cellular Phone 
Technology
T
he cellular telephone is a major part of the ongoing 
telecommunications revolution. The ubiquity of this device has 
changed our lives in profound ways—and, for this reason alone, 
we should know something about the underlying technology. 
But cellular technology is also worth knowing about because it’s 
often more problematic than the other technologies in our lives. Why 
do you sometimes lose your connection for no apparent reason? Why 
does your battery consumption vary so wildly? In this lecture, you will 
discover that being an informed user of cellular technology can be 
beneﬁcial to your everyday life.
Cellular Communication
▷
At the most fundamental level, cellular communication involves analog 
or digital encoding of a radio carrier signal. Thus, we can’t understand 
the technology without ﬁrst understanding radio.
▷
Anytime electrons move at varying speed, they generate electromagnetic 
radiation that propagates through space at the speed of light. Because 
electromagnetic radiation oscillates as it propagates through space, it’s 
characterized as a wave phenomenon, and like any wave phenomenon, 
it can be classiﬁed according to its frequency. 
▷
At the bottom end of the electromagnetic spectrum is low-
frequency, long-wave radio. The progressively higher frequencies are 
conventional radio, including the frequency bands used for AM and 
FM radio, microwave, infrared, visible light, ultraviolet light, X-rays, and 
gamma rays.

## PDF page 12

203
Everyday Engineering: Understanding the Marvels of Daily Life
▷
Low-frequency radio waves are called long waves because the physical 
length of a wave is inversely proportional to its frequency. In general, 
electromagnetic waves with low frequency can travel much farther than 
those on the opposite end of the spectrum, but they have signiﬁcantly 
lower capacity for carrying information. 
▷
Electromagnetic waves with high frequency have far greater capacity, 
by virtue of their greater bandwidth, but they also attenuate more 
quickly, and their waveforms are so small that they’re highly susceptible 
to atmospheric interference.
▷
For these reasons, most wireless communications use the middle of 
the electromagnetic spectrum. Mobile phones generally operate 
primarily in the frequency band just above FM radio, from about 700 to 
2500 megahertz.
the electromagnetic spectrum
1024
1022
1020
1018
1016
1014
1012
1010
108
106
104
102
1
gamma rays
X-rays
UV
infrared
micro-
wave
FM
AM
long radio waves
radio
frequency (hertz)
visible light
wavelength
10,000
miles
100
miles
1
mile
1
foot
0.01
inch
0.0001
inch
10-14
inch

## PDF page 13

LECTURE 22—Cellular Phone Technology 
204
▷
With radio communication, a transmitter generates an alternating 
current that’s been modulated, or electronically mixed, with a signal 
representing the information that’s being transmitted. This alternating 
current is passed through an electrical conductor called an antenna. 
Because the current is oscillating, it generates electromagnetic waves 
at the same frequency as the current, and these waves radiate off the 
antenna into space at the speed of light. As long as the frequency of 
the alternating current is in the radio frequency range, the resulting 
electromagnetic waves will be radio waves.
▷
At the other end of the transmission, the process happens in reverse. 
The electromagnetic waves impinge on the receiving antenna, inducing 
a corresponding electrical current. This signal can then be demodulated 
to retrieve the transmitted information.
▷
The cell phone is really just a radio transmitter-receiver. In this sense, 
the cell phone isn’t new technology; it’s not fundamentally different from 
walkie-talkies, with two exceptions.
o A walkie-talkie typically operates on only one radio frequency, 
so you can either transmit or receive at any given time, but not 
both. Most cell phones operate on two frequencies to facilitate 
simultaneous transmission and reception, called full-duplex 
communication.
o The original walkie-talkies were all analog devices, and while the 
ﬁrst generation of cell phones was analog as well, all modern mobile 
devices encode and transmit information digitally. 
▷
Although the cell phone is conceptually similar to a simple walkie-
talkie, what makes a cellular network so complex is the need to handle 
millions of conversations simultaneously. The electromagnetic spectrum 
is a ﬁnite resource; if we start handing out two frequencies per mobile 
phone, we’ll run out of frequencies long before we run out of mobile 
phone users.

## PDF page 14

cell tower

## PDF page 15

LECTURE 22—Cellular Phone Technology 
206
▷
Cellular networks handle this challenge through a concept called space-
division multiplexing. A geographic region is subdivided into a regular 
grid of smaller areas called cells. Each cell has its own antenna and 
base station. These cells are normally hexagonal to provide efficient 
coverage with minimal overlap. 
▷
Within each cell is a base station, which incorporates the radio 
transmitters, receivers, and antennas that communicate with all mobile 
devices located within the cell. The power of the radio transmitter is 
deliberately limited so that frequencies can be reused in other cells 
without causing interference between transmissions. A factor called the 
cellular reuse pattern determines which other cells to reuse. 
Commercial Cellular Technology
▷
The ﬁrst generation of commercial cellular technology was launched in 
Japan in 1979 and called “1G,” for “1st generation.” In this system, each 
cell was about 8 miles wide, and the cellular reuse pattern was 7—
meaning that each cell of this 7-cell module used a completely different 
set of frequencies. When we replicate this reuse pattern across the 
countryside, we see that it always provides a buffer of two cells between 
any pair of cells using the same frequencies. 
▷
The electromagnetic spectrum is a highly constrained resource, so it’s 
tightly controlled by government regulatory agencies, such as the U.S. 
Federal Communications Commission. In 1G networks, the FCC typically 
allocated enough radio spectrum to provide each service provider with 
832 voice channels, resulting in each of the 8-mile-diameter cells being 
able to serve 60 simultaneous conversations. 
▷
The history of cellular technology development since then has 
revolved around the need to handle an ever-increasing number 
of users, demanding evermore bandwidth for both voice and data 
communications and evermore reliable and responsive service.

## PDF page 16

207
Everyday Engineering: Understanding the Marvels of Daily Life
▷
One response to these challenges has been simply to use more efficient 
cellular reuse patterns. Another response has been to use smaller cells 
in areas where larger numbers of users are congregated. The capability 
to subdivide big cells into little ones was an important new feature of 
the second-generation cellular network standard, 2G, which was ﬁrst 
deployed in 1991 in Finland. 
▷
Since then, we’ve seen the establishment of microcells (each about a 
mile wide), picocells (typically 500 feet or less), and even femtocells 
(about 30 feet). Picocells and femtocells are often used to extend cell 
coverage indoors—the former for office buildings, shopping malls, 
train stations, and similar large public facilities and the latter for small 
businesses and individual homes.
▷
Beyond the improved coverage, smaller cells also have the advantage 
of requiring less power, both at the base station and in your phone. 
Today, most cell phones have variable power output, and the cellular 
base station actually controls your phone’s power level to maintain an 
adequate signal, while minimizing drain on your battery.
8
miles
first-generation (1G) commercial cellular technology

## PDF page 17

LECTURE 22—Cellular Phone Technology 
208
▷
But this relentless subdivision of cells has some signiﬁcant downsides, 
too. One is the added cost of more antennas, more base stations, and 
more network interconnections. But a more signiﬁcant drawback of 
smaller cells is a larger number of handoffs, which occur every time a 
user moves from one cell to another. The handoff is a complex process 
requiring considerable computation and information exchange between 
your phone and the cellular network. Demanding too many handoffs in 
too short a period of time can cause problems.
▷
Often, this challenge is addressed by using macrocells—sometimes 
as large as 20 miles across—in rural areas and along highways, where 
users are most likely to be crossing from cell to cell at higher speed, 
and by using smaller cells in areas where people are likely to remain in 
one cell for relatively longer periods of time, such as shopping malls and 
office buildings. 
▷
Allowing the use of variable cell sizes contributed signiﬁcantly to 
enhanced capacity in second-generation cellular networks. But the more 
important contributor, by far, was the change from analog encoding in 
1G to digital encoding in 2G. This change allowed for the encryption of 
voice transmissions, addressing a particularly serious security concern 
with wireless communications. 
▷
And it opened the door to the transmission of data as well as voice. 
Text messaging was an integral part of the 2G standard, and it paved 
the way for the smartphones of today. But most importantly, the switch 
from analog to digital allowed for signiﬁcantly more efficient use of the 
limited electromagnetic spectrum assigned to cellular communications, 
because it incorporated multiplexing—or, to be more precise, it 
incorporated a more sophisticated form of multiple access. 
▷
In 1G networks, the simple system of allocating two frequencies to 
each user is called frequency-division multiple access. The major 
technological advance in 2G networks was a new system called time-
division multiple access, which combines the concepts of frequency-
division and time-division multiplexing. By itself, time-division multiple

## PDF page 18

209
Everyday Engineering: Understanding the Marvels of Daily Life
access provides an eightfold increase in capacity over the simpler 
frequency-division system used in 1G networks. 
▷
But with increased capacity comes a signiﬁcant new technological 
challenge: synchronizing transmissions by mobile devices located at 
different distances from the cellular antenna. This challenge has been 
addressed in third-generation, or 3G, wireless networks, which were 
ﬁrst deployed in 2001. 
▷
The efficiencies gained from this system arrived just in time to 
accommodate the explosion in demand for mobile connectivity that 
accompanied the introduction of the smartphone in 2007. But demand 
has only increased since then. Enhanced 3G and recently introduced 
4G systems have addressed this by incorporating advanced antennas; 
data compression; duplexing techniques, which allow a single channel 
to share both the outgoing and incoming halves of a conversation; and 
new schemes for multiple access.
▷
All of these changes require an extraordinary level of coordination 
between the research and development community, government 
regulators, standards organizations (both domestic and international), 
wireless carriers, and hardware and software developers. And this 
challenge can only ever be met temporarily, because demand is ever 
increasing, and new technological paradigms are constantly emerging. 
In fact, the 5G standard is due out in 2020. 
Communication between Phone and Network
▷
The radio communication link between your mobile device and the 
nearest cellular base station is only the tip of the iceberg. The base 
stations are just intermediate nodes in a far more extensive network of 
networks. Tens, or even hundreds, of base stations are connected to 
devices called base station controllers, which, in turn, are tied together 
by regional facilities called mobile switching centers.

## PDF page 19

LECTURE 22—Cellular Phone Technology 
210
▷
The mobile switching center operates like a local exchange in the public 
switched telephone network, and it also provides the interface between 
the cellular network and the PSTN. The mobile switching center sets up 
and releases end-to-end calls—both mobile-to-mobile and mobile-to-
PSTN calls. 
▷
Base station controllers are also connected to the general packet 
radio service, a packet-switched network that’s overlaid on the circuit-
switched phone network and handles all Internet data packets passing 
between your mobile device and the Internet.
▷
Another important function that’s performed jointly by the base station 
controllers and mobile switching centers is the handoff of calls from cell 
to cell. Calls do occasionally get dropped during handoffs.
TERMS
antenna: An electrical conductor that generates electromagnetic waves for 
wireless transmission of information or that receives such transmissions. 
base
station
controller
mobile
switching
center
general
packet
radio
service
base
station
controller
base
station
controller
public switched 
telephone network
mobile-to-
mobile
connections
the Internet
base
stations

## PDF page 20

211
Everyday Engineering: Understanding the Marvels of Daily Life
base station: In a cellular network, a facility that contains the transmitters, 
receivers, and antennas required for communication with mobile devices 
located within the associated cell.
base station controller: A device that connects multiple cellular base 
stations to their associated mobile switching centers.
cellular communication: A wireless communication system that uses analog 
or digital encoding of a radio carrier signal.
cellular reuse pattern: In a cellular communication system, the number of 
adjacent cells in a module that cannot use the same frequencies.
electromagnetic spectrum: The range of frequencies associated with 
electromagnetic radiation. 
frequency-division multiple access: A system for wireless communication 
in which multiple conversations are transmitted independently between 
various mobile devices and a cellular base station on different frequencies.
full-duplex communication: A form of communication that allows for 
simultaneous transmission and reception. 
general packet radio service: A packet-switched network that is overlaid on 
the circuit-switched phone network and handles all Internet data passing 
between mobile devices and the Internet.
handoff: In a cellular network, the transfer of control of a mobile device from 
one cell to another.
mobile switching center: In a cellular network, a facility that connects to 
and controls all cellular base stations within a region. The mobile switching 
center sets up and releases end-to-end calls—both mobile-to-mobile and 
mobile-to-PSTN calls.

## PDF page 21

LECTURE 22—Cellular Phone Technology 
212
space-division multiplexing: A form of multiplexing in which a geographic 
region is subdivided into a regular grid of smaller areas called cells, each 
with its own antenna and base station. 
time-division multiple access: A system for wireless communication in 
which the available frequency spectrum is ﬁrst subdivided into channels, 
and then, within each channel, multiple communication devices are each 
assigned a speciﬁc time slot for transmission.
READINGS
Goleniewski, Telecommunications Essentials, chapters 13 and 14.
Hayes, Infrastructure, chapter 7.
QUESTIONS
1 
What is the fundamental technological challenge that has driven the 
development of successive generations of cellular technology since 
1979?
2 
What are some possible causes of a lost cellular connection?

## PDF page 22

213
Everyday Engineering: Understanding the Marvels of Daily Life
Lecture
23
Satellites and Satellite 
Communications
S
atellites orbit hundreds or even thousands of miles above the 
Earth’s surface, yet they directly inﬂuence our daily lives—
for example, when we check tomorrow’s weather forecast or 
use a GPS device for navigation. In this lecture, you will learn 
about the two types of satellites that have the greatest direct impact 
on our everyday lives: communications satellites, which facilitate global 
telecommunications in a wide variety of forms, and navigation satellites, 
which are used to determine locations on the Earth’s surface or in the air 
by transmitting radio signals to mobile receivers.
Orbital Mechanics
▷
Modern orbital mechanics has its roots in Kepler’s laws of planetary 
motion, ﬁrst published by Johannes Kepler in 1609, and in the more 
general laws of universal gravitation and celestial motion, published by 
Sir Isaac Newton in 1687.
▷
The following are ﬁve key concepts in orbital mechanics.
o A satellite’s orbit is elliptical, with the planet located at one focus of 
the ellipse.
o On an elliptical orbit, 
the closest point to 
the planet is called 
the 
perigee, 
and 
the farthest point is 
called the apogee.
o A line drawn from the planet to the satellite sweeps out an equal 
area in an equal period of time at any location in the orbit. Thus, 
the satellite moves faster when it’s closer to the planet and slower 
when it’s farther away.
focus
focus
apogee
perigee

## PDF page 23

LECTURE 23—Satellites and Satellite Communications
214
o Once a satellite is in orbit, the orbit’s characteristic shape and 
orbital period won’t change, unless the satellite is subjected to an 
applied force, such as thrust from a rocket engine or drag caused by 
interaction with the atmosphere.
o As the two foci of an elliptical orbit get closer together, the shape of 
the orbit becomes progressively closer to a circle. Thus, a circular 
orbit is really just a special case of an elliptical orbit—one for which 
the two foci correspond.
▷
For a circular orbit, the altitude of the satellite—that is, its distance from 
the Earth’s surface—never changes. Thus, its speed is constant. And, 
according to Kepler’s laws, both the speed and orbital period for a body 
orbiting the Earth can be calculated. The speed and period of a circular 
orbit depend only on its radius, not on the mass of the satellite.
▷
Earth orbits are generally classiﬁed in four categories.
o A low earth orbit (LEO) is a circular orbit with an altitude between 
100 and 1240 miles above the Earth’s surface. 
o The medium earth orbit is a circular orbit with an altitude between 
1240 and 22,236 miles. 
o At the precise altitude of 22,236 miles is the geostationary orbit 
(GEO). 
o 
The elliptical orbit is used to transfer a satellite from one circular 
orbit to another and for other special purposes. 
▷
The orbital period of a geostationary orbit is calculated as 23.93 hours, 
which is exactly equal to one sidereal day. A sidereal day is the time 
it takes for the Earth to complete one full rotation with respect to a 
nonrotating frame of reference. 
▷
Because a GEO satellite’s orbital period exactly matches the Earth’s 
rotational period, the satellite remains perfectly stationary at one point 
in the sky, from the perspective of an observer on the Earth’s surface.

## PDF page 24

215
Everyday Engineering: Understanding the Marvels of Daily Life
That’s why we can aim our satellite dishes at one point in the sky 
and never have to adjust them, and that’s why most communications 
satellites use geostationary orbits. 
▷
There is only one geostationary orbit, located 22,236 miles above 
the equator, and there are currently about 400 satellites in it. If these 
satellites were uniformly spaced around the circumference of the orbit, 
the distance between them would be more than adequate—more than 
400 miles. 
▷
However, they’re not uniformly spaced, because a communications 
satellite needs to be more-or-less centered over its coverage area to do 
its job. Thus, GEO satellites are concentrated most densely over the most 
technologically developed regions of the world. In these regions, it’s not 
unusual for GEO satellites to be separated by fewer than 5 miles. Given 
that they’re moving at almost 7000 miles per hour, this isn’t a lot of space.
▷
To minimize the possibility of collisions and electronic interference, each 
satellite is assigned an orbital station (which is really just a longitude) by 
the International Telecommunication Union. A station in a geostationary 
orbit is one of the world’s most prized pieces of real estate.
GEO Satellites
▷
Commanded by a ground-based control center, a satellite in space 
orients itself, deploys its antennas and solar arrays, senses the positions 
of the Earth and Sun, establishes communication links, and becomes 
operational.
▷
The satellite is composed of two major components: the mission payload 
and the support platform (also called the bus). The bus is responsible for 
transporting the mission payload in orbit; it provides electrical power, 
attitude (orientation in space) control, temperature control, and orbital 
adjustments.

## PDF page 25

LECTURE 23—Satellites and Satellite Communications
216
▷
The typical communications satellite has two large solar arrays, which 
serve as its sole source of electrical power in orbit. They’re also used to 
charge batteries, which supply power when the satellite passes though 
the Earth’s shadow. The arrays must rotate continuously on a speciﬁc 
axis, following the Sun as the satellite orbits the Earth. As the satellite 
orbits, its communications antennas must remain pointed at their 
designated coverage areas on the Earth’s surface, called the footprint.
▷
To control the satellite’s position and attitude, the bus uses two separate 
systems: rocket thrusters and reaction wheels. The array of rockets 
typically includes one primary orbit maneuver thruster and 12 attitude 
and orbit control thrusters, arranged such that the bus can be propelled 
or rotated in any direction with great precision. 
▷
These thrusters are used for the ﬁnal insertion into geostationary orbit, 
for the initial orientation of the satellite, and for station keeping—the 
process of adjusting the orbit to keep the satellite at its prescribed 
altitude and longitude. The bus controls the satellite’s attitude with 
reaction wheels. 
▷
The bus also includes a telemetry system that continuously transmits 
information about the satellite’s status—attitude, power production, 
propellant supply, temperature, and so on—to a command and control 
station on the ground. 
▷
The mission payload is the satellite’s communications package. The 
basic function of a communications satellite is to receive radio signals 
(called uplinks) from a ground-based transmitter, amplify these signals, 
shift their frequency, and then retransmit them as downlinks to the 
Earth’s surface. 
▷
Communication services handled by satellites include television, radio, 
Internet, telephone, and some specialized business communications. 
Satellite telephone service is generally much more expensive than the 
use of landlines, cell phones, and undersea cables (particularly with the 
advent of ﬁber optics), so satellite phones are used primarily in remote 
areas that don’t have other phone services available.

## PDF page 26

▷
Because the geostationary orbit is so high, there’s a substantial delay 
in radio transmissions to and from the satellite—about a quarter of a 
second each way—even though these transmissions travel at the speed 
of light. This delay can cause problems for two-way communications and 
certain types of data transmission, such as Internet gaming, but it poses 
no problems for one-way broadcasts, such as radio and television—
hence, the growing popularity of these services.
▷
The mission payload consists of two main elements: antennas and a 
repeater. Most communications satellites are equipped with at least two 
dish antennas. These may be used for communication on two different 
frequency bands, or they may be aimed at two different footprints on 
the ground, but each antenna is generally used for both receiving and 
transmitting. Because radio signals are so weak by the time they reach 
the altitude of a geosynchronous orbit, these antennas must be as large 
as possible.
▷
The repeater includes a radio receiver, which receives the uplink and 
feeds it to an array of parallel transponders, each corresponding to a 
particular service—television, voice, Internet, radio—and a particular 
frequency band. 
uplink
downlink
input filter
output filter
receiver
amplifier
transponder
transponder
repeater

## PDF page 27

LECTURE 23—Satellites and Satellite Communications
218
▷
Most repeaters have 24 or more transponders. Each contains an input 
ﬁlter, which separates out the particular signal that’s assigned to that 
service; an ampliﬁer, which boosts the strength of the uplink signal 
by as much as 10 million times; and an output ﬁlter, which performs 
the frequency shift required to prevent the uplink and downlink from 
interfering with each other. 
▷
This system communicates with a worldwide network of ground-
based telecommunications ports (or teleports), which exist to 
provide customers with access to satellites. Equipped with antennas, 
transmitters, receivers, and routing equipment, the teleport receives 
signals from a variety of sources—such as the public switched telephone 
network, the Internet, and cable television networks—and sends these 
signals as uplinks to the appropriate satellites. Similarly, the teleport 
receives satellite downlinks that originated elsewhere and routes them 
to the appropriate destination.
▷
Not all downlinks pass through the teleport. Over the past few decades, 
development of high-frequency, high-powered satellite transmission 
capability has stimulated the development of the direct broadcast 
satellite service, which produces broadcast signals capable of being 
received by the small dish antennas that have become so popular with 
consumers. This capability, more than any other, is driving the continued 
economic viability of satellite communications. 
LEO Satellites
▷
Geostationary satellites aren’t the only type of communications satellite. 
A relatively recent alternative is to use a constellation of LEO satellites, 
which are less expensive to launch, require less power for signal 
transmission, and are much less susceptible to the transmission delays 
associated with GEO satellites. 
▷
However, these systems require far more satellites to provide adequate 
coverage of the Earth’s surface. And because LEO satellites move at

## PDF page 28

219
Everyday Engineering: Understanding the Marvels of Daily Life
such high speeds, transmissions are constantly being handed off from 
one satellite to the next.
▷
In recent years, one of the greatest impacts of satellite technology on 
our everyday lives has been the advent of highly accurate satellite-
based navigation through the global positioning system (GPS), which 
uses a constellation of 32 satellites in medium earth orbit, ﬂying at an 
altitude of 12,600 miles, with a corresponding orbital period of 12 hours. 
These satellites move in multiple orbital planes, such that any point on 
the ground theoretically has a line of sight to at least six satellites at 
any time.
▷
Each GPS satellite continuously transmits messages indicating the exact 
time of transmission and exact position of the satellite at the time of 
transmission. The GPS receiver in your car detects this signal and, using 
its own internal clock, calculates the time that was required for the signal 
to travel from the satellite to the receiver. 
▷
Because electromagnetic waves propagate at the speed of light, this 
time measurement must be extremely precise. However, no matter 
how precise it might be, this measurement can never be perfectly 
accurate, because the clock in your GPS receiver can never be perfectly 
synchronized with the clock in the satellite.
TERMS
altitude: In orbital mechanics, the distance from the surface of a planet to 
an orbit. The radius of an orbit is equal to the altitude plus the radius of the 
planet.
attitude: The orientation of a satellite, spacecraft, or other orbiting body in 
three-dimensional space.
apogee: The highest point in an elliptical orbit.
downlink: A radio signal transmitted by a satellite to Earth.

## PDF page 29

LECTURE 23—Satellites and Satellite Communications
220
focus: One of two points on which the geometric construction of an ellipse 
are based. 
footprint: A satellite antenna’s designated coverage area on the Earth’s 
surface.
geostationary orbit (GEO): A circular orbit with an altitude of 22,236 miles 
above the Earth’s surface. A satellite in a GEO orbits the Earth in exactly one 
sidereal day. 
global positioning system (GPS): A satellite-based system for navigation on 
the surface of the Earth.
low earth orbit (LEO): A circular orbit with an altitude between 100 and 1240 
miles above the Earth’s surface.
mission payload: The communications package in a communications 
satellite.
orbital period: The time required for one orbit.
orbital station: The longitude to which a satellite in a geostationary orbit is 
assigned.
perigee: The lowest point in an elliptical orbit.
reaction wheel: An electric-powered wheel that is used for attitude control 
in a satellite. 
repeater: In satellite communications, a device that receives an uplink, 
boosts the strength of the signal, shifts its frequency, and retransmits it 
back to Earth as a downlink. A repeater incorporates a receiver and multiple 
transponders.
sidereal day: The time required for the Earth to complete one full rotation 
with respect to a nonrotating frame of reference. A sidereal day is 23.93 
hours long.

## PDF page 30

221
Everyday Engineering: Understanding the Marvels of Daily Life
teleport: A ground-based communications port that provides customers 
with access to satellite communications. 
transponder: In satellite communications, a device that ﬁlters out a particular 
signal from an uplink, ampliﬁes that signal, shifts its frequency, and then 
retransmits it as a downlink. Multiple transponders are incorporated within 
the repeater of a satellite. 
uplink: A radio signal transmitted to a satellite. 
READING
Welti, Satellite Basics for Everyone.
QUESTIONS
1 
What are the key advantages and disadvantages of using the 
geostationary orbit for communications satellites?
2 
What is the importance of the elliptical orbit in placing communications 
satellites into geostationary orbit around the Earth?

## PDF page 31

222
LECTURE 24—Simple Machines around the House
Lecture
24
Simple Machines 
around the House
I
n this lecture, you will lean about the classical simple machines—a 
concept that originated with the ancient Greeks and is still useful for 
classifying and understanding mechanical devices today. Although the 
official number of simple machines has varied through the ages, most 
modern lists include the following six: the inclined plane, screw, wedge, 
lever, wheel and axle, and pulley. All of these devices have the same 
fundamental purpose: to change the magnitude or direction of a force.
The Inclined Plane
▷
The inclined plane, or ramp, allows us to lift an object using less force 
than that object’s weight. In the science of mechanics, forces are 
represented as vectors. A vector is a mathematical quantity that has 
both magnitude and direction. For the purpose of analysis, it’s often 
useful to resolve a vector into its perpendicular components. These 
20º
20º
weight
0º
20
20
2
perpendicular
component 
parallel component
parallel component
= 4 sin(20º) = 1.4 pounds
pulling
force
inclined plane

## PDF page 32

223
Everyday Engineering: Understanding the Marvels of Daily Life
two components—horizontal and vertical—are equivalent to the original 
force. We can calculate the magnitudes of these two components using 
trigonometry, or we can estimate the magnitudes quite accurately from 
a scale diagram.
▷
This magniﬁcation of effort is called mechanical advantage. But 
mechanical advantage always comes at a cost. With an inclined plane, 
to lift something with less force, you have to pull it through a greater 
distance. All of the simple machines achieve mechanical advantage by 
trading force for distance, in much the same way. 
The Screw
▷
The screw is used as a fastener in innumerable products and devices, 
but it’s also found in other interesting places, such as a corkscrew, an 
automobile jack, and even the rotating blades of a modern snowblower. 
In all cases, the purpose of the screw is to convert rotational motion into 
linear motion, or to convert a rotational force (which is called a moment) 
into a linear force, directed along the length of the screw. 
▷
A moment is the tendency of a force to cause rotation. Its magnitude is 
the force times the distance from the force to the center of rotation. 
▷
How does a screw change a moment into a linear force? First, it always 
requires two matched sets of threads: one moving and one stationary. 
With a nut and bolt, both sets of threads are manufactured. With a 
lag bolt, the bolt cuts the second set of threads into the wood as you 
drive it in. In either case, the bolt’s angled threads translate the applied 
moment into a larger longitudinal force. This force drives the lag bolt 
into the wood and clamps the nut and the bolt head tightly against the 
connected material.
▷
In this sense, a screw works much like an inclined plane that’s been 
formed into a cylindrical shape. In fact, wrapping an inclined plane 
around a shaft creates a screw.

## PDF page 33

LECTURE 24—Simple Machines around the House 
224
▷
Visualizing the threads of a screw as an inclined plane also helps us 
determine the mechanical advantage of the screw. If we visualize 
the screw as being rotated by a tangential force, moving around the 
circumference of the shaft, then the distance through which the force 
moves corresponds to the horizontal edge of the inclined plane. And 
the distance through which the screw moves corresponds to the vertical 
edge. Because mechanical advantage is always about trading force for 
distance, the theoretical magniﬁcation of force by the screw is equal to 
the ratio of those two lengths. 
▷
The magniﬁcation of force is “theoretical,” because the usable 
mechanical advantage of a screw is always substantially reduced by 
friction. All machines—simple and otherwise—are susceptible to this 
problem, but the screw’s performance is more dramatically affected 
by friction than most machines, because the longitudinal force on the 
shaft clamps the surfaces of the moving and stationary threads so tightly 
together. A metal screw typically loses more than 80% of its theoretical 
mechanical advantage to friction. 
▷
Yet this isn’t necessarily a bad thing. Thanks to friction, screws and bolts 
are said to be self-locking. Not all simple machines are self-locking. For 
example, levers often are not. 
The Wedge
▷
The third of our simple machines is the wedge. A simple example is a 
timber wedge, which is used for splitting wood. To understand how a 
wedge works, we’ll examine it with the device embedded in a log and 
subject to the downward force of a hammer. 
▷
Let’s isolate the wedge and identify all of the forces acting on it. The 
hammer is applying a large downward force, which augments the 
weight of the wedge. An important principle of mechanics tells us 
that this can’t possibly be the only force acting on the wedge. The

## PDF page 34

225
Everyday Engineering: Understanding the Marvels of Daily Life
principle of equilibrium is based on Newton’s ﬁrst law of motion, which 
says that an object at rest will remain at rest unless it’s acted on by an 
unbalanced force. 
▷
When the wedge isn’t moving, we can conclude that all of the forces 
acting on it must be in balance. Therefore, there must be other forces 
acting on the wedge to counterbalance the downward force. And the 
only places where these forces can possibly occur are at the contact 
surfaces between the wedge and the wood.
▷
Anytime two objects are in contact with each other, forces are 
developed at the point of contact. They’re called normal forces, 
because they always act perpendicular (or normal) to the contact 
surfaces. Normal forces always occur in pairs—equal in magnitude but 
opposite in direction—applied to the two objects. Thus, the normal 
forces associated with the wedge are directed upward and inward on 
the wedge and directed outward and downward on the wood. 
▷
This phenomenon is a manifestation of Newton’s third law: For every 
action, there’s an equal and opposite reaction.
▷
The two large normal forces generated by the wedge push the material 
apart and eventually cause it to split. 
The Lever
▷
Once again, let’s isolate the lever and identify all of the forces acting on 
it. Your hand applies a force on one end of the lever. On the opposite 
end, the bar is pulling upward on the nail; thus, according to Newton’s 
third law, the nail must be pulling downward on the bar. The principle of 
equilibrium says that all forces on the bar add to zero, so there must be a 
large upward force at the fulcrum, counterbalancing the two downward 
forces at the ends.

## PDF page 35

LECTURE 24—Simple Machines around the House 
226
▷
The principle of equilibrium also tells us that all moments acting on a 
stationary object must add to zero. The clockwise moment caused by 
your hand must be equal to the counterclockwise moment caused by the 
load. The lever magniﬁes your effort; that’s the mechanical advantage. 
▷
But here, once again, is the inherent trade-off common to all simple 
machines: In order to gain that mechanical advantage in force, you need 
to move your hand a greater distance. 
▷
Levers are everywhere. A ﬁshing pole is a lever for extracting a ﬁsh from 
water. Scissors and pliers each consist of two levers connected together 
at a common fulcrum. Different types of simple machines are often 
combined into a single device for enhanced effectiveness. 
The Wheel and Axle
▷
Once you understand the lever, you effectively understand the wheel 
and axle, too. In the context of simple machines, the term “wheel and 
axle” usually doesn’t refer to a rolling wheel but, rather, to a wheel with 
a ﬁxed axle. The classic example is a device called a windlass, which 
L1
L2
equilibrium:
F2
F1
mechanical advantage
fulcrum
F1L1 = F2L2
F2 =      F1
F
L2
L1
lever

## PDF page 36

227
Everyday Engineering: Understanding the Marvels of Daily Life
operates by converting a force applied to the wheel into a much larger 
force in the rope wrapped around the axle. The analogous modern 
household device is the reel you use to wind up your garden hose, but 
many other common devices work on the same principle. These include 
the steering wheel in your car, the knobs on appliances and faucets, and 
even the screwdriver. The wheel and axle is really nothing more than a 
rotating lever.
▷
In this system, the torque applied to the wheel is equal to the torque 
developed in the axle. But because the torque is equal to the force times 
the radius, the force at the axle must be larger than the force applied to 
the wheel—by a factor of the ratio of the wheel radius to the axle radius, 
which is the mechanical advantage. 
The Pulley
▷
The pulley is a device that, in its simplest form, only changes the 
direction of a force without magnifying it. A single pulley allows you to 
lift a certain amount of weight upward by pulling downward with the 
same amount of weight. There’s no mechanical advantage. 
equilibrium: 
F1r1 = F2r2
F2 =      F1
F
r2
r1
mechanical advantage
F2
F1
r1
r2
torque
  applied to 
    wheel
torque
  in axle
wheel and axle

## PDF page 37

LECTURE 24—Simple Machines around the House 
228
▷
But for a typical household example, such as the lifting apparatus on 
blinds, we’re more concerned with convenience than with the capacity 
to lift a heavy weight. In this application, lifting a heavy weight is the 
goal, but incorporating mechanical advantage would defeat the purpose 
of the machine.
▷
It is possible to rig a single pulley so that it does provide mechanical 
advantage. In the rigged arrangement, the pulley moves with the load 
rather than being ﬁxed, and the weight is supported by two legs of the 
lifting rope rather than just one. Therefore, the mechanical advantage 
is 2 to 1; we can lift 2 pounds with a 1-pound pull. However, as always, 
there’s a trade-off: In order to lift the weight a given distance, we need to 
pull twice the length of rope through the pulley. 
pulley

## PDF page 38

229
Everyday Engineering: Understanding the Marvels of Daily Life
TERMS
friction: A resisting force developed at the interface between two bodies. 
The friction force is oriented parallel to the contact surface in the direction 
that opposes motion.
fulcrum: The pivot on which a lever rotates.
inclined plane: A simple machine that allows one to lift an object using less 
force than the weight of the object.
lever: A simple machine that converts an applied force to a larger force 
through rotation about a fulcrum.
mechanical advantage: Magniﬁcation of effort by a mechanical device.
moment: The tendency of a force to cause rotation, expressed in units of 
force times distance.
Newton’s ﬁrst law: An object at rest (or in motion at constant velocity) will 
remain at rest (or in motion at constant velocity) unless it is acted on by an 
unbalanced force.
Newton’s third law: For every action, there is an equal and opposite 
reaction.
normal force: A force developed at the interface between two bodies. The 
normal force is always oriented perpendicular to the contact surface.
pulley: A simple machine that changes the direction of a rope or cable.
screw: A simple machine that converts rotational motion into linear motion 
or converts a moment into a linear force directed along the length of the 
screw.

## PDF page 39

LECTURE 24—Simple Machines around the House 
230
wedge: A simple machine that converts a longitudinal force to two large 
lateral forces. 
wheel and axle: A simple machine that converts an applied force to a larger 
force through rotation.
READING
Riley, Sturges, and Morris, Statics and Mechanics of Materials.
QUESTIONS
1 
Identify the simple machines incorporated into the following common 
tools: hammer, shovel, chisel, screwdriver, wire cutter, can opener, 
clamp.
2 
Identify the simple machines incorporated into the following parts of an 
automobile: steering wheel, windshield wiper, radio knob, hand brake.

## PDF page 40

231
Everyday Engineering: Understanding the Marvels of Daily Life
Lecture
25
 
User-Centered Design
I
n this lecture, you will explore the design of everyday things—a 
subject that draws on the broader ﬁelds of human factors engineering, 
ergonomics, and engineering psychology. This lecture will extensively 
draw on the work of Dr. Don Norman, an engineer and cognitive 
psychologist who pioneered the ﬁeld of user-centered design and has 
written several well-regarded books on the subject. The focus will be 
on faucets because they provide particularly clear illustrations of basic 
design principles in a context that’s familiar to all of us.
The Water Faucet
▷
The water faucet is a very common everyday technology that allows us 
to experience good and bad design many times a day. When we use a 
faucet, we expect it to perform two speciﬁc functions: controlling the 
water temperature and controlling the rate of ﬂow. 
▷
A very common faucet design features two knobs: one for hot water and 
one for cold water. When we operate this device, it usually responds as 
we expect, as long as it’s been installed consistent with the unofficial 
worldwide convention of placing the hot-water control on the left and 
the cold-water control on the right. Unfortunately, this convention is 
sometimes ignored, and when that happens, we often operate the 
knobs incorrectly, no matter how well marked they might be. 
▷
Another common convention is that rotating a knob to control ﬂow 
should be analogous to turning a bolt. Clockwise rotation tightens a 
bolt and thus should reduce ﬂow; counterclockwise rotation loosens 
a bolt and thus should increase ﬂow. The valves in your plumbing 
system operate this way, and the convention makes sense, because 
many such devices actually do use a screw to open and close an 
internal stopper.

## PDF page 41

▷
The problem is that some manufacturers disagree with this convention. 
They propose an alternate paradigm: that controls intended for two 
hands should reﬂect the symmetry of the human body and thus should 
operate as mirror images. When this mirror-image paradigm is applied to 
a faucet with two knobs, three distinct problems arise.
o We’re so conditioned to the traditional convention that when we 
encounter this alternative convention, we’ll invariably turn one knob 
or the other in the wrong direction on the ﬁrst attempt. 
o Even if we’re expecting the mirror-image paradigm, there’s no clear 
convention for which direction is on and which is off, so we’ll still get 
it wrong on the ﬁrst attempt about half the time.
o A design that’s optimized for two hands breaks down entirely when 
we operate it with one hand. 
▷
Applying the mirror-image paradigm to faucet knobs is unequivocally 
bad design, particularly because the inherent ﬂaws in this paradigm can 
be corrected so easily. Some faucets are able to use the mirror-image 
paradigm but with a clear mode of operation, thanks to the simple 
substitution of handles for knobs. 
mirror-image faucet

## PDF page 42

233
Everyday Engineering: Understanding the Marvels of Daily Life
▷
When the faucet is shut off, the handles are both pointed outward—a 
clear signal that the mirror-image paradigm is being used. It’s also clear 
that both handles must be rotated forward to turn the water on, because 
there isn’t enough clearance behind them to allow rearward rotation. 
Furthermore, the shape of the handles sends a subtle message that they 
are to be grasped and pulled, further reinforcing our intuition about how 
they should work. 
▷
Another advantage of handles is that with the water running, the position 
of the handles provides a visual indicator of the state of the system. A 
faucet handle is so effective at communicating how it’s supposed to be 
operated that it even works when it’s misused. 
▷
These examples illustrate three important points about design for 
usability.
o The differences between poor design and good design can be 
quite subtle, but the effects are often dramatic. 
o Solely by virtue of their shape, size, and placement, physical 
objects send us subtle messages about how they can be or should 
be used. These messages are called affordances, and high-quality 
design invariably takes advantage of affordances to improve the 
interactions between technological devices and people. 
o Physical limitations or constraints also can communicate how a 
device should or shouldn’t be used. 
▷
Its effectiveness notwithstanding, mirror-image handles aren’t perfect. 
The two controls on the faucet don’t directly address either of the two 
functions we expect of a faucet: control of temperature and control of 
ﬂow rate. 
▷
To achieve either function, we usually have to operate both controls 
simultaneously. Controlling the temperature is particularly problematic, 
because the only way to test whether we’ve achieved the correct 
mixture of hot and cold is to place a hand into the stream of water, even

## PDF page 43

LECTURE 25—User-Centered Design 
234
as we need both hands to make the adjustments. Moreover, once we 
get the temperature right, increasing or decreasing the ﬂow rate without 
inadvertently changing the temperature is nearly impossible.
 
▷
Some faucets attempt to address these issues by providing a single 
handle to control both functions. The handle moves both side to side, 
for temperature control, and front to back, for ﬂow-rate control. In the 
side-to-side direction, left corresponds to hot and right corresponds to 
cold. But the ﬂow-rate control is more problematic, because it’s not clear 
which direction should correspond to greater ﬂow and which should 
correspond to less ﬂow. 
▷
With some single-handle faucets, we pull the handle toward us to turn 
the water on, and this makes sense, because downward movement of 
the handle corresponds logically to the downward ﬂow of water. But 
with other models, we lift up to turn on the water—and this makes sense, 
too, because we tend to associate “up” with “on” and “down” with “off.” 
This is a mapping problem: The association between a control and its 
associated action is ambiguous. 
▷
Effective designs address this ambiguity with affordances and 
constraints. On some faucets, the handle is nearly horizontal and 
relatively close to the spout when the water isn’t running. There isn’t 
enough room to push it downward, so it’s fairly obvious that we need to 
lift up to turn on the water. 
▷
A well-designed single-handle faucet is functionally superior to any 
faucet that uses separate controls for hot and cold water, because the 
conﬁguration aligns more closely with the functions we expect from this 
device. The single-handle design also has a much-improved feedback 
mechanism: We can operate the control with one hand and feel the 
temperature of the water with the other. 
▷
But it’s still not perfect, because the merging of two functions 
into a single control often makes it difficult to perform one function 
independently of the other. And the whole system falls apart in

## PDF page 44

235
Everyday Engineering: Understanding the Marvels of Daily Life
cases where the spout can rotate from side to side—and, thus, it no 
longer provides a point of reference for the middle of the handle’s 
temperature range.
▷
One way to avoid problems associated with controlling two functions 
simultaneously is to eliminate one function entirely. There are two 
categories of faucets designed to do just that. The ﬁrst, typically found in 
public restrooms, uses a ﬁxed temperature and allows only the ﬂow rate 
to be controlled. The second, common in hotel showers and recently 
in residential construction, uses a ﬁxed ﬂow rate and allows only the 
temperature to be controlled. Both systems are typically used to limit 
water consumption; they are not designed for usability.
▷
Hands-free faucets, soap dispensers, and paper-towel dispensers 
can be maddeningly user-unfriendly. The ﬁrst challenge is simply 
recognizing that the device is, indeed, hands-free. The most common 
design ﬂaw in hands-free devices is that they lack clear indicators of 
where the proximity sensor is and how we should interact with it. 
Five Principles of Design
 
▷
Don Norman has formulated ﬁve principles of design. All ﬁve rules 
reﬂect the importance of discoverability: a set of characteristics 
that communicate what actions are possible and how they’re to be 
performed. Designers achieve discoverability through thoughtful 
incorporation of affordances, signiﬁers, mapping, constraints, and 
feedback into their designs.
▷
An affordance is a message conveyed by the physical conﬁguration 
or placement of an object about how people can interact with it. An 
affordance is both a physical property and a perception by an individual 
human, so discerning affordances can be somewhat subjective and 
culture dependent. Nonetheless, many affordances are nearly universal. 
Knobs afford turning and pulling, handles afford pulling, and ﬂat plates 
and crash bars afford pushing.

## PDF page 45

LECTURE 25—User-Centered Design 
236
▷
The word “push” on a door is a signiﬁer, which is an explicit message 
about how an object is to be used. Too often we see signiﬁers that are 
needed to compensate for the designer’s failure to use affordances 
effectively. But signiﬁers are far more effective when they’re used to 
augment or enhance natural affordances to improve understandability.
▷
Mapping is the relationship between controls and the actions 
they control. The best mappings are natural mappings, which take 
advantage of physical, spatial, or logical analogies—for example, 
moving a control upward to raise the level of illumination or moving 
a control forward to initiate forward motion. Natural mappings almost 
always lead to understanding, while poor mappings usually lead to 
frustration and error. 
▷
Constraints are physical limitations that communicate how a device 
can or can’t be used. The three-prong plug is a superb example. It’s 
physically impossible to insert it into a wall socket in any orientation 
other than the correct one. 
▷
Our interactions with technology are greatly facilitated by responsive, 
meaningful feedback. When you press an elevator call button and it 
lights up, you’re satisﬁed that an elevator is on the way. Feedback 
promotes the effective use of technology; lack of feedback often 
discourages it.
TERMS
affordance: In user-centered design, a message conveyed by the physical 
conﬁguration or placement of an object about how people can interact 
with it.
constraint: In user-centered design, a physical limitation that communicates 
how a device can or cannot be used.
discoverability: In user-centered design, a set of characteristics that 
communicates what actions are possible and how they’re to be performed.

## PDF page 46

237
Everyday Engineering: Understanding the Marvels of Daily Life
Designers achieve discoverability through incorporation of affordances, 
signiﬁers, mapping, constraints, and feedback into their designs.
feedback: In user-centered design, responsive information indicating that 
the user’s interaction with the object or device was or was not correct.
mapping: In user-centered design, the relationship between controls and 
the actions they control.
signiﬁer: In user-centered design, an explicit message about how an object 
is to be used.
READING
Norman, The Design of Everyday Things. 
QUESTIONS
1 
Apply Norman’s principles of discoverability—affordances, signiﬁers, 
mapping, constraints, and feedback—to evaluate the basic controls 
of your automobile: steering wheel, shift lever, turn signal, windshield 
wiper and washer switches, headlight switch, overhead light switches, 
heating and air-conditioning controls, door handles, and door locks.
2 
Refrigerator-freezers typically use two separate temperature controls: 
one for the refrigerator and one for the freezer. However, in most 
cases, the system has only one thermostat, located in the freezer. The 
fresh-food area is cooled indirectly, by air circulated from the freezer 
through a controllable gate. Thus, the freezer control regulates the 
freezer temperature directly, by controlling the thermostat, and the 
second control regulates the temperature of the fresh-food area 
indirectly, by controlling the gate. Why is this design problematic from 
the perspective of user-centered design? What errors is the user likely 
to make because of this control system conﬁguration?

## PDF page 47

238
LECTURE 26—The Internal Combustion Engine
Lecture
26
The Internal  
Combustion Engine
T
he next four lectures will depart from your home’s living space 
and enter your garage to explore the major technological 
systems that constitute your automobile. In this lecture, you 
will examine the technological system that has been the 
foundation of automotive engineering since its inception: the internal 
combustion engine. In the following two lectures, you will learn about 
the automobile’s other major engineered components: the drivetrain, 
suspension, steering, and braking systems. These components are 
beautifully integrated elements of an elaborate system of systems that 
has been continuously updated and reﬁned for more than a century.
The Internal Combustion Engine
▷
The internal combustion engine is a machine that converts the chemical 
energy in a hydrocarbon fuel into the mechanical energy of a rotating 
shaft. There are two basic types: Spark-ignition engines generally run 
on gasoline, while compression-ignition engines run on diesel fuel. 
▷
At the heart of both systems is a chemical reaction involving the 
combustion of a hydrocarbon fuel. A hydrocarbon molecule is a chain 
of carbon and hydrogen atoms. Gasoline is composed of more than 100 
chemical compounds. A typical example is the hydrocarbon octane, 
which has 8 carbon and 18 hydrogen atoms. 
▷
In a spark-ignition engine, octane combines with oxygen from the air to 
produce carbon dioxide and water. This chemical reaction is exothermic, 
2C8H18 + 25O2 ĺ 16CO2 + 18H2O + energy
benzene + oxygen ĺ carbon dioxide + water + energy

## PDF page 48

239
Everyday Engineering: Understanding the Marvels of Daily Life
meaning that it also produces 
energy, and it’s this energy that 
ultimately propels your car. 
▷
The combustion reaction takes 
place within cylindrical cavities 
that 
have 
been 
machined 
into a solid block of iron or 
aluminum, called the engine 
block. 
These 
cavities 
are 
called cylinders, which are just 
large enough to accommodate 
metal pistons sliding up and 
down within them. Near the 
top of each piston are several 
grooves, which hold metal 
rings that provide a tight seal 
between the piston and the 
cylinder walls. 
▷
Pistons are hollow and open on the bottom to facilitate their pinned 
attachment to connecting rods, which link each cylinder to the 
crankshaft. The crankshaft is mounted within the bottom of the block, 
in an enclosure is called the crankcase. When the engine is assembled, 
the crankcase is closed off on the underside by the oil pan. 
▷
The up-and-down (or reciprocating) motion of the pistons is translated 
by the connecting rods into rotational motion of the crankshaft, which 
then delivers mechanical power to the vehicle’s drivetrain. 
▷
The distance each piston moves within its cylinder is called the stroke, 
which extends between the position called the top dead center and the 
position called the bottom dead center. When the engine is running at 
normal operating speeds, the cylinders are cycling up and down many 
thousands of times per minute, and because the mass of each cylinder 
must be accelerated from a dead stop at the start of each stroke, the 
piston

## PDF page 49

LECTURE 26—The Internal Combustion Engine 
240
engine’s efficiency is enhanced by keeping the cylinders as light as 
possible. That’s why they’re hollow.
▷
Each cylinder is equipped with an intake valve, an exhaust valve, and a 
spark plug, all of which are mounted within a heavy metal lid called the 
cylinder head. The two valves are used to close off intake and exhaust 
ports, which are cast directly into the head. 
▷
The cylinder, piston, connecting rod, crankshaft, valves, ports, and spark 
plug are the components of the engine that are directly involved in the 
process of producing mechanical power. 
▷
Most automobile engines operate on a four-stroke cycle, meaning that 
each piston moves through a sequence of four different strokes, each 
with a speciﬁc purpose. This four-stroke sequence is then repeated over 
and over again, for as long as the engine is running. 
upside-down engine block

## PDF page 50

241
Everyday Engineering: Understanding the Marvels of Daily Life
▷
For an engine with a simple carburetor, the ﬁrst of the four strokes is 
the induction stroke, during which the piston moves downward in its 
cylinder, and the intake valve opens. A mixture of fuel and air is drawn 
from the carburetor through the intake port and into the cylinder, and 
then the valve closes. 
▷
During the compression stroke, the cylinder moves back upward. Both 
valves remain closed, so the fuel-air mixture is compressed, and its 
temperature increases simultaneously. Just before the cylinder reaches 
top dead center, a pulse of high voltage is sent to the spark plug, causing 
an electrical arc to jump the gap between the two electrodes. 
▷
Within the cylinder, this electric arc ignites the compressed fuel-air 
mixture in the cylinder, initiating the combustion reaction. The resulting 
heat causes a very rapid increase in pressure, which drives the cylinder 
back downward. This is the power stroke. 
▷
During the exhaust stroke, the exhaust valve opens, and the piston 
moves back upward, expelling the cylinder’s contents into the vehicle’s 
exhaust system. These contents include the two by-products of the 
combustion reaction—water and carbon dioxide—plus a lot of nitrogen, 
a major constituent of the air originally introduced into the cylinder. The 
exhaust also includes small amounts of pollutants, such as unburned 
fuel, carbon monoxide, nitrogen oxides, and soot. 
▷
In the four-stroke cycle, each stroke corresponds to a half rotation of 
the crankshaft, but power is produced during only one stroke. What 
keeps the piston moving up and down during the other three strokes? 
The answer is the other pistons. This is the principal reason why most 
automobile engines have four or more cylinders. The four-stroke cycles 
of these cylinders are staggered, such that each has its power stroke at 
a different time. 
▷
The answers to the following questions are provided by the seven 
subsystems of an internal combustion system: valve train and the fuel, 
electrical, ignition, exhaust, cooling, and lubrication systems. 
o How are the valves opened and closed with such precision?

## PDF page 51

LECTURE 26—The Internal Combustion Engine 
242
o How is the correct fuel-air mixture introduced into the cylinder 
during the induction stroke?
o How does the spark plug ﬁre at just the right moment to initiate the 
power stroke?
o How are all of the combustion products removed from the 
automobile, and how are the fumes made safe enough to be 
released into the atmosphere?
o How is the heat from thousands of explosions per minute dissipated 
from the engine block?
o How is the sound from thousands of explosions per minute 
controlled?
o How are all those moving parts lubricated, to keep them working 
freely and to prevent excessive wear?
▷
Every one of these subsystems must operate in perfect synchronization, 
or the engine won’t run.
Fuel Injection
 
▷
Until the 1980s, most spark-ignition engines used a carburetor to achieve 
the correct fuel-air mixture to support combustion in the cylinders. In a 
carbureted engine, outside air is drawn through an air ﬁlter into the body 
of the carburetor, which has a narrow throat at its center. 
▷
Bernoulli’s principle tells us that when air ﬂows through this throat, called 
a venturi, its speed increases and its pressure decreases. At the point of 
lowest pressure, a small tube is connected to a fuel reservoir, called the 
ﬂoat chamber. Because of the low pressure in the venturi, a calibrated 
stream of fuel is sucked from the ﬂoat chamber into the airstream.

## PDF page 52

243
Everyday Engineering: Understanding the Marvels of Daily Life
▷
Below the throat is a rotating gate, called the throttle valve, which is 
mechanically connected to the driver’s accelerator pedal. When the 
pedal is depressed, the throttle valve opens, and the ﬂow of fuel and 
air to the engine is increased. The fuel-air mixture passes from the 
carburetor to an intake manifold, which divides the ﬂow equally among 
all the cylinders.
▷
Carburetors haven’t been used in automobiles since 1990, but they’re 
worth knowing about because you’re still likely to ﬁnd one on your lawn 
mower or snowblower. But for today’s automotive fuel systems, the 
name of the game is fuel injection, which provides more power, better 
fuel economy, and better emission control. 
air
fuel
air filter
choke valve
venturi
throttle valve
float chamber
jet
float
float arm
float valve
carbureted engine

## PDF page 53

LECTURE 26—The Internal Combustion Engine 
244
 
▷
In the most common form, called multi-
port injection, fuel is supplied by devices 
called fuel injectors—one per cylinder—
which spray fuel into each intake port, just 
above the valve. The car’s fuel pump supplies 
pressurized fuel to each injector, which squirts a 
controlled quantity of fuel through a tiny nozzle 
in response to commands from the vehicle’s 
computer, the engine control unit (ECU). The ECU 
monitors the throttle position and the amount of 
oxygen in the exhaust to determine just the right 
amount of fuel to deliver at any given time. 
▷
Because multi-port injection supplies fuel upstream of the intake valve, 
the operation of the four-stroke cycle in a multi-port-injected engine 
is essentially identical to that of a carbureted engine. However, some 
high-performance gasoline engines, and most diesel engines, use 
direct injection of fuel—right into the cylinder. In these engines, the 
induction stroke draws in only air, and the fuel isn’t injected until near 
the end of the compression stroke. This allows the fuel to be injected 
at higher pressure, resulting in a ﬁner mist that greatly improves the 
combustion process.
Compression Ignition
▷
The compression-ignition (or diesel) engine works essentially the same 
way as the spark-ignition engine, except that it has no spark plugs and 
relies, instead, on spontaneous combustion of the fuel-air mixture at 
very high pressure. 
▷
Thus, in a diesel, the induction stroke draws in only air; the compression 
stroke achieves signiﬁcantly higher pressure and temperature than 
would be the case in a spark-ignition engine; fuel is injected directly 
into the cylinder near top dead center; and combustion occurs 
spontaneously, without an externally supplied spark, as soon as the fuel 
is injected.
fuel
injector

## PDF page 54

245
Everyday Engineering: Understanding the Marvels of Daily Life
▷
In general, diesel engines provide more power and better fuel economy 
than the equivalent spark-ignition engine. However, because they 
operate at higher pressure, they must be signiﬁcantly heavier, so they’re 
usually used for larger vehicles, such as trucks and locomotives.
TERMS
Bernoulli’s principle: When the speed of a moving ﬂuid increases, its 
pressure decreases, and vice versa.
connecting rod: In an automobile engine, a link that connects a piston to the 
crankshaft.
crankcase: In an automobile engine, an enclosure at the bottom of the 
engine block that houses the crankshaft.
crankshaft: In an automobile engine, a shaft that converts the reciprocating 
motion of a piston into rotary motion for transmission of power to the drive 
shaft.
cylinder: In an automobile engine, a cylindrical cavity in the engine block 
that contains a piston.
cylinder head: In an automobile engine, the heavy metal lid that bolts onto 
the top of the engine block and covers the cylinders.
engine block: In an automobile engine, the solid block of iron or aluminum 
that incorporates the cylinders.
four-stroke cycle: The process by which an internal combustion engine 
produces mechanical power though a series of four piston strokes: intake, 
compression, power, and exhaust.
piston: In an automobile engine, a cylindrical element is driven in 
reciprocating motion to produce mechanical power.

## PDF page 55

LECTURE 26—The Internal Combustion Engine 
246
rings: In an automobile engine, metal rings mounted near the top of a piston 
to provide a tight seal between the piston and its associated cylinder.
stroke: In an automobile engine, the distance a piston moves within its 
cylinder.
READINGS
Department of the Army, Technical Manual 9-8000.
Gillespie, Fundamentals of Vehicle Dynamics.
QUESTIONS
1 
In an internal combustion engine, how is the reciprocal motion of the 
pistons translated into rotary motion of the drive shaft?
2 
In the four-stroke cycle, power is produced in only one of the four piston 
strokes. What propels the piston through the intake, compression, and 
exhaust strokes?

## PDF page 56

247
Everyday Engineering: Understanding the Marvels of Daily Life
Lecture
27
Torque, Power, 
and Transmission
W
elcome back to the world of automotive engineering. The 
principal purpose for the next two lectures is to follow 
the transmission of mechanical power from the engine’s 
spinning crankshaft to the vehicle’s drive wheels. This 
function is performed by a system called the drivetrain, consisting of 
the ﬂywheel, clutch, transmission, driveshaft, differential, and two drive 
axles. In this lecture, you will trace the transmission of engine power 
from the crankshaft, through the clutch and the transmission gearbox, to 
the driveshaft. 
Torque and Power
▷
The four-stroke cycle of the internal combustion engine can be modeled 
as a thermodynamic cycle, called the Otto cycle, and plotted as a graph 
of pressure versus volume. 
▷
Internal combustion is, by nature, not a true thermodynamic cycle—
in the sense that vapor-compression refrigeration and steam power 
generation are true thermodynamic cycles. In both of the latter cases, 
there’s a working ﬂuid—either refrigerant or steam—that circulates 
continuously through a closed loop. In both cases, the ﬂuid changes 
state (between liquid and gas), but the ﬂuid itself doesn’t change in 
quantity or chemical composition. 
▷
In contrast, during the Otto cycle, the working ﬂuid—a mixture of air and 
fuel—is drawn into the cylinder in discrete batches and then expelled, 
and its chemical composition changes over the course of each cycle, 
through the combustion reaction. For this reason, the Otto cycle can 
only approximate the behavior of an actual internal combustion engine.

## PDF page 57

LECTURE 27—Torque, Power, and Transmission 
248
▷
In modern automotive engineering practice, quantitative analyses of 
internal combustion engines are generally conducted with complex 
computer simulations; nonetheless, the Otto cycle still holds great value 
for qualitative analyses of engine performance.
▷
This fundamental difference between the internal combustion cycle and 
true thermodynamic cycles is also important because it’s the basis for 
the name of the internal combustion engine—a system characterized 
by combustion occurring within the working ﬂuid. The coal-ﬁred steam 
power plant is classiﬁed as an external combustion engine, because the 
combustion of coal to supply heat for the boiler occurs entirely external 
to the working ﬂuid.
3
1
4
2
volume
net work
pressure
the Otto cycle
 
▷
When the Otto cycle is plotted as a graph of pressure versus volume, the 
area enclosed within the cycle is mathematically equal to the cycle’s net 
mechanical work output. We can use this relationship to determine the 
engine’s most important performance characteristics: torque and power. 
▷
Knowing that the area within the Otto cycle represents the work of one 
cylinder, we can determine the total work output of the engine by simply 
multiplying the area enclosed within the Otto cycle diagram by the

## PDF page 58

249
Everyday Engineering: Understanding the Marvels of Daily Life
number of cylinders. The principle of conservation of energy tells us that 
the work done by the reciprocating motion of the pistons must be equal 
to the work done by the rotational motion of the crankshaft (minus any 
friction losses, of course). And work done by a rotating shaft is equal to 
its torque times the angle of rotation. 
▷
Torque is the tendency of a force to cause rotation. When you pedal 
your bicycle, your foot applies a downward force to the pedal, and that 
force applies torque to the pedal shaft in exactly the same way that a 
reciprocating piston applies torque to a crankshaft.
3
1
4
2
volume
net work
pressure
areaOtto = workcylinder
workengine = n × workcylinder
(n = number of cylinders)
workengine = workcrankshaft
= torque × angle of rotation 
= torque × 4
4
4
n × areaOtto × rotational speed
power =
power = torque × rotational speed (radians per second or revolutions per minute/RPM) 
4
4
n × workcylinder
torque =
=
4
=
4
workengine
torque =
4
4
n × areaOtto
determining torque and power from the Otto cycle

## PDF page 59

LECTURE 27—Torque, Power, and Transmission 
250
▷
The angle of rotation must be two full turns of the crankshaft (720°), 
because each four-stroke cycle rotates the shaft through two full turns. 
But for mathematical consistency, we must express this angle in terms of 
radians, not degrees. One full 360° rotation corresponds to 2π radians, 
so the angle of rotation for the cycle is 4π.
▷
With just a bit of algebra, we can express the engine’s torque as a simple 
function of the area enclosed within the Otto cycle diagram: the number 
of cylinders times the area divided by 4π. 
 
▷
Furthermore, the engine’s net power output is simply equal to torque 
times rotational speed, where rotational speed is expressed in radians 
per second—or, with an appropriate unit conversion, as revolutions per 
minute (rpm). Therefore, power, too, is a function of the area enclosed 
within the Otto cycle diagram. 
▷
If we multiply the displacement of one cylinder by the number of 
cylinders in the engine, we get the total displacement of the engine, a 
number that’s common in automotive speciﬁcations. As the Otto cycle 
graph suggests, larger displacement corresponds to larger enclosed 
area, which means more torque and more power. 
3
1
4
2
volume
net work
pressure
effect of increasing 
cylinder size

## PDF page 60

251
Everyday Engineering: Understanding the Marvels of Daily Life
 
▷
Larger displacement can be achieved either by using more cylinders of 
a given size or by increasing the size of the cylinders. Increasing the 
cylinder size produces a theoretical increase in both torque and power 
that’s directly proportional to the increase in the volume of the cylinder. 
▷
Another way to increase torque and power is to increase the engine’s 
compression ratio. To increase the compression ratio without changing 
the cylinder size, we would increase the length of the piston stroke, such 
that the air in the cylinder is compressed into a smaller space at top 
dead center. Increasing the compression ratio causes the area enclosed 
within the Otto cycle diagram to become both wider and taller, resulting 
in increased torque and power. 
▷
Unlike the strategy of simply making the cylinders larger, increasing 
the compression ratio also improves the engine’s efficiency, meaning 
that a larger proportion of the fuel’s chemical energy is converted to 
mechanical energy. That means better gas mileage and lower emissions. 
But there’s a limit to the effectiveness of this strategy.
3
1
4
2
V2
V1
volume
net work
pressure
effect of increasing 
compression ratio

## PDF page 61

LECTURE 27—Torque, Power, and Transmission 
252
▷
Power is a function of the engine’s rotational speed, while torque is not. 
As rotational speed increases, power increases linearly, while torque 
remains constant. It’s too bad that real engines don’t conform to this 
theoretical ideal, because if they did, we could just increase power 
indeﬁnitely by simply increasing engine speed. 
 
▷
In practice, the real-world torque curve for a typical automobile engine 
remains relatively ﬂat through the middle range of engine speeds from 
about 2000 to 4000 rpm but drops off sharply at lower and higher 
speeds. On the high end, this deviation from the ideal is the inevitable 
result of mechanical friction, as well as the air resistance associated 
with the intake and exhaust ﬂows. On the low end, the loss of torque 
is caused primarily by convective heat loss through the cylinder walls 
during the compression stroke. These losses cause reduced pressure 
in the cylinder, and—as the Otto cycle diagram tells us—lower pressure 
translates into lower torque. 
torque
400
300
200
100
0
0
2000
4000
6000
8000
power
400
300
200
100
0
torque
(pound-feet)
power
(horsepower)
rotational speed
(RPM)
ideal torque and power curves

## PDF page 62

253
Everyday Engineering: Understanding the Marvels of Daily Life
 
▷
Power = (torque) × (rotational speed), so the change in the torque curve 
from ideal to real world causes a similar change in the power curve. 
Power still increases with rotational speed, but only to a point, after 
which it drops off sharply. Beyond this point is the speed beyond which 
the engine is likely to self-destruct. At the low end, both the torque 
and power curves stop at around 800 rpm, because most internal 
combustion engines simply won’t run at speeds much lower than this. 
▷
These performance curves for a typical engine vividly illustrate the 
fundamental challenge associated with the design of the automotive 
drivetrain. When your car accelerates from a standstill to highway 
speed, its wheels accelerate through a range of speeds from zero to 
somewhat less than 1000 rpm. Through this entire range of vehicle 
performance, the engine should operate in the range from 800 to 
6000 rpm, roughly 6 times higher. To translate high engine speed to 
low wheel speed, some sort of gearing is required. This gearing is the 
responsibility of the transmission.
torque
400
300
200
100
0
0
2000
4000
6000
8000
redline
power
400
300
200
100
0
torque
(pound-feet)
power
(horsepower)
rotational speed
(RPM)
power = torque × rotational speed
real-world torque and power curves

## PDF page 63

LECTURE 27—Torque, Power, and Transmission 
254
Gears and Transmission
 
▷
Gears are rotating disks with regularly spaced teeth that allow one gear 
to turn the other without slipping. Even though the gears might be of 
different sizes, the teeth are all the same size to ensure that they mesh 
properly as the gears turn. 
▷
One purpose of gearing is to change the rotational speed of a shaft. 
Another is to change torque. At the point of contact where the gears 
mesh, each gear exerts a tangential force on the other. Based on 
Newton’s third law—for every action, there’s an equal and opposite 
reaction—we know that these forces are equal in magnitude. 
▷
Gear sets of different sizes provide mechanical advantage—just like 
simple machines—and for gears, the mechanical advantage is equal to 
the gear ratio. Just as simple machines trade force for distance, these 
gears trade torque for rotation. Larger gears produce more torque but 
rotate more slowly; smaller ones are faster but produce less torque.
▷
There is no one-size-ﬁts-all gear ratio that will provide adequate 
performance and fuel economy across a normal range of vehicle 
speeds. And that’s why all automotive transmissions provide multiple 
gear ratios—which we know as ﬁrst gear, second gear, third gear, and 
so on.
▷
The purpose of a transmission, then, is to keep the engine within its most 
efficient range of operation while providing adequate torque across the 
full range of vehicle speeds. This purpose is accomplished through a 
gearbox that provides multiple pairings of gears, each with different 
gear ratios. In ﬁrst gear, a small driving gear turns a signiﬁcantly larger 
driven gear, resulting in substantially increased torque and decreased 
speed. And successively higher gears provide for increased speed, at 
the expense of torque.

## PDF page 64

flywheel

## PDF page 65

▷
An internal combustion engine generates power through a succession 
of discrete impulses, each associated with the explosive combustion 
of fuel and air in one of the engine’s cylinders. With each of these 
explosions, downward movement of the associated piston applies an 
impulsive torque to the crankshaft. 
 
▷
To smooth out these discrete impulses, a heavy disk called the ﬂywheel 
is ﬁxed to the crankshaft. Flywheels have gear teeth on their outer rim 
because the teeth engage with the electric starter motor, which is used 
to start the engine. 
 
▷
Affixed to the rear of the ﬂywheel is the clutch assembly, which is used 
to disconnect the engine from the transmission on demand. The clutch 
is required for two reasons.
clutch assembly

## PDF page 66

257
Everyday Engineering: Understanding the Marvels of Daily Life
o An internal combustion engine is incapable of running at 
signiﬁcantly below its idle speed, typically around 800 rpm. Thus, 
when the vehicle is standing still, the engine must be disengaged 
from the drivetrain, or it will stall. 
o Because of the tremendous forces that are being transmitted 
through the gearbox whenever it’s in gear, the transmission must be 
physically disconnected from the engine to change gears.
TERMS
clutch: A device that is used to connect and disconnect a driving shaft from 
a driven shaft while one or both shafts are turning.
compression ratio: In an automobile engine, the ratio of the cylinder 
volumes, V2 to V1, where V1 is the volume at top dead center and V2 is the 
volume at bottom dead center. 
displacement: In an automobile engine, the volume swept by the piston as it 
moves from bottom dead center to top dead center.
ﬂywheel: In an automobile drivetrain, a heavy disk that provides for steady 
rotation of the crankshaft in response to repetitive impulsive torques applied 
by the pistons. 
gear ratio: The ratio of the numbers of teeth on two meshed gears. The gear 
ratio corresponds to the mechanical advantage of the gears.
Otto cycle: A thermodynamic cycle used to model the operation of an 
internal combustion engine.
reciprocating motion: Cyclic up-and-down or back-and-forth motion that is 
characteristic of a piston in a cylinder.

## PDF page 67

LECTURE 27—Torque, Power, and Transmission 
258
READINGS
Department of the Army, Technical Manual 9-8000.
Gillespie, Fundamentals of Vehicle Dynamics.
QUESTIONS
1 
Based on the Otto cycle, what are three ways to increase the power of 
an internal combustion engine?
2 
What is the purpose of a transmission? What is the purpose of a clutch?

## PDF page 68

259
Everyday Engineering: Understanding the Marvels of Daily Life
Lecture
28
 
The Drivetrain
W
elcome to the third lecture in a four-lecture series on 
automotive engineering. In the previous lecture, you 
followed the transmission of mechanical power—which 
is torque multiplied by rotational speed—from the engine 
crankshaft through the ﬂywheel-and-clutch assembly to the transmission 
gearbox in a front-engine rear-wheel-drive automobile. In this lecture, 
you will continue your journey rearward: from the gearbox, through the 
driveshaft, to the differential and drive wheels, where the rubber meets 
the road.
The Drivetrain
▷
The automotive driveshaft is normally a hollow tube made of steel or 
high-strength aluminum. Tubes are highly preferable to solid bars for 
two reasons: For a given amount of material, a tube resists torsion (or 
twisting) far more effectively, and the tube is also superior to the bar in 
bending. 
 
▷
Another important characteristic of the driveshaft is its connection to the 
transmission output shaft at one end and to the differential at the other. 
The axle shafts, which extend laterally outward from the differential, are 
effectively part of the vehicle’s suspension system. 
▷
In a leaf-spring suspension, when the vehicle is moving, the leaf springs 
can ﬂex quite a bit, causing the entire differential to move vertically, 
as well. Consequently, the driveshaft must be capable of changing 
its orientation without interrupting the transmission of power at a few 
thousand rpm. 
▷
This ﬂexibility is provided by universal joints, or U-joints, at both ends 
of the shaft. At the heart of a U-joint is a cross-shaped double axle, with 
each axle attached to one shaft by a hinge. This arrangement allows

## PDF page 69

LECTURE 28—The Drivetrain 
260
for rotation in two perpendicular directions. When one shaft rotates, 
the U-joint smoothly transmits power to the second shaft, even as the 
shaft’s angle of orientation continuously changes. 
▷
The differential is a mechanical device that performs three different 
functions simultaneously. It receives power from a single source—the 
driveshaft—divides it in half, and sends both halves to the perpendicular 
axle shafts; increases the gear ratio of the drivetrain by a factor of 
approximately 4 to 1; and allows the two drive wheels to rotate at 
different speeds when the vehicle is negotiating a turn. 
▷
How does the differential accommodate this signiﬁcant difference in 
rotational speed while continuing to deliver smooth power to both drive 
wheels?
differential

## PDF page 70

261
Everyday Engineering: Understanding the Marvels of Daily Life
 
▷
On the end of the vehicle’s driveshaft, a small gear called a pinion 
engages with a larger crown gear. The crown gear’s axis of rotation is 
perpendicular to the driveshaft. Through this mechanism, the differential 
achieves its ﬁrst purpose of dividing input power into two perpendicular 
axle shafts. 
▷
The pinion rotates about four times faster than the crown gear. This 
pair of gears, often called the ﬁnal drive, also achieves the differential’s 
second purpose of increasing the drivetrain’s gear ratio. 
▷
The differential’s third purpose is performed by a mechanism called a 
planetary gearset. Its principal components are two sun gears, each 
ﬁxed to one of the axle shafts; two planet gears, conﬁgured such that 
they can revolve around the sun gears; and a frame called the planet 
carrier, which holds the planet gears, is ﬁxed to the crown gear of the 
ﬁnal drive, and can rotate independent of the axle shafts. 
▷
When the vehicle is driving straight ahead, the entire planetary gearset 
is basically just along for the ride. The planet gears don’t rotate, and the 
sun gears and axles are spinning at the same rotational speed as the 
crown gear. But when the vehicle turns, the two wheels rotate at different 
speeds—and, as a result, the planet gears rotate to accommodate the 
different shaft speeds.
▷
The planetary gearset causes the average rotational speed of the 
two sun gears to always be equal to the rotational speed of the crown 
gear. Thus, the total power delivered to the two axle shafts doesn’t 
change, but the allocation of power does, with the faster shaft receiving 
proportionately more power. 
▷
At the ends of the two axle shafts are the ﬁnal components of 
the automotive drivetrain: the drive wheels. They’re also integral 
components of the suspension, steering, and braking systems.

## PDF page 71

LECTURE 28—The Drivetrain 
262
Front-Wheel Drive
▷
As opposed to the drivetrain of a front-engine, manual-transmission, 
rear-drive automobile, the two most popular alternative conﬁgurations 
are front-wheel drive and the automatic transmission.
 
▷
In the typical layout of the engine and drivetrain in a front-drive manual-
transmission car, the engine, ﬂywheel, clutch, and gearbox are all 
essentially identical to the conﬁguration of a rear-drive car, except that 
the entire unit is turned sideways. 
▷
The other major difference is that in front-wheel drive, the transmission 
and differential are integrated into a single unit, properly called a 
transaxle. And the output shaft of the gearbox drives the differential 
directly, with no driveshaft.
forward
engine
transaxle
clutch
flywheel
gearbox
helical gears
differential

## PDF page 72

263
Everyday Engineering: Understanding the Marvels of Daily Life
▷
Front-wheel drive has several signiﬁcant advantages over rear-wheel 
drive. Elimination of the driveshaft saves weight and thus improves fuel 
efficiency. The compact, transversely mounted engine-transaxle unit 
allows for a smaller engine compartment and a correspondingly larger 
passenger compartment. Space efficiency is further improved because 
the transmission, driveshaft, and differential can’t impinge on either the 
passenger compartment or cargo compartment. Placing the engine 
directly over the drive wheels also improves traction and steering 
stability, particularly on slippery roads. 
▷
Front-wheel drive does have its disadvantages, though. Anytime a 
vehicle accelerates, its weight shifts rearward. In a rear-drive car, this 
shift increases the traction of the drive wheels, which is why racing cars 
and other high-performance vehicles almost always use rear drive. In 
a front-drive car, this weight shift reduces the drive wheels’ traction 
and can cause the tires to slip—an effect that’s exacerbated if you’re 
accelerating up a hill. 
 
▷
Perhaps the most important disadvantage of front-wheel drive is that 
integrating power transmission and steering into a single axle increases 
mechanical complexity. For example, axle shafts must be connected to 
the drive wheel hubs through very sophisticated universal joints called 
constant-velocity joints, which provide steady transmission of power, 
even as the wheels pivot and move up and down.
▷
Still, the predominance of front-wheel drive in all but performance 
cars and large vehicles today suggests that the advantages of this 
conﬁguration signiﬁcantly outweigh the disadvantages in most 
circumstances.
Automatic Transmission
▷
The automatic transmission is a system that is fundamentally different 
from its manual counterpart and quite a bit more complex, too. An 
automatic transmission consists of three major components: a torque 
converter, a gear unit, and a hydraulic control unit.

## PDF page 73

LECTURE 28—The Drivetrain 
264
▷
The torque converter is a fascinating device that serves essentially 
the same function as the clutch in a manual transmission: It allows 
the engine to keep running when the vehicle comes to a stop, and it 
cushions abrupt changes in the relative speeds of the input and output 
shafts during gear changes. The difference, of course, is that it must 
perform these functions without human intervention. 
▷
The torque converter couples the engine to the transmission with a 
moving ﬂuid. The device is composed of three main components: the 
impeller, turbine, and stator. 
▷
At the heart of the gear unit is a planetary gearset. Similar to the gearset 
in the differential, it uses a central sun gear and two or more planet 
gears that can “revolve around the sun” on a rotating planet carrier. But 
unlike the differential gearset, this one has all gears rotating in the same 
plane, and it also includes an additional outer ring-shaped gear, called 
an annular gear. 
automatic transmission

## PDF page 74

265
Everyday Engineering: Understanding the Marvels of Daily Life
▷
This gearset has a fascinating characteristic that makes it quite useful 
for transmissions. The mechanism has three main components—the 
annular gear, sun gear, and planet carrier—and any two of these three 
can be used for input and output if the third one is locked or constrained. 
▷
The key feature of the planetary gearset is that all six possible 
conﬁgurations can be achieved simply by locking and unlocking 
components. Changes of conﬁguration can be made instantaneously, 
without the interruption of power input, and the gears remain in 
mesh continuously. 
▷
Taking advantage of this very powerful feature, one type of three-speed 
automatic transmission provides the four required gear ratios—three 
forward and one reverse—by linking two planetary gearsets together and 
then using a series of hydraulically operated clutches and brakes to lock 
and direct input power through different components of the two gearsets. 
▷
The other key components of this system are two clutches and two 
brake bands, all of which are hydraulically actuated. When the forward 
clutch is engaged, it connects the input shaft to the annular gear of 
the forward planetary gearset. When the drive-and-reverse clutch is 
engaged, it connects the input shaft to the common sun gear.
▷
The brake bands are steel straps that, when pulled tight by hydraulic 
actuators, lock certain components of the planetary gearsets. The 
forward band is used to lock the sun gear, and the rear one is used to 
lock the planet carrier of the reverse gearset. 
▷
The required gear ratios are achieved by using clutches and brakes to 
control which components of the planetary gearsets receive power and 
which are locked. In this regard, the modern trend has been to replace 
brake bands with clutches, because clutch engagement is generally 
faster and more precise. 
▷
In part because of the complexity of the hydraulic control unit, some state-
of-the-art transmissions have switched to electronic control systems that 
eliminate much, though certainly not all, of the hydraulic hardware.

## PDF page 75

LECTURE 28—The Drivetrain 
266
TERMS
annular gear: A ring-shaped spur gear with teeth oriented inward, typically 
used as a component of a planetary gearset.
brake band: In an automatic transmission, a steel strap that, when pulled 
tight by hydraulic actuators, locks certain components of a planetary 
gearset.
crown gear: A large gear with teeth oriented perpendicular to the plane of 
the gear. 
differential: A mechanical device that performs three different functions: 
allocating power from the driveshaft to two perpendicular axle shafts, 
increasing the gear ratio of the drivetrain, and allowing the two drive wheels 
to rotate at different speeds when the vehicle is negotiating a turn.
ﬁnal drive: In an automotive differential, the pinion and crown gears. 
hydraulic control unit: In an automatic transmission, a ﬂuid-powered 
computer that uses pressurized transmission ﬂuid moving through a series 
of valves to determine when each shift should occur and to execute the 
changes of gears.
input shaft: In an automobile drivetrain, a shaft that connects the engine to 
the transmission.
pinion: A small gear that is typically positioned on the end of a shaft.
planet carrier: In a planetary gearset, the ﬁxture on which one or more 
planet gears are mounted.
planetary gearset: An arrangement of one or more sun gears, each of 
which rotates on a ﬁxed shaft, and planet gears, which revolve around the 
sun gears.

## PDF page 76

267
Everyday Engineering: Understanding the Marvels of Daily Life
suspension: In an automobile, a mechanical system that supports the weight 
of the vehicle, provides road isolation, provides roadholding, and prevents 
excessive body roll.
torque converter: In an automatic transmission, a device that allows the 
engine to keep running when the vehicle comes to a stop and that cushions 
abrupt changes in the relative speeds of the input and output shafts during 
gear changes. The three main components of a torque converter are the 
impeller, turbine, and stator.
traction: The accelerating, braking, and turning forces generated at the 
interface between a vehicle tire and the surface on which it is rolling.
transaxle: An automotive transmission and differential integrated into a 
single unit.
universal joint: A mechanical connection between two shafts that allows the 
transmission of torque between shafts, even when one shaft is angled with 
respect to the other. 
READINGS
Department of the Army, Technical Manual 9-8000.
Gillespie, Fundamentals of Vehicle Dynamics.
QUESTIONS
1 
What are the three principal functions of a differential?
2 
Why might a standard automotive differential not function properly on 
an icy road surface? (Hint: The limited-slip differential is a technological 
solution to this problem.)

## PDF page 77

268
LECTURE 29—Suspension, Steering, and Braking
Lecture
29
Suspension, Steering,  
and Braking
Y
ou might have 400 cubic inches under the hood of your car, 
but all the automotive power in the world is useless if you can’t 
keep the vehicle between the white lines. This lecture will 
wrap up the four-lecture series on automotive engineering by 
examining the three systems that help you stay in control: suspension, 
steering, and braking. And the lecture will begin with a technology that’s 
vital to all three systems—your tires.
Tires
▷
The pneumatic tire is a composite structure made of multiple layers 
of fabric, called plies, often reinforced with steel belts and wires, all 
embedded in rubber. The rubber binds all of these layers together, adds 
ﬂexibility, and makes the structure airtight—so that the void inside can 
be ﬁlled with air at high pressure. 
▷
The reinforcing plies are usually made of polyester cord, and their 
orientation is the principal basis for classifying tires. The plies of radial 
tires are oriented in the radial direction, perpendicular to the tread. In 
bias-ply tires, the cords are oriented in an alternating diagonal pattern. 
Today, radial tires are used almost exclusively, because of their better 
steering control, longer tread life, and lower rolling resistance. 
▷
In an automotive system, tires serve three main purposes: They support 
the vehicle’s weight, absorb minor shocks due to irregularities in the road 
surface, and provide traction—transmitting all acceleration, braking, and 
turning forces between the vehicle and the road.
 
▷
When air is contained inside a tire under pressure, the pressure acts 
perpendicular to the tire’s inner surface. When a car’s weight acts 
downward on one of its wheels, the tire ﬂattens a little on the bottom,

## PDF page 78

269
Everyday Engineering: Understanding the Marvels of Daily Life
where it makes contact with the 
ground, and the direction of the 
pressure remains perpendicular 
to the ﬂattened surface. The 
ﬂattened area on the tire is 
called the contact patch. 
▷
The tire pushes downward on 
the ground only at the contact 
patch. To maintain equilibrium, 
the ground pushes back with 
exactly the same pressure. This 
upward pressure acting over 
the contact area constitutes a normal force, which counterbalances the 
weight that’s being applied to the wheel. The magnitude of this normal 
force is simply the pressure times the contact area. 
▷
Contact patches do a lot more than just support the car’s weight. We 
tend to think of the engine as the driving force that moves a car forward, 
but when we look at the vehicle externally, the only thing moving it 
forward is the traction force, which is really just the friction developed at 
the contact patch of the drive wheels.
Suspension
▷
There are two basic types of suspension systems. A conventional solid-
axle system consists of a one-piece axle. In a common suspension 
conﬁguration, the solid axle is ﬁxed to a pair of steel leaf springs, though 
there’s another common conﬁguration called the trailing arm. Regardless 
of how it’s attached to the vehicle chassis, the solid axle has an inherent 
disadvantage: the dynamics of its two wheels are interdependent. When 
one wheel hits a bump, the solid axle rotates, and the other wheel must 
necessarily rotate along with it. 
weight of car

## PDF page 79

LECTURE 29—Suspension, Steering, and Braking 
270
▷
In an independent suspension system—so named because the motion 
of each wheel is completely independent of all the others—when one 
wheel hits a bump, the others are unaffected. A multi-link system is 
a particular type of independent suspension that is named for two 
linkages that are mounted to the chassis and are free to pivot vertically. 
Because the linkages are parallel, they keep the wheel essentially 
vertical through its full range of motion—a signiﬁcant advantage of this 
system. Between the two linkages is a coil spring, which performs the 
same function as the leaf spring in a solid-axle suspension. 
▷
For many years, it was common for automobiles to mix and match 
suspension systems, with an independent suspension up front and 
a solid axle in the rear. This was particularly true for rear-wheel-drive 
vehicles, because the simpler, more robust leaf-spring and trailing-arm 
systems are well suited for transmitting large traction forces from the 
drive wheels to the chassis. 
▷
But today, nearly all cars use four-wheel independent suspensions 
because of their lighter weight and better performance characteristics. 
The solid rear axle is found almost exclusively on trucks and large SUVs. 
▷
Regardless of conﬁguration, the suspension system has four principal 
purposes.
o It supports the weight of the vehicle, its occupants, and its cargo—
and distributes that weight as evenly as possible to all four wheels.
o 
As the vehicle moves across bumps and potholes, the springs absorb 
the impacts caused by these irregularities. This function, called road 
isolation, is important not only for the vehicle’s occupants, but also 
for all of the sensitive mechanical and electronic systems. 
o Not only do the springs isolate the vehicle from the bumps, but 
they also force the wheels back down onto the road surface after 
passing over each bump. This ability to follow the contours of the 
road surface is called roadholding, and it’s critical for both traction 
and control.

## PDF page 80

271
Everyday Engineering: Understanding the Marvels of Daily Life
o Anytime a vehicle accelerates, it pitches rearward; anytime it 
decelerates, it pitches forward. And anytime it makes a turn, it 
rolls toward the outside of the curve. These pitching and rolling 
motions are inevitable: They occur because the forces that cause a 
car to accelerate, decelerate, and turn are all applied down at the 
level of the roadway—at the contact patch between the tires and 
the road surface—while the vehicle’s center of mass is signiﬁcantly 
above the road surface. If these pitching and rolling motions are 
too large, they can lead to loss of control. Thus, an important 
purpose of the suspension system is to prevent these motions 
from becoming excessive.
Steering
▷
The purpose of your car’s steering system is to convert the rotation 
of your steering wheel into the rotation of your front wheels, with an 
appropriate degree of mechanical advantage. Today, most cars use a 
type of system called rack-and-pinion steering. 
▷
The steering wheel rotates the steering column, which has a pinion gear 
mounted on its end. The pinion is engaged with a toothed horizontal bar 
called the rack. As the pinion rotates, the rack shifts to the left or right, 
and this lateral motion pivots the front wheels through a mechanical 
linkage consisting of tie rods and steering arms. 
▷
The steering wheel, combined with the rack-and-pinion mechanism, 
provides considerable mechanical advantage; however, many modern 
steering systems make it even easier on us by adding a hydraulic power 
assist so that we need to apply even less force at the steering wheel.
▷
When you turn your steering wheel, your two front wheels don’t rotate 
through the same angle; your outer and inner wheels follow two different 
circular arcs when your vehicle negotiates a turn. Because the outside 
arc has a larger radius, your outside front wheel should turn a bit less 
than the inside wheel for a given turn.

## PDF page 81

Braking
▷
The two principal types of vehicle braking systems are disk brakes 
and drum brakes. Disk brakes are generally considered to be the 
superior technology, and all modern cars use them for at least their 
front wheels. Some cars still use drum brakes on their rear wheels as 
a cost-saving measure, though four-wheel disk brakes are becoming 
increasingly common.
 
▷
In a disk brake, a metal disk is rigidly ﬁxed to the rotating axle. A caliper, 
which ﬁts around the disk, contains two hydraulically activated brake 
pads, one on each side. When you press the brake pedal, pressurized 
hydraulic ﬂuid forces the brake pads inward against the disk. The brake 
pads apply a pair of compressive normal forces to the disk, generating 
friction that slows the rotation of the disk and axle.
disk brakes

## PDF page 82

273
Everyday Engineering: Understanding the Marvels of Daily Life
▷
Extremely large friction forces are required to bring a car to a halt 
quickly from high speed. When this happens, all that kinetic energy is 
transformed into heat at the interface between the brake pads and the 
disk. This heat must be dissipated rapidly to prevent a phenomenon 
called brake fade. 
▷
This is the primary reason why disk brakes are inherently superior to 
drum brakes—because most of the disk is exposed to the air. Thus, the 
heat dissipates more readily. This prolonged exposure to high friction 
forces also causes the brake pads to wear out eventually. 
▷
In a drum brake, a steel drum is ﬁxed to the rotating axle, and a pair 
of brake shoes inside the drum are ﬁxed to the suspension system—
so that they don’t rotate with the axle. These shoes are forced outward 
by hydraulic pressure to stop the car. The brake shoes have abrasive 
linings, which make contact with the inside of the drum to generate the 
required friction force. 
drum brakes

## PDF page 83

LECTURE 29—Suspension, Steering, and Braking 
274
▷
Drum brakes are inferior to disk brakes, because heat builds up inside 
the drums and isn’t as easily dissipated. Nonetheless, drum brakes are 
still used on the rear wheels of many vehicles, because they’re cheaper 
and because the front wheels make a signiﬁcantly greater contribution 
to stopping the car due to the forward shift in the vehicle’s weight 
distribution during deceleration.
▷
An advantage of drum brakes is that the brake shoes can be activated 
mechanically as well as hydraulically. Mechanical activation must be 
used for the car’s hand brake; thus, in a car with four-wheel disk brakes, 
a separate hand brake mechanism must be provided, at increased cost. 
▷
One of the most important enhancements to automotive safety over the 
past few decades has certainly been the advent of the antilock braking 
system (ABS), which is intended to prevent your wheels from locking 
up during hard braking. ABS uses electronic sensors to detect when a 
wheel is about to lock up and then releases and reapplies the brakes 
in short pulses many times per second, resulting in a shorter stopping 
distance and better control, particularly on slick surfaces. 
TERMS
antilock braking system (ABS): An automotive braking system that 
enhances traction and control by using electronic sensors to detect when 
a wheel is about to lock up and then releasing and reapplying the brakes in 
short pulses, many times per second. 
bias-ply tires: A vehicle tire with its internal reinforcing plies oriented in an 
alternating diagonal pattern.
brake fade: The tendency of automotive brakes to lose effectiveness due to 
the buildup of heat.
disk brake: An automotive braking system in which a pair of hydraulically 
operated brake pads are forced against a disk to reduce the speed of  
the vehicle.

## PDF page 84

275
Everyday Engineering: Understanding the Marvels of Daily Life
drum brake: An automotive braking system in which a pair of hydraulically 
operated brake shoes are forced against the inner surface of a drum to 
reduce the speed of the vehicle.
independent suspension system: An automotive suspension system in 
which the road-induced motion of one suspension unit does not affect the 
motion of the other suspension units. 
radial tire: A vehicle tire with its internal reinforcing plies oriented in the 
radial direction.
roadholding: The ability of an automotive suspension system to keep the 
tires in contact with the road surface as the vehicle moves.
road isolation: The ability of an automotive suspension system to absorb the 
impacts caused by irregularities in the road surface.
spring: (1) A source of water occurring where an aquifer intercepts the 
ground surface. (2) A mechanical device that provides a resisting force 
proportional to its deformation in either tension or compression.
READINGS
Department of the Army, Technical Manual 9-8000.
Gillespie, Fundamentals of Vehicle Dynamics.
QUESTIONS
1 
Why are the drive wheels of a front-wheel-drive car more likely to slip 
during acceleration than the drive wheels of a rear-wheel-drive car?
2 
Why does an independent suspension system generally result in 
better control than a solid-axle system? Why does it result in a more 
comfortable ride?

## PDF page 85

LECTURE 30— Highway Engineering
arterial
collector
local
LECTURE 30— Highway Engineering
276
LECTURE 30—Highway Engineering
Lecture
30
Highway Engineering
S
ince the dawn of civilization, transportation systems—and roads 
in particular—have been fundamental to economic development 
and human quality of life. Today, roads facilitate the movement 
of raw materials to factories; manufactured and agricultural 
products to markets; and people to the places where they live, work, 
shop, and play. In this lecture, you will examine many of the major 
considerations involved in designing a highway. As you will discover, 
many manifestations of highway design are integrated elements of an 
engineered system that has achieved a time-tested balance of speed, 
safety, and comfort. 
Roads
▷
For the purpose of engineering design, roads are classiﬁed according 
to their location—either urban or rural—and their function—arterial, 
collector, or local. 
 
ż
The function of an arterial is to provide long-distance mobility, 
facilitating movement from one region or city to another.

## PDF page 86

277
Everyday Engineering: Understanding the Marvels of Daily Life
o At the opposite end of the spectrum, local roads provide access 
within residential areas, commercial districts, and so on. 
o In between, collectors are designed to convey traffic between the 
local roads and arterials. 
▷
These classiﬁcations are vital to the design process, because they 
dictate many of a road’s physical characteristics. Principal arterials are 
typically divided highways with relatively shallow gradients and gradual 
curves. But the price of speed is limited access; we can only enter and 
depart from these highways at specially constructed interchanges. 
▷
Major collectors are typically characterized by large numbers of 
controlled intersections. And minor roads are sometimes designed 
deliberately to discourage both through traffic and high speed. 
▷
Roads design is one facet of transportation engineering, a branch of 
civil engineering. Transportation engineering is a broad ﬁeld that also 
includes the analysis and design of airports, mass-transit systems, 
pipelines, and ports. As such, automotive transportation systems are 
typically handled by two groups of specialists: highway engineers, who 
design roads; and traffic engineers, who manage the safe and efficient 
movement of vehicles on roads through such measures as intersection 
design, signaling, lane markings, and signage. 
▷
A road is an engineered system, the design of which derives from 
three main sources: the characteristics of drivers, the characteristics of 
vehicles, and the characteristics of the roadway itself. To understand 
how these three factors come into play, we need to examine the process 
of highway design. 
▷
U.S. Route 39—a north-south arterial—was built 60 years ago, and over 
time, a major metropolitan area grew up along it. In the 1990s, U.S. 39 
was upgraded to become Interstate 31, and the new highway was routed 
around the metropolitan area to the west to avoid congestion.

## PDF page 87

LECTURE 30—Highway Engineering 
278
▷
To accommodate increasing demand for access to I-31, the State 
Department of Transportation has decided to extend an east-west 
arterial—State Route 55—from the city to the interstate. This new highway 
will traverse 8 miles of mostly undeveloped rolling terrain and thus will be 
classiﬁed as a rural arterial. 
In addition to its two 
connections to existing 
highways, it will have one 
additional 
interchange 
on the west side of the 
metropolitan area. 
▷
Our job is to design 
this new highway. Our 
design will be based on 
an 
extensive 
regional 
traffic study, which was 
conducted to determine 
the 
anticipated 
future 
traffic volume and the 
anticipated 
proportions 
of cars and trucks that will use the new highway. This study included 
vehicle counts of traffic entering and leaving the region by all possible 
routes, as well as extensive interviews with drivers to determine the 
origins, destinations, and purposes of their trips.
▷
Based on the results of this study, we’ve determined that the new 
highway should be designed to accommodate a traffic volume of 25,000 
vehicles per day. This number—called the average daily traffic (ADT)—
can be used to determine how many traffic lanes the highway will need. 
In this case, it turns out that our highway will need four lanes to meet a 
reasonably free-ﬂow level of service.
▷
With the number of lanes determined, we’re ready to execute the actual 
highway design in six major phases. 
o 
Determining the alignment of the roadway—that is, the speciﬁc 
path it will take across the ground. 
31
39
55

## PDF page 88

279
Everyday Engineering: Understanding the Marvels of Daily Life
o Deﬁning the cross-section conﬁguration, which includes such 
factors as the widths and slopes of the traffic lanes, shoulders, and 
embankments. 
o Designing the pavement, to include the upper surface of asphalt or 
concrete and the underlying layers of compacted ﬁll. 
o Collaborating with our structural engineering colleagues to design 
any required bridges and interchanges.
o Collaborating with our water resources engineering colleagues to 
design the drainage system. 
o Planning signage and fencing to control traffic ﬂow and enhance 
safety.
The Alignment of the Roadway
▷
The process of deﬁning the alignment can be quite challenging, 
because so many factors are likely to inﬂuence this decision, including 
the topography and soil conditions along the route; the length of the 
route; the need to cross or avoid obstacles, such as population centers 
and rivers; the need to cross railroads and other roads; the need for 
interchanges at speciﬁc locations; the construction cost; acquisition of 
the right-of-way; and environmental impact.
▷
Because these criteria often conﬂict with each other, there will probably 
be several feasible alignments and no clear best choice. Thus, the 
process of determining the optimal alignment is likely to involve fully 
developing several design alternatives and then comparing their 
respective costs and beneﬁts. 
▷
There is a set of detailed guidelines for the geometric design of 
highways published by a standards organization called the American 
Association of State Highway and Transportation Officials (AASHTO).

## PDF page 89

LECTURE 30—Highway Engineering 
280
These guidelines include separate speciﬁcations for both the 
horizontal alignment—the route as viewed from above—and the vertical 
alignment—the highway proﬁle, viewed from the side. 
▷
In deﬁning the highway alignment, we need to make preliminary 
decisions about the interchanges at each end, because the elevation 
of the roadway at these points will be dictated, to some degree, by the 
types of interchanges we use. 
▷
In deﬁning the alignment, we must also identify any required bridges 
along its length.
▷
A highway invariably interrupts natural drainage patterns, so a given 
alignment invariably dictates a unique drainage system design. 
▷
For a large-scale highway project, we would likely generate several 
designs of viable alignment alternatives. Then, we would compare 
alternatives and select the optimum one based on factors such as 
length, construction cost, right-of-way acquisition, environmental 
impact, and so on.
▷
In regions with different topography, the design process can be 
different. In mountainous terrain, for example, alignment is usually 
controlled almost entirely by maximum gradients. In ﬂat regions, 
horizontal alignment typically controls the design, and in urban areas, 
the highway’s impact on existing development usually dominates all 
considerations of topography. 
The Cross-Section Conﬁguration
▷
A highway’s cross-section conﬁguration includes the shape and 
dimensions of the road surface, shoulders, median, drainage ditches, 
and embankments. The AASHTO standard provides detailed guidelines 
for these features. For example, the standard lane width for principal 
arterials is 12 feet, and shoulders are generally 10 to 12 feet wide.

## PDF page 90

281
Everyday Engineering: Understanding the Marvels of Daily Life
lane
lane
lane
lane
shoulder
shoulder
embankment
ditch
median
lane
lane
shoulder
shoulder
embankment
ditch
▷
Although two-lane roads typically have a slight crown to drain rainwater 
laterally from the road surface toward both sides, divided highways use 
a uniform cross-slope that directs all of the runoff in one direction for 
all lanes on either side of the median. The crowned shape isn’t used 
for divided highways, because it can lead to loss of control during high-
speed lane changes. 
▷
When the lanes, shoulders, median, ditches, and embankments are all 
taken into account, the typical right-of-way for a major divided highway 
is about 250 feet wide and can be much wider when topographic 
conditions dictate a wider median. Thus, a typical freeway is nearly as 
wide as a football ﬁeld is long.
four-lane divided highway
two-lane road

## PDF page 91

LECTURE 30—Highway Engineering 
282
The Pavement
▷
When you see the term “pavement,” you probably think of the hard 
surface on which your car rides. But from an engineering perspective, 
this surface is really just the icing on the cake. What’s underneath is at 
least as important.
▷
There are two principal types of pavement: ﬂexible pavement, which 
typically uses an asphalt surface, and rigid pavement, which uses 
concrete. 
▷
A typical cross-section of a ﬂexible pavement could be upward of 2 feet 
thick. At the very bottom is the subgrade, usually natural soil that has 
been compacted by a roller to improve its strength. Above the subgrade 
are two more layers of compacted ﬁll, called the subbase and base. In 
general, the subbase uses higher-quality soil than the subgrade, and the 
base uses higher-quality soil than the subbase. 
▷
There are four basic types of soil: gravel, sand, clay, and silt. Of these, 
gravel and sand are preferred for most forms of construction, because 
they are stronger, are less susceptible to long-term settlement, and 
drain well. 
▷
The optimum soil for load bearing is called a well-graded gravel, a 
mixture of granular particles ranging from relatively large chunks 
of angular stone down to small grains of sand. When this mixture is 
properly compacted, the smaller particles ﬁll the voids between the 
larger particles, and the whole assembly locks together into a structure 
that’s almost as strong as concrete. 
▷
The challenge is that, for the sake of economy, most road-construction 
projects are constrained to use locally available ﬁll, and the perfect 
well-graded gravel is seldom available in the huge quantities required 
for a highway.

## PDF page 92

▷
Thus, the typical ﬂexible pavement uses a layered structure with the 
highest-quality ﬁll on top and relatively low-quality stuff below. The top 
layer is asphalt—a thick petroleum product mixed with gravel—which 
provides protection from the elements and resistance to the abrasive 
effects of vehicle traffic, but relatively little structural strength. That’s the 
responsibility of the compacted layers below. 
▷
Conversely, in a rigid pavement, most of the structural strength is in 
the uppermost layer—usually a thick slab of concrete—often reinforced 
with steel bars. There’s still a layer of compacted ﬁll below to serve as a 
foundation and to provide drainage, but the concrete does most of the 
heavy lifting. 
▷
A rigid pavement is somewhat more expensive than a ﬂexible pavement, 
but it has a signiﬁcantly longer useful life, requires less maintenance, 
and is less susceptible to problems associated with settlement of the 
subgrade. As such, rigid pavements are typically used for major high-
speed arterials.
base course
subbase
subgrade
asphalt
load distribution

## PDF page 93

LECTURE 30—Highway Engineering 
284
TERMS
alignment: In highway design, the path a highway takes across the ground. 
A road alignment includes both vertical and horizontal components. 
arterial: A road that provides long-distance mobility, facilitating movement 
from one region or city to another.
collector: A road that conveys traffic between the local roads and arterials.
cross-section: The geometric shape of the face created by making a 
hypothetical cut perpendicular to the longitudinal axis of a structural 
element, roadway, etc. 
ﬂexible pavement: A road structure typically consisting of a layer of asphalt 
placed on a layered base of compacted ﬁll. 
interchange: In traffic engineering, an intersection at which traffic streams 
cross at two or more different levels. Also called a grade-separated 
intersection.
intersection: A traffic structure at which two or more streams of traffic cross 
each other, with drivers typically having the option to continue on their 
present route or to switch from one stream to another.
local road: A road that provides access within residential areas, commercial 
districts, etc.
rigid pavement: A road structure that typically consists of a reinforced 
concrete slab placed on a layer of compacted ﬁll.
roller: A structural support that permits rotation and horizontal movement 
but restrains vertical movement.
traffic volume: In highway design, the amount of traffic on a highway, 
measured in vehicles per day.

## PDF page 94

285
Everyday Engineering: Understanding the Marvels of Daily Life
READING
Garber and Hoel, Traffic and Highway Engineering.
QUESTIONS
1 
Explain the concept of balanced earthwork. Can you see evidence of 
design for balanced earthwork in a highway near your home?
2 
Why do major arterial highways usually use rigid pavements, rather 
than ﬂexible pavements?

## PDF page 95

286
/(&785(²7UDI¿F(QJLQHHULQJ
Lecture
31
 
7UDI¿F(QJLQHHULQJ
T
his lecture shifts in focus from the work of the highway engineer, 
who designs the geometric conﬁguration and underlying 
structural support of major roads, to the work of the traffic 
engineer, who specializes in facilitating the safe and efficient 
movement of vehicles and pedestrians within a road system. Traffic 
engineers apply the scientiﬁc study of traffic ﬂow to the design of roads, 
intersections, and traffic control. They’re principally responsible for the 
geometric design of intersections, sidewalks, crosswalks, and bike 
paths, as well as traffic control markings, signs, and signals. They’re also 
extensively involved in conducting investigations to improve traffic safety. 
A Scientiﬁc Theory of Traffic Flow
▷
What does a scientiﬁc theory of traffic ﬂow look like? One typical 
example is a theoretical mathematical model governing traffic ﬂow, 
traffic density, and mean speed.
▷
Traffic ﬂow is the hourly rate at which vehicles pass a speciﬁc point on 
a highway, measured in vehicles per hour. Density is the number of 
vehicles traveling on a speciﬁc length of highway at a particular instant 
in time, measured in vehicles per mile. Mean speed is deﬁned as the 
average speed of all vehicles passing a point on a highway within a 
speciﬁed period of time, measured in miles per hour. 
▷
All three of these quantities are mathematically related by the following 
equation: ﬂow = density × speed. The units in this equation work out 
consistently: (vehicles/hour) = (vehicles/mile) × (miles/hour).
 
▷
To develop a usable theoretical model of traffic ﬂow, we must also 
assume a theoretical relationship between any two of these three 
quantities. One common approach, called the Greenshields model, 
assumes a linear relationship between density and mean speed.

## PDF page 96

287
Everyday Engineering: Understanding the Marvels of Daily Life
 
▷
The maximum speed that’s possible on a given highway can only be 
attained when the traffic density is extremely low. As density increases, 
vehicles start constraining each other’s movement, and their average 
speed decreases. Greater density continues to cause further speed 
reductions, until the traffic stream comes to a standstill. This is called the 
jam density. 
 
▷
Based on this theoretical model, we can use the equation ﬂow = density 
× speed to derive the corresponding graph of ﬂow versus density, which 
turns out to be a parabolic curve. At low density, traffic ﬂow is also low. 
As density increases, ﬂow increases—but only to a point. At a critical 
traffic density, the curve peaks and then begins to drop off. 
▷
Traffic becomes so dense that everyone slows down. Cars in the right-
hand lane stack up behind slower vehicles, but they can’t change lanes 
to pass, because the left-hand lane is already ﬁlled with vehicles. This 
is called congested ﬂow—and as even more vehicles feed into the ﬂow 
from on-ramps, increasing density drives down both speed and ﬂow, 
until everything comes to a halt at the jam density.
density (vehicles/mile)
jam density
max speed
mean speed (mph)
the Greenshields model

## PDF page 97

/(&785(²7UDI¿F(QJLQHHULQJ
288
▷
The fundamental diagram of traffic ﬂow is a beautiful example of the 
mathematical approach that underlies traffic engineering. And this 
theoretical tool has a variety of important practical applications, including 
rating highways for capacity, predicting traffic jams, and analyzing the 
adverse effects of traffic disturbances, such as lane closures.
Intersections
▷
To a large degree, the performance of our roads is dictated by 
intersections, because the volume of traffic that most intersections can 
handle is less than the capacity of the connected roadways. Most crashes 
happen at intersections, as well. For these reasons, intersections tend 
to have a dominant inﬂuence on our driving experience—for better or 
for worse.
▷
At the most fundamental level, an intersection involves two or more 
streams of traffic crossing each other, with drivers typically having the 
option to continue on their present route or switch from one stream to 
another. The combined effects of intersecting traffic streams and fallible 
human drivers making decisions create many possibilities for conﬂicts 
between vehicles.
traffic flow = density × speed
density
(vehicles/mile)
jam density
max speed
mean speed
(mph)
density
(vehicles/mile)
jam density
flow
(vehicles/hour)
fundamental diagram of traffic flow

## PDF page 98

289
Everyday Engineering: Understanding the Marvels of Daily Life
▷
Conﬂicts are points at which two vehicles moving in different directions 
might collide with each other. Thus, every conﬂict is a potential crash. 
The principal goals of intersection design are to minimize these 
conﬂicts while also facilitating traffic ﬂow, consistent with the physical 
constraints of the site and available funds. These goals and constraints 
often conﬂict with each other, so every intersection design represents a 
unique compromise between competing criteria. 
▷
Intersections come in two types: at-grade intersections, which 
have all roads connecting at the same level; and grade-separated 
intersections, or interchanges, which have routes crossing at two or 
more different levels. Grade separation invariably eliminates many 
potential conﬂicts between vehicles; however, its most common 
purpose is to facilitate unconstrained traffic ﬂow on at least one of the 
intersecting routes. 
= conflict
= route
= conflict
= route

## PDF page 99

▷
Interchanges can be built in an amazing variety of conﬁgurations to 
accommodate different kinds of traffic requirements and constraints. 
o A diamond interchange is typically used when a freeway intersects 
with a minor road. Through traffic on the freeway is unconstrained; 
however, as a minimum, controlled intersections are required 
where the two freeway off-ramps meet the minor road. A serious 
disadvantage of this conﬁguration is the possibility of a driver 
making a wrong turn onto a ramp and entering the freeway in 
the wrong direction. Well-designed diamond interchanges use 
signs, pavement markings, and median structures to reduce the 
probability of such potentially disastrous events. 
o A cloverleaf interchange is typically used when there are two 
divided highways and allows unconstrained through traffic on both 
intersecting routes, while also permitting eight possible turning 
diamond interchange

## PDF page 100

291
Everyday Engineering: Understanding the Marvels of Daily Life
movements without stopping. At the on-ramps, the merging of 
these vehicles into the main traffic streams is generally controlled 
only by yield signs. 
o
A trumpet interchange is a variation on the cloverleaf that works just 
like a cloverleaf but is much simpler, because there’s no through 
traffic on one of the two main highways. Thus, rather than eight 
possible turning movements, the trumpet only has four.
▷
From a traffic engineering perspective, the cloverleaf interchange 
has two signiﬁcant shortcomings. To facilitate continuous traffic ﬂow, 
the four “leaves” of the cloverleaf must have a relatively small turning 
radius—and, thus, vehicles must reduce speed signiﬁcantly to negotiate 
the curve. Lower speed means reduced ﬂow. Moreover, having just 
decelerated for the tight curve, these same vehicles must now accelerate 
rapidly for their upcoming merge into the high-speed ﬂow of through 
traffic, resulting in signiﬁcant potential for conﬂicts between vehicles.
cloverleaf interchange

## PDF page 101

/(&785(²7UDI¿F(QJLQHHULQJ
292
▷
Both of these inherent problems have been very effectively addressed 
in the directional interchange, which is now used wherever possible 
for the intersection of two freeways. The characteristic feature of all 
directional interchanges is the ﬂyover ramp, which makes a left turn by 
passing over or under the main freeways. The very large turning radius 
of these ramps allows vehicles to move from one traffic stream into the 
other with little or no reduction in speed. The directional interchange 
also eliminates the conﬂict between on- and off-ramps that occur with 
the cloverleaf. The off-ramps exiting from the freeway are upstream of 
the on-ramps feeding into the same route. 
▷
The disadvantage of the directional interchange is cost. Not only do these 
large-radius curves occupy a huge tract of land, but a large proportion of 
any directional interchange also consists of multi-span bridges.
▷
The key distinguishing characteristic of the second major category of 
intersections—the at-grade intersection—is that an area of road surface 
is shared by two or more roads. Within this area, streams of traffic are 
able to change from one route to another at the drivers’ discretion, 
greatly increasing the potential for conﬂicts. 
▷
Traffic engineers classify at-grade intersections as multi-leg, four-leg, 
and T intersections. When designing at-grade intersections, traffic 
engineers consider six major elements of intersection design.
o Horizontal alignment. Roads should intersect at as close to 90s as 
possible. Highly acute intersections can be problematic because 
of limitations on visibility, prolonged exposure of vehicles moving 
diagonally across the main traffic stream, and the difficulty in making 
a sharp turn, particularly for trucks and buses. 
o Vertical alignment. If possible, intersections should have gradients 
less than 3% in all directions. This is because vehicles approaching 
an intersection from any direction might need to stop, even when 
there’s no stop sign or light in that direction, and stopping distances 
can be signiﬁcantly increased for gradients larger than 3%.


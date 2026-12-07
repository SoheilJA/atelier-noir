export interface ArticleSummary {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  seoDescription: string;
  imageAlt: string;
  date: string;
  minutes: number;
  image: string;
}

export type ArticleBlock =
  | { type: "p" | "h2" | "quote"; text: string }
  | { type: "image"; image: string; caption: string };

export interface Article extends ArticleSummary {
  author: string;
  role: string;
  body: ArticleBlock[];
}

export const categories = [
  {
    slug: "architecture",
    seoDescription: "Explore architecture essays from ATELIER NOIR on built form, adaptive reuse, silence and the changing relationship between buildings and everyday life.",
    title: "Architecture",
    description:
      "Notes on built form — mass, silence, memory and the life of buildings.",
  },
  {
    slug: "materials",
    seoDescription: "Read material studies from ATELIER NOIR on stone, timber, plaster and steel, exploring texture, honest construction and the beauty of surfaces that age.",
    title: "Materials",
    description:
      "On stone, timber, plaster and steel — and the honesty of letting them age.",
  },
  {
    slug: "interiors",
    seoDescription: "Explore interior design essays from ATELIER NOIR on light, texture and hospitality, with considered perspectives on how rooms shape the way we live and rest.",
    title: "Interiors",
    description: "Rooms considered slowly: light, proportion, texture and use.",
  },
  {
    slug: "research",
    seoDescription: "Read research from ATELIER NOIR in Copenhagen on daylight, spatial proportion and perception, tracing the studies that inform our architectural practice.",
    title: "Research",
    description:
      "Ongoing studies from the studio — daylight, proportion, perception.",
  },
  {
    slug: "studio-notes",
    seoDescription: "Step inside ATELIER NOIR through studio notes on models, materials, people and weekly reviews, sharing the everyday work behind our Copenhagen practice.",
    title: "Studio Notes",
    description:
      "Dispatches from inside the practice: process, people and the daily work.",
  },
];

export const articles: Article[] = [
  {
    slug: "architecture-of-silence",
    seoDescription: "Elias Holm explores how architecture creates perceptual silence through proportion, acoustics, materials and the careful resolution of every spatial detail.",
    imageAlt: "A single chair in a brick hall beneath exposed timber beams",
    title: "The Architecture of Silence",
    category: "Architecture",
    categorySlug: "architecture",
    excerpt:
      "Silence is not the absence of sound. It is a quality of space — and one that can be designed.",
    date: "2026-10-14",
    minutes: 8,
    image: "journal-silence",
    author: "Elias Holm",
    role: "Founding Director",
    body: [
      {
        type: "p",
        text: "There is a moment, repeated in every project we have completed, when the client walks into the finished building for the first time and lowers their voice. Nobody asks them to. The room does. Whatever we think we have designed — plans, façades, details — what we have actually built is a condition that makes people quiet, and we have come to treat this as the truest measure of a project's success.",
      },
      {
        type: "p",
        text: "Silence in architecture is usually discussed as acoustics, and acoustics matter: the soft absorbency of plaster, the dampening of a wool rug, the hum of a well-balanced ventilation system running below perception. But acoustic quiet is only the precondition. A perfectly silent room can still feel loud — restless, demanding, over-stimulated. Perceptual silence is something else.",
      },
      {
        type: "h2",
        text: "Silence is not emptiness",
      },
      {
        type: "p",
        text: "The quietest room we ever built is not the emptiest. It is the tea room of the Quiet Hotel in Kyoto, which contains a stone, a kettle, a bench and a screen of cedar — four objects, each chosen over months, each placed within a few millimetres of where the drawings put it. The room is silent because nothing in it is asking for attention. Every element has been resolved to the point of self-evidence, and the eye, finding nothing to argue with, simply rests.",
      },
      {
        type: "quote",
        text: "The quietest rooms are not the emptiest ones. They are the rooms in which nothing is still undecided.",
      },
      {
        type: "p",
        text: "This is why silence resists being added at the end. It is not a style — pale walls and hidden handles can be as noisy as any clutter if the underlying decisions are unresolved. Silence is what remains when every question in a room has been answered so thoroughly that the answers stop announcing themselves.",
      },
      {
        type: "h2",
        text: "Designing for decibels, and for perception",
      },
      {
        type: "p",
        text: "Practically, we work on silence at three scales. At the scale of the plan, by separating serving and served spaces so that the machinery of a house never intrudes on its holding spaces. At the scale of the section, by giving quiet rooms volume — low and enclosing for sleeping, high and top-lit for gathering — so the body reads the room's purpose before the mind does. And at the scale of the hand, by detailing junctions as shadow gaps, letting materials meet without trim, so that surfaces end the way thoughts do: by trailing off rather than stopping.",
      },
      {
        type: "image",
        image: "journal-silence-1",
        caption:
          "A single chair in a large brick-walled hall with exposed timber beams.",
      },
      {
        type: "p",
        text: "None of this is nostalgia for austerity. A silent room can be warm, full of colour, even full of people — think of a good library at closing time. What it cannot be is hesitant. And so our pursuit of silence is really a demand on ourselves: to decide, fully and in advance, what each room is for — and then to have the discipline to build nothing else.",
      },
      {
        type: "quote",
        text: "Silence is not a material you can specify. It is the residue of certainty.",
      },
    ],
  },
  {
    slug: "materiality",
    seoDescription: "Sofia Laurent reflects on materiality in contemporary architecture, from the ageing of brass and plaster to the way texture shapes our trust in a room.",
    imageAlt: "Irregular stone masonry with varied colours and surface textures",
    title: "Understanding Materiality in Contemporary Spaces",
    category: "Materials",
    categorySlug: "materials",
    excerpt:
      "Materials are not finishes. They are the building's biography, written in advance.",
    date: "2026-09-30",
    minutes: 7,
    image: "journal-materiality",
    author: "Sofia Laurent",
    role: "Creative Director",
    body: [
      {
        type: "p",
        text: "A client once asked us, halfway through a materials meeting, why we were taking so long over a floor. The answer we should have given is this: the floor will still be deciding the character of that room in forty years, long after the furniture has been replaced twice and the walls repainted three times. Material choices are the slowest decisions in a building. They deserve the slowest consideration.",
      },
      {
        type: "p",
        text: "By materiality we mean something more specific than taste in materials. We mean the whole career of a material in a project: where it comes from, how it is worked, how it behaves on day one, how it ages in year ten, and what it communicates to a hand or an eye at each stage. A material is never just seen. It is anticipated.",
      },
      {
        type: "h2",
        text: "Time as a collaborator",
      },
      {
        type: "p",
        text: "The discipline that separates material honesty from material fashion is the willingness to design for patina. Unlacquered brass darkens where hands touch it and stays bright where they do not — recording, over years, the actual choreography of a household. Lime plaster moves with its building, hairline cracks following the structure's settling like a seismograph of decades. We choose such materials precisely because they keep writing the building's story after we have left the site.",
      },
      {
        type: "quote",
        text: "A material that cannot age is a material that can only decay. Patina is the difference between the two.",
      },
      {
        type: "p",
        text: 'The opposite approach — sealed, stabilised, "protected" surfaces — always produces the same melancholy result: a building that looked best on the day of the photographs. Our material boards therefore always include two images of each material: new, and old. If the aged sample is not more beautiful than the new one, the material does not enter the project.',
      },
      {
        type: "image",
        image: "journal-materiality-1",
        caption:
          "Close-up of an irregular stone wall with varied surface textures.",
      },
      {
        type: "h2",
        text: "Texture and trust",
      },
      {
        type: "p",
        text: "There is also a physiological dimension. The human hand reads a surface in under a second, and the conclusions it draws — warm or cold, honest or disguised, cared for or value-engineered — transfer directly to how a person feels about the whole building. A waxed oak handrail does more for a client's trust in a project than any presentation. This is why we refuse faux materials without exception: not from ideology, but because the hand always knows, and the hand tells the mind.",
      },
      {
        type: "quote",
        text: "The hand reads a surface in under a second, and it never lies to the rest of you.",
      },
    ],
  },
  {
    slug: "natural-light",
    seoDescription: "Daniel Weber explores natural light in architecture, from sun studies and window depth to the role of shadow in making rooms feel grounded in time and place.",
    imageAlt: "Daylight entering through timber-framed windows and sheer curtains",
    title: "Designing with Natural Light",
    category: "Research",
    categorySlug: "research",
    excerpt:
      "Daylight is the only material that costs nothing, cannot be bought afterwards, and decides everything.",
    date: "2026-09-12",
    minutes: 9,
    image: "journal-light",
    author: "Daniel Weber",
    role: "Lead Architect",
    body: [
      {
        type: "p",
        text: "Every project in this studio begins with the same document, and it is not a plan. It is a sun study: the site drawn against the path of the sun across the whole year, hour by hour, from the low flat light of a Danish December to the steep white privilege of June. We do this first because light is the only material that cannot be retrofitted. Walls can move; services can be rerouted; a building's relationship to the sun is decided by its orientation and its openings, and it is decided once.",
      },
      {
        type: "h2",
        text: "The character of directions",
      },
      {
        type: "p",
        text: "Light has dialects. Northern light is steady, shadowless, honest — which is why painters have coveted it for centuries, and why we give it to kitchens, bathrooms and work surfaces where the eye must judge colour truly. Eastern light is administrative: it wakes, it starts, it is done by noon. Western light is theatrical and slightly unreliable, ideal for rooms whose whole purpose is the evening. And southern light is a negotiator — generous in winter, aggressive in summer — that must be handled with depth: reveals, overhangs, brise-soleils, anything that forces the sun to work before it enters.",
      },
      {
        type: "quote",
        text: "We do not design windows. We design the length of the journey light takes to reach a room.",
      },
      {
        type: "p",
        text: "Depth is the word we return to most in light reviews. The same quantity of daylight admitted through a flush pane of glass and through a one-metre-deep reveal produces two entirely different rooms. The flush pane delivers light like a fact; the deep reveal delivers it like a thought — graded, softened, tied to the time of day by the angle at which the sun clears the outer edge. This is ancient knowledge, held in every thick-walled building from Andalusia to Kyoto, and it costs nothing but the willingness to make walls thick.",
      },
      {
        type: "image",
        image: "journal-light-1",
        caption:
          "Daylight through windows with wooden frames and sheer white curtains.",
      },
      {
        type: "h2",
        text: "Shadow as the other half",
      },
      {
        type: "p",
        text: "The last point is the one clients find hardest to accept: good daylight design is mostly the design of shadow. A room lit evenly from every direction is a room with no time; the eye finds no rest and the mind reads the space as artificial regardless of how much sun was admitted. We design the dark first — where the light will not reach, and when — so that the lit parts have something to be against. In the Obsidian House this became explicit: the house is dark so that its moments of light can be events.",
      },
      {
        type: "p",
        text: "None of this requires technology, though we use simulation to check ourselves. It requires only that light be treated as a material from the first sketch — with samples, with mock-ups, with the same seriousness given to stone or steel. The buildings that result share one quality: their occupants always know what time it is, and roughly what season, without looking at anything at all.",
      },
      {
        type: "quote",
        text: "A room lit evenly from every direction is a room with no time in it.",
      },
    ],
  },
  {
    slug: "adaptive-reuse",
    seoDescription: "Amara Jensen examines adaptive reuse and the future of cities, exploring embodied carbon, heritage buildings and the architectural value of working with time.",
    imageAlt: "White terraced houses and exterior steps along a cobbled lane",
    title: "Adaptive Reuse and the Future of Cities",
    category: "Architecture",
    categorySlug: "architecture",
    excerpt:
      "The most sustainable building is the one already standing. The most interesting one usually is, too.",
    date: "2026-08-28",
    minutes: 6,
    image: "journal-adapt",
    author: "Amara Jensen",
    role: "Interior Architect",
    body: [
      {
        type: "p",
        text: "For most of the profession's history, an architect's commission implied a demolition. The twentieth century treated existing buildings as obstructions — obsolete stock awaiting the clarity of the new. That assumption has quietly collapsed. We now build most of our work within structures that already exist, and we have found it to be the richer half of the discipline.",
      },
      {
        type: "p",
        text: "The carbon argument is settled and well known: the greenest structure is the one whose concrete was poured decades ago, whose embodied carbon has already been spent. But the argument that moves clients is aesthetic. An old building brings something no budget can buy into a new one: time. Ceilings scarred by removed partitions, brick that has taken a century of weather, a floor worn into shallow valleys by footsteps — these are not defects to be corrected. They are the only ornaments we cannot fabricate.",
      },
      {
        type: "quote",
        text: "Demolition is the only irreversible act in architecture. Everything else can be revised.",
      },
      {
        type: "p",
        text: "Our method in reuse projects is a rule of restraint: touch the existing building only where the new program absolutely requires it, and make every touch legible. In Residence 08, the new oak lining stands forty millimetres clear of the Georgian plaster — the two eras share the room but never merge, and the shadow gap between them is the most commented-upon detail in the house.",
      },
      {
        type: "image",
        image: "journal-adapt-1",
        caption:
          "White terraced houses with exterior steps and garage doors along a cobbled lane.",
      },
      {
        type: "p",
        text: "Cities are beginning to legislate what good practices already knew: demolition taxes, carbon accounting for retrofits, heritage floors in zoning. We welcome all of it, though our own motivation remains less regulatory than architectural. A building with a past has a character that must be negotiated with, and negotiation — with sites, with structures, with history — is where our best work has always come from.",
      },
      {
        type: "quote",
        text: "An old building brings the one thing no budget can buy: time.",
      },
    ],
  },
  {
    slug: "natural-stone",
    seoDescription: "Sofia Laurent considers the return of natural stone in architecture, from load-bearing limestone to the patience, mass and material honesty a quarry demands.",
    imageAlt: "Stone columns and arches framing a tiled walkway beside a garden",
    title: "The Return of Natural Stone",
    category: "Materials",
    categorySlug: "materials",
    excerpt:
      "After a century of thinness, architecture is remembering how to be heavy.",
    date: "2026-08-08",
    minutes: 5,
    image: "journal-stone",
    author: "Sofia Laurent",
    role: "Creative Director",
    body: [
      {
        type: "p",
        text: "Stone never left, exactly — but for fifty years it was demoted: thin veneers, simulated panels, the appearance of geology without its convictions. What we are seeing now is not a revival of the look but of the substance. Clients ask where the stone comes from. Quarries are named in meetings. Thickness is back.",
      },
      {
        type: "p",
        text: "The reasons are practical as much as aesthetic. A load-bearing stone wall regulates humidity, stores heat, absorbs sound, and will outlast every other component of the building including, probably, the building's purpose. Casa Solenne taught us this most completely: its metre-deep limestone walls hold the night's coolness through the Mediterranean afternoon without a single watt of machinery.",
      },
      {
        type: "quote",
        text: "Stone is the only material we specify that was already finished before the planet had life on it.",
      },
      {
        type: "image",
        image: "journal-stone-1",
        caption:
          "Stone columns and arches beside a tiled walkway and garden.",
      },
      {
        type: "p",
        text: "The discipline stone demands is patience. It arrives on a schedule set by geology and quarrying, it resists last-minute changes, and it punishes detailing that treats it as a surface rather than a mass. That resistance is precisely its value: a material that argues back keeps a project honest, and a wall that took ten million years to form is not easily value-engineered away.",
      },
    ],
  },
  {
    slug: "spatial-proportion",
    seoDescription: "Daniel Weber studies spatial proportion and the geometry of comfort, asking how room height, width and scale influence the way architecture feels to the body.",
    imageAlt: "Stepped concrete walls patterned with rows of square openings",
    title: "A Study of Spatial Proportion",
    category: "Research",
    categorySlug: "research",
    excerpt:
      "Why some rooms feel inevitable and others never settle — an inquiry into the geometry of comfort.",
    date: "2026-07-22",
    minutes: 6,
    image: "journal-proportion",
    author: "Daniel Weber",
    role: "Lead Architect",
    body: [
      {
        type: "p",
        text: "Proportion is the oldest subject in architecture and the least teachable. Every treatise from Vitruvius onward has attempted to fix it in numbers — golden sections, root rectangles, modular grids — and every generation of architects discovers that the numbers are necessary and insufficient. A room can satisfy every canonical ratio and still feel wrong. So we keep studying it, project by project, because proportion is where mathematics meets the body.",
      },
      {
        type: "p",
        text: "Our working observations are modest but persistent. Rooms read as calm when their height relates simply to their shorter wall — a ratio near two to one, or decisively not near it; the ambiguity zone around 1.4 to 1.6 is where restlessness lives. Long rooms comfort; wide rooms convene. And ceiling height is felt relative to the largest object in the room, which means the same three metres can feel generous over a bed and oppressive over a dinner table for twelve.",
      },
      {
        type: "quote",
        text: "Proportion is not seen. It is inferred — the body doing arithmetic it never went to school for.",
      },
      {
        type: "image",
        image: "journal-proportion-1",
        caption:
          "Stepped concrete walls patterned with rows of square openings.",
      },
      {
        type: "p",
        text: 'The test we trust most is the simplest: stand in the finished room and imagine it ten percent larger in each direction. If that imagined room is better, we have sized it wrong. A rightly proportioned room is not improved by its own enlargement — a strange, strong test, and the closest we have come to a definition of what "inevitable" means in architecture.',
      },
      {
        type: "quote",
        text: "A rightly proportioned room is not improved by its own enlargement.",
      },
    ],
  },
  {
    slug: "slower-hospitality",
    seoDescription: "Amara Jensen explores slower hospitality design, tracing how light, thresholds, materials and guest journeys create hotels that give people time to rest.",
    imageAlt: "A timber-lined stairway with metal handrails and tall windows",
    title: "Designing for a Slower Hospitality Experience",
    category: "Interiors",
    categorySlug: "interiors",
    excerpt:
      "The best hotels no longer try to impress their guests. They try to decelerate them.",
    date: "2026-07-03",
    minutes: 5,
    image: "journal-hospitality",
    author: "Amara Jensen",
    role: "Interior Architect",
    body: [
      {
        type: "p",
        text: "Luxury hospitality spent three decades competing on intensity — taller lobbies, brighter art, more services, faster Wi-Fi. A countercurrent is now unmistakable, and the Quiet Hotel in Kyoto is our contribution to it: hotels designed not to stimulate their guests but to slow them down, with slowneness treated as the actual amenity.",
      },
      {
        type: "p",
        text: "Deceleration is designed through friction, applied with surgical care. A low door forces a bow. A narrow, dim corridor slows the stride. A tea prepared in the room takes eleven minutes and cannot be hurried. None of these inconveniences would survive a focus group, and every one of them is remembered a year later — because the guest does not experience them as obstacles but as the sensation of time thickening.",
      },
      {
        type: "quote",
        text: "The ultimate hotel amenity is the feeling of having more time than you do.",
      },
      {
        type: "image",
        image: "journal-hospitality-1",
        caption:
          "Timber-lined stairway with metal handrails and tall windows.",
      },
      {
        type: "p",
        text: 'Operators are learning to measure this. Nightly rates at deliberate hotels now consistently outperform their star classification, and review language has shifted from "beautiful" to words like "still", "rested" and "didn\'t want to leave". The lobby of the future may look suspiciously like nothing at all — a dim room, a bench, and eleven unhurried minutes.',
      },
    ],
  },
  {
    slug: "inside-the-studio",
    seoDescription: "Freja Andersen shares life inside the ATELIER NOIR studio in Copenhagen, from cardboard models and material samples to the weekly reviews that shape our work.",
    imageAlt: "Logs and flowers arranged against a dark stone wall",
    title: "Inside the ATELIER NOIR Studio",
    category: "Studio Notes",
    categorySlug: "studio-notes",
    excerpt:
      "Models over renderings, samples over screens — a short tour of how the practice actually works.",
    date: "2026-06-19",
    minutes: 4,
    image: "journal-studio",
    author: "Freja Andersen",
    role: "Studio Coordinator",
    body: [
      {
        type: "p",
        text: "Visitors are usually surprised by the silence. Fourteen people work in a converted welding hall on Refshaleøen, and the loudest regular sound is a knife cutting cardboard. We build models the way other studios build slide decks — twenty or thirty per project, crude and fast — because a model argues honestly and a rendering always flatters.",
      },
      {
        type: "p",
        text: "The east wall is the sample library: stone, timber, plaster and metal, each material stored twice, new and deliberately aged. The ageing cabinet is the most consulted shelf in the studio. The middle of the hall belongs to the 1:50 models of live projects, which stay standing for the entire design phase so that anyone can walk past a building on their way to the coffee.",
      },
      {
        type: "quote",
        text: "A model argues honestly. A rendering always flatters.",
      },
      {
        type: "image",
        image: "journal-studio-2",
        caption:
          "Logs and flowers arranged against a dark stone wall.",
      },
      {
        type: "p",
        text: "Fridays end at four with a standing review open to the whole studio, where the only rule is that every project is shown as an open question rather than a finished answer. It is the appointment nobody misses, and — we suspect — the actual reason the work holds together.",
      },
    ],
  },
];

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(iso));

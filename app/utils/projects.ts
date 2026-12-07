export interface ProjectSummary {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: number;
  image: string;
}

export interface Project extends ProjectSummary {
  tags: string[];
  area: string;
  status: string;
  program: string;
  structure: string;
  duration: string;
  team: string;
  brief: string;
  seoDescription: string;
  concept: string;
  paragraphs: string[];
  materials: { name: string; color: string }[];
  gallery: { image: string; caption: string }[];
  related: string[];
}

export const projects: Project[] = [
  {
    slug: "obsidian-house",
    seoDescription: "Explore The Obsidian House in Copenhagen, a private residence by ATELIER NOIR shaped by shadow, concrete, blackened steel and carefully framed daylight.",
    title: "The Obsidian House",
    category: "Residential Architecture",
    location: "Copenhagen, Denmark",
    year: 2025,
    image: "project-obsidian",
    tags: ["residential"],
    area: "480 m²",
    status: "Completed 2025",
    program: "Private residence",
    structure: "Cast concrete, blackened steel",
    duration: "2021 — 2025",
    team: "E. Holm, D. Weber, L. Moretti",
    brief:
      "A private residence in northern Copenhagen, composed around shadow, mass and the measured arrival of daylight.",
    concept:
      "Mass held in shadow. Daylight treated as an event — anticipated, framed, never spilled.",
    paragraphs: [
      "The Obsidian House began with a contradiction: a family who wanted a dark house in one of the lightest cities in Europe. We took the brief literally, and seriously — asking whether darkness, handled with precision, could feel generous rather than oppressive.",
      "The plan is organised as a sequence of held moments. Rooms receive light from above and along their edges, never head-on. Basalt floors hold the low sun of late afternoon; blackened steel reflects just enough to keep every plane legible. From the street, the house reads as a single carved object. From within, it lives softly.",
      "The detailing is deliberately quiet. Junctions are shadow gaps rather than trims, and the palette is limited to four materials so that atmosphere, not decoration, carries each room.",
    ],
    materials: [
      {
        name: "Honed Basalt",
        color: "#1d1d1b",
      },
      {
        name: "Blackened Steel",
        color: "#2e2d2b",
      },
      {
        name: "Smoked Oak",
        color: "#4a3f35",
      },
      {
        name: "Clear Glass",
        color: "#c9c5bb",
      },
    ],
    gallery: [
      {
        image: "project-obsidian-1",
        caption:
          "A-frame cabin with a glazed front and timber deck among tall trees.",
      },
      {
        image: "project-obsidian-2",
        caption:
          "A-frame cabin with a glazed front and timber deck among tall trees.",
      },
      {
        image: "project-obsidian-3",
        caption:
          "A-frame cabin with a glazed front and timber deck among tall trees.",
      },
    ],
    related: ["casa-solenne", "residence-08"],
  },
  {
    slug: "casa-solenne",
    seoDescription: "Discover Casa Solenne in Mallorca, a residence by ATELIER NOIR built with local limestone, shaded courtyards and a quiet connection to the island landscape.",
    title: "Casa Solenne",
    category: "Private Residence",
    location: "Mallorca, Spain",
    year: 2025,
    image: "project-solenne",
    tags: ["residential"],
    area: "620 m²",
    status: "Completed 2025",
    program: "Private residence, guest house, landscape",
    structure: "Load-bearing limestone masonry",
    duration: "2021 — 2025",
    team: "S. Laurent, A. Jensen, F. Andersen",
    brief:
      "A Mediterranean residence built from the island itself — limestone, lime and patience — arranged around shade, courtyards and the slow movement of the sun.",
    concept:
      "A house that behaves like a landscape — thick, slow, and indifferent to weather.",
    paragraphs: [
      "Casa Solenne was designed for a family who split their year between Basel and the island, and who wanted the house to belong to Mallorca rather than to be merely located there. The answer was not a shape but a thickness: walls of local mares limestone nearly one metre deep, which hold the cool of the night long into the afternoon.",
      "The house is organised as five pavilions around three courtyards, so that daily life migrates with the sun — breakfast in the east garden, work in the shaded middle court, evenings on the west terrace under the olive trees. Every room opens fully to the landscape, yet the house never exposes itself to the neighbouring hills.",
      "Interiors continue the same geology: travertine floors, lime-plaster walls polished by hand, and joinery in olive wood cut from trees cleared on site.",
    ],
    materials: [
      {
        name: "Mares Limestone",
        color: "#d8cdb8",
      },
      {
        name: "Lime Plaster",
        color: "#e6dfd0",
      },
      {
        name: "Travertine",
        color: "#cbbfa9",
      },
      {
        name: "Olive Wood",
        color: "#6e5a41",
      },
    ],
    gallery: [
      {
        image: "project-solenne-1",
        caption:
          "Covered stone colonnade with tiled paving, arched openings and garden views.",
      },
      {
        image: "project-solenne-2",
        caption:
          "Covered stone colonnade with tiled paving, arched openings and garden views.",
      },
      {
        image: "project-solenne-3",
        caption:
          "Covered stone colonnade with tiled paving, arched openings and garden views.",
      },
    ],
    related: ["obsidian-house", "coastal-retreat"],
  },
  {
    slug: "quiet-hotel",
    seoDescription: "Explore The Quiet Hotel in Kyoto, an eighteen-room retreat by ATELIER NOIR shaped by cedar, plaster, washi paper and a measured approach to hospitality.",
    title: "The Quiet Hotel",
    category: "Hospitality",
    location: "Kyoto, Japan",
    year: 2024,
    image: "project-quiet",
    tags: ["hospitality"],
    area: "1,450 m²",
    status: "Completed 2024",
    program: "18-room boutique hotel, tea house, baths",
    structure: "Timber frame, shikkui plaster",
    duration: "2022 — 2024",
    team: "E. Holm, S. Laurent, D. Weber",
    brief:
      "An eighteen-room hotel in the hills east of Kyoto, designed around Japanese spatial restraint — shadow, timber, paper and the discipline of less.",
    concept:
      "Hospitality as choreography — light, sound and threshold tuned to lower the pulse.",
    paragraphs: [
      "The brief from the owners was a single sentence: a hotel where guests sleep better than they do at home. We answered it through subtraction. Corridors were narrowed then dimmed; ceilings were lowered toward the bedrooms; every room was arranged so that the bed faces a garden or a screen of cedar, never a screen of any other kind.",
      "The building follows a traditional module, but its construction is quietly contemporary — a timber frame wrapped in shikkui plaster, with washi-lined insets that turn each corridor into a slow gradient of lamplight. The baths occupy the lowest level, cut into the hillside, where stone carries the sound of water through the whole building.",
      "There is no lobby in the European sense. Arrival is a sequence: stone path, low door, tea prepared in silence. The hotel begins its work before the guest has checked in.",
    ],
    materials: [
      {
        name: "Shikkui Plaster",
        color: "#e3ded2",
      },
      {
        name: "Yoshino Cedar",
        color: "#8a6f52",
      },
      {
        name: "Kurama Stone",
        color: "#5c5a52",
      },
      {
        name: "Washi Paper",
        color: "#efe9da",
      },
    ],
    gallery: [
      {
        image: "project-quiet-1",
        caption: "Timber-lined stairway with metal handrails and tall windows.",
      },
      {
        image: "project-quiet-2",
        caption: "Timber-lined stairway with metal handrails and tall windows.",
      },
      {
        image: "project-quiet-3",
        caption: "Timber-lined stairway with metal handrails and tall windows.",
      },
    ],
    related: ["monolith-gallery", "coastal-retreat"],
  },
  {
    slug: "monolith-gallery",
    seoDescription: "Discover Monolith Gallery in Berlin, a cultural project by ATELIER NOIR where sculptural concrete, indirect daylight and a quiet sequence of rooms meet.",
    title: "Monolith Gallery",
    category: "Cultural Architecture",
    location: "Berlin, Germany",
    year: 2024,
    image: "project-monolith",
    tags: ["cultural", "commercial"],
    area: "2,400 m²",
    status: "Completed 2024",
    program: "Contemporary art gallery, archive, retail",
    structure: "Board-formed concrete",
    duration: "2022 — 2024",
    team: "D. Weber, L. Moretti, E. Holm",
    brief:
      "A privately owned cultural building in Berlin-Mitte, conceived as a single sculptural mass that light enters reluctantly and visitors leave slowly.",
    concept:
      "One mass, three cuts. Architecture that makes daylight work for its admission.",
    paragraphs: [
      "The clients — a private foundation with a demanding collection of large-scale sculpture — needed daylight without ever letting it touch the works. The resolution became the building itself: a board-formed concrete monolith sliced by three diagonal light shafts, each calculated to throw indirect light across the main hall at every hour of the working day.",
      "Circulation is deliberately longitudinal. Visitors move through the building as through a quarry, and the galleries reveal themselves in sequence rather than at a glance. A single top-lit hall at the centre holds the collection's heaviest works, its ceiling high enough for silence to acquire an acoustic texture.",
      "The retail and archive functions sit below grade, freeing the street level for a single recessed entrance — a low horizontal cut in the mass, found rather than announced.",
    ],
    materials: [
      {
        name: "Board-formed Concrete",
        color: "#8f8c84",
      },
      {
        name: "Etched Glass",
        color: "#d5d1c6",
      },
      {
        name: "Patinated Steel",
        color: "#4d4b45",
      },
      {
        name: "Terrazzo",
        color: "#a8a396",
      },
    ],
    gallery: [
      {
        image: "project-monolith-1",
        caption: "Stepped concrete exterior with rows of square openings beside a lawn.",
      },
      {
        image: "project-monolith-2",
        caption: "Stepped concrete exterior with rows of square openings beside a lawn.",
      },
      {
        image: "project-monolith-3",
        caption: "Stepped concrete exterior with rows of square openings beside a lawn.",
      },
    ],
    related: ["quiet-hotel", "residence-08"],
  },
  {
    slug: "residence-08",
    seoDescription: "Explore Residence 08 in London, a Georgian townhouse by ATELIER NOIR where fumed oak, heritage plaster and precise detailing connect two centuries of life.",
    title: "Residence 08",
    category: "Interior Architecture",
    location: "London, United Kingdom",
    year: 2023,
    image: "project-residence",
    tags: ["interior", "residential"],
    area: "320 m²",
    status: "Completed 2023",
    program: "Georgian townhouse refurbishment",
    structure: "Retained masonry, new oak lining",
    duration: "2022 — 2023",
    team: "A. Jensen, S. Laurent",
    brief:
      "The eighth in an ongoing series of London residences — a Georgian townhouse where heritage fabric and contemporary lining are held in deliberate tension.",
    concept:
      "Two hundred years, forty millimetres apart — history and the present as respectful strangers.",
    paragraphs: [
      "Residence 08 continues a series we began in 2016: one house per year, each an experiment in how a historic shell can host a contemporary life without pastiche. Here, a decaying 1820s terrace house in Islington kept its staircase, its cornices and its proportions — and received, inside them, a new structure of fumed oak.",
      "The oak lining is conceived as furniture at the scale of architecture. It carries the services, hides the storage, frames the art and measures the rooms, standing 40 millimetres clear of the original plaster so that the two centuries never actually touch. In the lower ground floor, the dig-out dining room is lined in Nero Marquina and lit only by a linear skylight along the garden wall.",
      "Nothing is polished. The brass is unlacquered and will darken with the family's hands; the oak is oiled once and left alone.",
    ],
    materials: [
      {
        name: "Fumed Oak",
        color: "#5b4a38",
      },
      {
        name: "Unlacquered Brass",
        color: "#9c7c4e",
      },
      {
        name: "Nero Marquina",
        color: "#211f1e",
      },
      {
        name: "Brushed Wool",
        color: "#8f887a",
      },
    ],
    gallery: [
      {
        image: "project-residence-1",
        caption:
          "White terraced houses with exterior steps and garage doors along a cobbled lane.",
      },
      {
        image: "project-residence-2",
        caption:
          "White terraced houses with exterior steps and garage doors along a cobbled lane.",
      },
      {
        image: "project-residence-3",
        caption:
          "White terraced houses with exterior steps and garage doors along a cobbled lane.",
      },
    ],
    related: ["obsidian-house", "monolith-gallery"],
  },
  {
    slug: "coastal-retreat",
    seoDescription: "Discover The Coastal Retreat near Lisbon, a family home by ATELIER NOIR designed with lime-washed masonry, cork and timber to weather the Atlantic coast.",
    title: "The Coastal Retreat",
    category: "Residential Architecture",
    location: "Lisbon, Portugal",
    year: 2023,
    image: "project-coastal",
    tags: ["residential"],
    area: "410 m²",
    status: "Completed 2023",
    program: "Private retreat, guest pavilion",
    structure: "Lime-washed masonry, timber",
    duration: "2021 — 2023",
    team: "L. Moretti, E. Holm, A. Jensen",
    brief:
      "A family retreat on the Atlantic coast west of Lisbon, built to be weathered by salt wind — and to look better for it.",
    concept:
      "Architecture as driftwood — a building designed to be finished by the weather.",
    paragraphs: [
      "The site faces the open Atlantic, and the clients — a surfer and a marine biologist — asked for a house that would not defend itself against the coast but would take its weather. Every exterior surface is therefore sacrificial by design: lime wash that streaks, lioz limestone that darkens with rain, cork that roughens in the salt wind.",
      "The plan is a low bar broken into three: the family house, a guest pavilion and a covered outdoor room between them, open to both north and south so the prevailing wind passes through rather than pushes against. Interiors are linen, cork and pale stone, kept deliberately dim against the strength of the light outside.",
      "After two winters, the house has already begun to look older than its years. This is not a flaw in the design. It is the design.",
    ],
    materials: [
      {
        name: "Lioz Limestone",
        color: "#d4c9b4",
      },
      {
        name: "White Lime Wash",
        color: "#eae4d6",
      },
      {
        name: "Cork",
        color: "#a98253",
      },
      {
        name: "Natural Linen",
        color: "#cfc7b4",
      },
    ],
    gallery: [
      {
        image: "project-coastal-1",
        caption:
          "Blue house raised above a wooded shoreline, viewed from the water.",
      },
      {
        image: "project-coastal-2",
        caption: "Blue house raised above a wooded shoreline, viewed from the water.",
      },
      {
        image: "project-coastal-3",
        caption:
          "Blue house raised above a wooded shoreline, viewed from the water.",
      },
    ],
    related: ["casa-solenne", "quiet-hotel"],
  },
];

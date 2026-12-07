export interface Service {
  slug: string;
  title: string;
  short: string;
  seoDescription: string;
  intro: string;
  capabilities: string[];
  process: { title: string; text: string }[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: "architecture",
    seoDescription: "Architecture by ATELIER NOIR in Copenhagen, from site studies and early concepts to construction, with careful materials and continuous design authorship.",
    title: "Architecture",
    short: "Concept to construction — complete architectural authorship.",
    intro:
      "Architecture at ATELIER NOIR is a slow and exact practice. We take on a small number of buildings each year and follow each one from the first site walk to the final joinery detail — because we believe authorship cannot be delegated.",
    capabilities: [
      "Architectural concept development",
      "Site and context analysis",
      "Spatial planning",
      "Design development and detailing",
      "Material selection and sampling",
      "Technical coordination",
      "Construction phase and delivery",
    ],
    process: [
      {
        title: "Observe",
        text: "We begin on site — reading light, ground, climate and the routines of the people who will live there.",
      },
      {
        title: "Imagine",
        text: "Concept options are tested as models and drawings, never as renderings alone. We choose direction with the client, not for them.",
      },
      {
        title: "Refine",
        text: "The chosen scheme is developed across every scale, from massing to the profile of a door handle.",
      },
      {
        title: "Realise",
        text: "We stay through procurement and construction, protecting the design intent to the last day on site.",
      },
    ],
    deliverables: [
      "Concept and feasibility studies",
      "Sketch and developed design packages",
      "Building permits and planning documentation",
      "Tender and construction documentation",
      "Site supervision and quality control",
      "Final documentation and handover",
    ],
    faqs: [
      {
        question:
          "Do you take projects at the very early stage — before land is purchased?",
        answer:
          "Yes. Some of our best projects began with a site evaluation. Understanding what a piece of ground wants to become is often the most valuable early work we do.",
      },
      {
        question: "Do you work with local engineers abroad?",
        answer:
          "Always. We bring the design leadership and collaborate with trusted local structural and mechanical engineers in each country.",
      },
    ],
    related: ["obsidian-house", "monolith-gallery"],
  },
  {
    slug: "interior-design",
    seoDescription: "Interior architecture by ATELIER NOIR in Copenhagen, bringing spatial planning, light, natural materials and bespoke joinery together for everyday life.",
    title: "Interior Architecture",
    short: "Interiors conceived as architecture, not decoration.",
    intro:
      "We do not decorate rooms; we compose them. Our interior work treats each room as a small building — with its own structure, climate, light and logic — and carries the same material discipline from the façade inward.",
    capabilities: [
      "Interior concepts and spatial layouts",
      "Material and colour palettes",
      "Lighting concepts and scenes",
      "Furniture, fixtures and finishes",
      "Bespoke joinery and interior detailing",
      "Art placement and styling",
    ],
    process: [
      {
        title: "Listen",
        text: "We start with how you actually live — mornings, work, guests, clutter — not with imagery.",
      },
      {
        title: "Compose",
        text: "Layouts are tested against daily routines; palettes are built from physical samples, never screens.",
      },
      {
        title: "Prototype",
        text: "Key details — a wall, a handle, a light — are mocked up at full scale before commitment.",
      },
      {
        title: "Complete",
        text: "We install with our own hands where possible, and adjust the final lighting scenes room by room.",
      },
    ],
    deliverables: [
      "Interior concept documentation",
      "Spatial plans and elevations",
      "Material and finish schedules",
      "Custom joinery drawings and prototypes",
      "Lighting design and scene setting",
      "FF&E specification and procurement",
    ],
    faqs: [
      {
        question: "Can you work within an existing building we already own?",
        answer:
          "Frequently. Residence 08 is exactly this — contemporary insertion within a heritage shell.",
      },
      {
        question: "Do you manage procurement of furniture and finishes?",
        answer:
          "Yes, we offer full specification and procurement support, working with a network of European workshops.",
      },
    ],
    related: ["residence-08", "quiet-hotel"],
  },
  {
    slug: "hospitality",
    seoDescription: "Hospitality design by ATELIER NOIR, creating considered hotels and restaurants through guest journeys, spatial identity, operational planning and detail.",
    title: "Hospitality Design",
    short: "Hotels and restaurants designed as experiences with a pulse.",
    intro:
      "Hospitality is architecture under performance conditions. A hotel must move a guest emotionally and operate flawlessly at 7 a.m. with full occupancy. We design both at once — the atmosphere and the machinery behind it.",
    capabilities: [
      "Boutique hotels and resorts",
      "Restaurants and bars",
      "Guest journey and experience design",
      "Spatial identity and narrative",
      "Operational and back-of-house planning",
      "Material and lighting strategies for intensive use",
    ],
    process: [
      {
        title: "Define",
        text: "We work with owners to define the guest experience in words before any drawings — who comes, what they feel, what they remember.",
      },
      {
        title: "Script",
        text: "The guest journey is mapped minute by minute, from arrival to checkout, and the building is designed to carry that script.",
      },
      {
        title: "Detail",
        text: "Materials are chosen for atmosphere first and endurance second — both are non-negotiable.",
      },
      {
        title: "Tune",
        text: "We return after opening to retune lighting, acoustics and furniture placement against real operation.",
      },
    ],
    deliverables: [
      "Concept and experience narrative",
      "Guest room and public area design",
      "Operational planning with consultants",
      "Material and lighting strategy",
      "Custom furniture design",
      "Post-opening tuning and review",
    ],
    faqs: [
      {
        question: "Do you design F&B concepts as well as the building?",
        answer:
          "We design the space that makes a concept work — flow, acoustics, light — and collaborate closely with kitchen and concept consultants.",
      },
      {
        question: "How early should an operator involve you?",
        answer:
          "Before the architect of record is even appointed, ideally. Experience decisions shape the building, not the other way around.",
      },
    ],
    related: ["quiet-hotel", "coastal-retreat"],
  },
  {
    slug: "spatial-strategy",
    seoDescription: "Spatial strategy by ATELIER NOIR in Copenhagen, using research, user journeys and feasibility studies to shape clear briefs before a building takes form.",
    title: "Spatial Strategy",
    short: "Research-led clarity for complex spatial questions.",
    intro:
      "Before a building, there is a question. Spatial strategy is our research practice — helping institutions, developers and brands understand what their space should do before deciding what it should look like.",
    capabilities: [
      "Spatial research and analysis",
      "User journey mapping",
      "Functional planning and brief development",
      "Spatial optimisation studies",
      "Experience mapping",
      "Concept development and testing",
    ],
    process: [
      {
        title: "Research",
        text: "Interviews, observation and data — we study how space is actually used, not how it is described.",
      },
      {
        title: "Frame",
        text: "Findings are distilled into a clear spatial question and a set of strategic options.",
      },
      {
        title: "Test",
        text: "Options are tested with stakeholders through diagrams, models and sometimes full-scale mock-ups.",
      },
      {
        title: "Brief",
        text: "The outcome is a brief precise enough that any good architect could design from it — though most clients ask us to continue.",
      },
    ],
    deliverables: [
      "Research reports and analysis",
      "Spatial briefs and functional programmes",
      "Option studies and test scenarios",
      "Experience and journey maps",
      "Feasibility and optimisation studies",
      "Design-stage handover documentation",
    ],
    faqs: [
      {
        question: "Is this service only for large organisations?",
        answer:
          "No — several private clients have used strategy studies to decide whether to buy, build or renovate.",
      },
      {
        question: "Can the strategy phase end without a building project?",
        answer:
          'Yes. An honest "do not build yet" is sometimes the most valuable deliverable we provide.',
      },
    ],
    related: ["monolith-gallery", "quiet-hotel"],
  },
  {
    slug: "creative-direction",
    seoDescription: "Creative direction by ATELIER NOIR, connecting architecture, identity, materials and imagery through one coherent design language from concept to opening.",
    title: "Creative Direction",
    short: "A coherent visual and material language across a whole project.",
    intro:
      "Large projects gather many hands — architects, brands, consultants, makers. Creative direction is the discipline that keeps them speaking one language, so the doorknob and the wayfinding and the wine list all feel authored by a single sensibility.",
    capabilities: [
      "Visual identity for spaces and places",
      "Art direction and imagery",
      "Material storytelling",
      "Spatial narratives and naming input",
      "Design consistency across disciplines",
      "Curation of artists and makers",
    ],
    process: [
      {
        title: "Distil",
        text: "We extract the project's core identity — usually already latent in the site, the client or the brief.",
      },
      {
        title: "Articulate",
        text: "The identity becomes a written and visual language: references, material boards, tonal guidance.",
      },
      {
        title: "Direct",
        text: "We review every discipline's output against that language, from signage to photography.",
      },
      {
        title: "Guard",
        text: "Through construction and opening, we protect the identity from the thousand small compromises.",
      },
    ],
    deliverables: [
      "Identity and narrative documents",
      "Art direction guidelines",
      "Material and mood direction boards",
      "Review and approval of external design work",
      "Artist and maker curation",
      "Final styling direction",
    ],
    faqs: [
      {
        question: "Do you replace our branding agency?",
        answer:
          "No — we sit between brand and building, translating identity into three dimensions alongside your agency.",
      },
      {
        question: "Can creative direction be added to an ongoing project?",
        answer:
          "Yes, though earlier is better. We regularly join projects to consolidate fragmented visual directions.",
      },
    ],
    related: ["casa-solenne", "residence-08"],
  },
];

export interface ProjectSummary {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: number;
  image: string;
}

export const projects: ProjectSummary[] = [
  {
    slug: "obsidian-house",
    title: "The Obsidian House",
    category: "Residential Architecture",
    location: "Copenhagen, Denmark",
    year: 2025,
    image: "project-obsidian",
  },
  {
    slug: "casa-solenne",
    title: "Casa Solenne",
    category: "Private Residence",
    location: "Mallorca, Spain",
    year: 2025,
    image: "project-solenne",
  },
  {
    slug: "quiet-hotel",
    title: "The Quiet Hotel",
    category: "Hospitality",
    location: "Kyoto, Japan",
    year: 2024,
    image: "project-quiet",
  },
  {
    slug: "monolith-gallery",
    title: "Monolith Gallery",
    category: "Cultural Architecture",
    location: "Berlin, Germany",
    year: 2024,
    image: "project-monolith",
  },
  {
    slug: "residence-08",
    title: "Residence 08",
    category: "Interior Architecture",
    location: "London, United Kingdom",
    year: 2023,
    image: "project-residence",
  },
  {
    slug: "coastal-retreat",
    title: "The Coastal Retreat",
    category: "Residential Architecture",
    location: "Lisbon, Portugal",
    year: 2023,
    image: "project-coastal",
  },
];

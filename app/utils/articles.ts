export interface ArticleSummary {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  minutes: number;
  image: string;
}

export const articles: ArticleSummary[] = [
  {
    slug: "architecture-of-silence",
    title: "The Architecture of Silence",
    category: "Architecture",
    excerpt:
      "Silence is not the absence of sound. It is a quality of space — and one that can be designed.",
    date: "2026-10-14",
    minutes: 8,
    image: "journal-silence",
  },
  {
    slug: "materiality",
    title: "Understanding Materiality in Contemporary Spaces",
    category: "Materials",
    excerpt:
      "Materials are not finishes. They are the building’s biography, written in advance.",
    date: "2026-09-30",
    minutes: 7,
    image: "journal-materiality",
  },
  {
    slug: "natural-light",
    title: "Designing with Natural Light",
    category: "Research",
    excerpt:
      "Daylight is the only material that costs nothing, cannot be bought afterwards, and decides everything.",
    date: "2026-09-12",
    minutes: 9,
    image: "journal-light",
  },
];

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(iso));

export interface Member {
  name: string;
  role: string;
  focus: string;
  bio: string;
}

export const team: Member[] = [
  {
    name: "Elias Holm",
    role: "Founding Director",
    focus: "Concept, cultural projects, studio direction",
    bio: "Elias founded the studio in 2013 after a decade with practices in Copenhagen and Basel. He leads concept development across all projects and keeps the studio’s insistence on building fewer things, better.",
  },
  {
    name: "Sofia Laurent",
    role: "Creative Director",
    focus: "Material direction, interiors, art direction",
    bio: "Sofia trained as an architect and worked as an art director before joining the studio in 2016. She holds the material language of every project, from the first sample wall to the final lighting scenes.",
  },
  {
    name: "Daniel Weber",
    role: "Lead Architect",
    focus: "Residential architecture, light studies, technical design",
    bio: "Daniel leads the studio’s residential work and its ongoing daylight research. He is the author of the standing rule that every project begins with a full-year sun study, not a floor plan.",
  },
  {
    name: "Amara Jensen",
    role: "Interior Architect",
    focus: "Interiors, adaptive reuse, hospitality",
    bio: "Amara leads interior architecture and the studio’s growing body of work within heritage buildings. She believes old buildings are collaborators, not containers, and details accordingly.",
  },
  {
    name: "Luca Moretti",
    role: "Project Architect",
    focus: "Project delivery, construction phase, Mediterranean projects",
    bio: "Luca joined from Milan in 2018 and leads construction phases across the studio’s southern European projects. He is usually found on site, defending a shadow gap.",
  },
  {
    name: "Freja Andersen",
    role: "Studio Coordinator",
    focus: "Studio operations, communications, research programme",
    bio: "Freja runs the studio’s operations and its internal research programme, including the weekly open review. She is the reason fourteen people in one hall move like one practice.",
  },
];

export const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

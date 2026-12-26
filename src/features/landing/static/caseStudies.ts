import { landingProjects } from "./landingData";

// Each product's own primary, sampled from its screenshot, with the text colour
// that reads best on it. Same order as landingProjects.
const COLORS = [
  { color: "#3b63d6", ink: "#ffffff" }, // Media Monitoring: blue
  { color: "#f26a2a", ink: "#121212" }, // AI Search: coral
  { color: "#0a84c6", ink: "#121212" }, // LSP: blue
  { color: "#17a2b8", ink: "#121212" }, // Cost Control: teal
  { color: "#ffc60d", ink: "#121212" }, // Sipadatasih: yellow
  { color: "#ea5d31", ink: "#121212" }, // Casetudy: orange
];

export const caseStudies = landingProjects.map((project, index) => ({
  ...project,
  index,
  ...COLORS[index],
  slug: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));

export type CaseStudy = (typeof caseStudies)[number];

export interface ProjectText {
  category: string;
  description: string;
}

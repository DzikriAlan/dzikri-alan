import { landingProjects } from "./landingData";

// Colours are deep shades of each product's own primary (sampled from its
// screenshot), so white text stays readable. Same order as landingProjects.
const COLORS = [
  "#1b3372", // Media Monitoring: blue
  "#1c1c1f", // Trendnow AI: black and white
  "#6b2c17", // AI Search: coral
  "#5c2318", // Smartboard: brick
  "#0a466b", // LSP: blue
  "#0b5361", // Cost Control: teal
  "#453a22", // Sipadatasih: olive
  "#8c2f10", // Casetudy: orange
];

export const caseStudies = landingProjects.map((project, index) => ({
  ...project,
  index,
  color: COLORS[index],
  slug: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));

export type CaseStudy = (typeof caseStudies)[number];

export interface ProjectText {
  category: string;
  description: string;
}

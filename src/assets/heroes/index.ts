import home from "./home.jpg";
import projects from "./projects.jpg";
import experience from "./experience.jpg";
import certifications from "./certifications.jpg";
import about from "./about.jpg";
import caseStudies from "./case-studies.jpg";

/**
 * Hero background images for the top-level pages.
 * Case study covers live in the `image` frontmatter field of each Markdown file.
 */
export const PAGE_HEROES = {
  home,
  projects,
  experience,
  certifications,
  about,
  caseStudies,
} as const;

export const DEFAULT_HERO = home;

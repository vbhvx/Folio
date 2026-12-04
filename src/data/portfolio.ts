import { navigation, siteConfig, socialLinks } from "@/config/site";
import { allProjects, getProjectBySlug } from "@/data/projects";
import { aboutContent } from "@/data/site";

export const PORTFOLIO = {
  site: siteConfig,
  navigation,
  about: aboutContent,
  allProjects,
  socialLinks,
} as const;

export { getProjectBySlug };

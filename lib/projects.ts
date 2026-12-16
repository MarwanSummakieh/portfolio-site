import { gameProjects, type GameProject } from "./gameJourney";

export const projectHref = (slug: string) => (slug === "pc1" ? "/pc1" : `/devlog/${slug}`);

export const findProject = (slug: string) => gameProjects.find((p) => p.slug === slug)!;

const isSource = (link: { label: string; href: string }) => link.href.includes("github.com") && !link.label.startsWith("Download");

/** Links to play, download or watch, and links to source code, kept apart. */
export const splitLinks = (project: GameProject) => ({
  play: project.links?.filter((l) => !isSource(l)) ?? [],
  source: project.links?.filter(isSource) ?? [],
});

export const games = gameProjects.filter((p) => p.category === "games");

import ProjectRow from "@/components/site/ProjectRow";
import { listedProjects } from "@/lib/gameJourney";

export const metadata = {
  title: "All projects | Marwan Summakieh",
  description: "Every project and game Marwan Summakieh has published, newest first.",
};

const years = [...new Set(listedProjects.map((p) => p.year))].sort((a, b) => (b ?? 0) - (a ?? 0));

export default function AllProjectsPage() {
  return (
    <div className="shell pb-24 pt-10 sm:pt-14">
      <h1 className="display text-5xl sm:text-6xl">All projects</h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-8 text-cream-dim">Games, PC1, software and research in one list, newest first.</p>
      {years.map((year) => (
        <section key={year} className="mt-14">
          <h2 className="display mb-5 text-3xl">{year}</h2>
          {listedProjects
            .filter((p) => p.year === year)
            .map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
        </section>
      ))}
    </div>
  );
}

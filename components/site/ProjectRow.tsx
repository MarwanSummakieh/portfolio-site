import Link from "next/link";
import type { GameProject } from "@/lib/gameJourney";
import { projectHref, splitLinks } from "@/lib/projects";

/** One project as a line in a list. */
export default function ProjectRow({ project }: { project: GameProject }) {
  const { play, source } = splitLinks(project);
  const links = [...play.slice(0, 1), ...source.slice(0, 1)];
  return (
    <article className="grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[5fr,7fr]">
      <div>
        <h3 className="display text-2xl">
          <Link href={projectHref(project.slug)} className="link">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-cream-mute">
          {project.status}, {project.year}
        </p>
      </div>
      <div>
        <p className="max-w-[62ch] text-base leading-7">{project.hook ?? project.summary}</p>
        <p className="mt-2 max-w-[62ch] text-sm leading-6 text-cream-mute">{project.tech.slice(0, 7).join(", ")}</p>
        {links.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                {l.label.replace("GitHub repository", "Source on GitHub")}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

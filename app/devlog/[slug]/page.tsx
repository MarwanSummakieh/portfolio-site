import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gameProjects, listedProjects } from "@/lib/gameJourney";
import { themeVars } from "@/lib/gameTheme";
import { projectHref, splitLinks } from "@/lib/projects";

const imageMap: Record<string, { src: string; alt: string }[]> = {
  "ninja-fishing-vr": [
    { src: "/reel-deal/reel-deal-slicing.webp", alt: "Reel Deal gameplay slicing scene" },
    { src: "/reel-deal/reel-deal-table-loop.webp", alt: "Reel Deal gameplay table scene" },
    { src: "/reel-deal/reel-deal-watch-ui.webp", alt: "Reel Deal wristwatch interface" },
  ],
  "detective-rivers": [
    { src: "/work/rivers-dialogue.webp", alt: "A conversation with Irwin McClain, a suspect in a fox mask, with the dialogue box below him" },
    { src: "/work/rivers-menu.webp", alt: "The main menu, laid out on a desk: a book for settings, papers for play and a lamp for quit" },
    { src: "/work/rivers-kaleidoscope.webp", alt: "The kaleidoscope, where clues and statements on two rings are combined into a question" },
    { src: "/work/rivers-clue.webp", alt: "Inspecting a note on a table, with a card describing the clue and a clock showing the time it costs" },
    { src: "/work/rivers-lounge.webp", alt: "The detective standing over the covered body in the lounge carriage" },
    { src: "/work/rivers-deck.webp", alt: "The detective smoking on the open side of the train at sunset, with the sea behind him" },
  ],
  aphotic: [
    { src: "/work/aphotic-swim.webp", alt: "The diver swimming backwards with her flashlight pointing the other way" },
    { src: "/work/aphotic-monster.webp", alt: "A huge sea creature with open jaws above the diver" },
    { src: "/work/aphotic-cave.webp", alt: "The diver swimming past kelp and rock formations" },
    { src: "/work/aphotic-vent.webp", alt: "A hydrothermal vent in the Unity editor, with the area it pushes the diver through drawn as lines" },
  ],
  "klub-quest": [
    { src: "/work/klub-quest-run.webp", alt: "A crowd of friends running down a neon street, with the score and combo at the top" },
    { src: "/work/klub-quest-start.webp", alt: "The start of a run, with one friend ahead in the next lane" },
    { src: "/work/klub-quest-obstacles.webp", alt: "The obstacles: bikes, a pram, a hydrant, a bin and a bench" },
    { src: "/work/klub-quest-editor.webp", alt: "The level in the Unity editor, with the three lanes and the beats marked along them" },
  ],
  "murder-most-inconvenient": [
    { src: "/work/murder-carriage.webp", alt: "The detective walking down a train carriage, seen with the follow camera" },
    { src: "/work/murder-lounge.webp", alt: "Side view of the lounge carriage with a suspect seated at a table" },
    { src: "/work/murder-notebook.webp", alt: "The detective's notebook with filters, a list of testimony and a note field" },
    { src: "/work/murder-exterior.webp", alt: "The carnival train from outside, with a circus tent and ferris wheel behind it" },
  ],
  "neon-frontier": [
    { src: "/work/neon-frontier.webp", alt: "Neon Frontier: the Vanguard starting base with the command console and minimap" },
    { src: "/work/neon-frontier-combat.webp", alt: "Neon Frontier: tank combat near a river crossing" },
    { src: "/work/neon-frontier-airfield.webp", alt: "Neon Frontier: four aircraft parked on their pads beside the airfield runway" },
  ],
  storyroom: [{ src: "/work/storyroom-editor.webp", alt: "The Storyroom workspace with the manuscript editor, story bible and scene chat" }],
};

// PC1 has its own page; next.config.ts redirects /devlog/pc1 there.
export function generateStaticParams() {
  return listedProjects.filter((p) => p.slug !== "pc1").map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = gameProjects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.title} | Marwan Summakieh` : "Project",
    description: project?.hook ?? project?.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = gameProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const isGame = project.category === "games";
  const { play, source } = splitLinks(project);
  const media = (imageMap[slug] ?? []).filter((image) => image.src !== project.image?.src);
  const related = gameProjects.filter((p) => p.slug !== slug && p.category === project.category).slice(0, 4);

  return (
    <>
      <section className={isGame ? "themed" : ""} style={isGame ? themeVars(slug) : undefined}>
        <div className="shell grid gap-x-12 gap-y-6 pb-12 pt-10 sm:pt-14 lg:grid-cols-[6fr,6fr]">
          <div>
            <h1 className="display text-4xl sm:text-6xl">{project.title}</h1>
            <p className={`mt-4 text-sm font-semibold ${isGame ? "text-[color:var(--accent)]" : "text-cream-mute"}`}>
              {project.status}, {project.year}
            </p>
          </div>
          <div className="lg:pt-2">
            <p className="max-w-[62ch] text-lg leading-8">{project.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {[...play, ...source].map((link, i) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn" : "btn-line"}>
                  {link.label.replace("GitHub repository", "Source on GitHub")}
                </a>
              ))}
            </div>
          </div>
        </div>
        {project.image && (
          <div className="shell pb-12">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={1600}
              height={900}
              priority
              sizes="(min-width: 1344px) 1280px, 100vw"
              className="h-auto w-full rounded-2xl"
            />
          </div>
        )}
      </section>

      <section className="shell grid gap-x-14 gap-y-12 pb-20 pt-16 lg:grid-cols-[8fr,4fr]">
        <div>
          <h2 className="display text-3xl">{isGame ? "My part" : "The idea"}</h2>
          <p className="mt-5 max-w-[62ch] text-xl leading-9">{project.focus}</p>
          <h2 className="display mt-14 text-3xl">{isGame ? "What I worked on" : "What it does"}</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="py-4 text-base leading-7">
                {outcome}
              </li>
            ))}
          </ul>
        </div>
        <aside className="space-y-8 text-base leading-7">
          <div>
            <h2 className="font-bold">Made with</h2>
            <p className="mt-1.5 text-cream-dim">{project.tech.join(", ")}</p>
          </div>
          {project.note && (
            <div>
              <h2 className="font-bold">Good to know</h2>
              <p className="mt-1.5 text-cream-dim">{project.note}</p>
            </div>
          )}
          {related.length > 0 && (
            <div>
              <h2 className="font-bold">{isGame ? "More games" : "More like this"}</h2>
              <ul className="mt-1.5 space-y-1.5">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={projectHref(p.slug)} className="link">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {media.length > 0 && (
        <section className="shell pb-24" aria-label="Pictures">
          <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {media.map((image, i) => (
              <li key={image.src} className={media.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}>
                <div className="relative aspect-video overflow-hidden rounded-xl bg-tint">
                  <Image src={image.src} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-3 max-w-[70ch] text-sm leading-6 text-cream-mute">{image.alt}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { themeVars } from "@/lib/gameTheme";
import { games, splitLinks } from "@/lib/projects";

export const metadata = {
  title: "Games | Marwan Summakieh",
  description:
    "Games by Marwan Summakieh: Detective Rivers, Aphotic and Klub Quest from DADIU, the strategy game Neon Frontier, and the VR fishing game Reel Deal.",
};

export default function GamesPage() {
  return (
    <>
      <section className="shell pb-12 pt-10 sm:pt-14">
        <h1 className="display text-5xl sm:text-6xl">Games</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-8 text-cream-dim">
          Mystery, horror, rhythm, strategy and VR, all made in Unity with C#. Klub Quest runs in the browser. Detective Rivers, Aphotic and Neon Frontier
          are free downloads for Windows.
        </p>
      </section>

      {games.map((game, i) => {
        const { play, source } = splitLinks(game);
        const action = play[0] ?? source[0];
        return (
          <article key={game.slug} id={game.slug} style={themeVars(game.slug)} className="themed scroll-mt-16">
            <div className={`grid ${game.image ? "lg:min-h-[36rem] lg:grid-cols-[5fr,7fr]" : ""}`}>
              {game.image && (
                <div className="relative aspect-video lg:order-2 lg:aspect-auto">
                  <Image
                    src={game.image.src}
                    alt={game.image.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className={`object-cover ${game.image.center ? "object-center" : "object-left-top"}`}
                  />
                </div>
              )}
              <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-84rem)/2+2rem))] lg:pr-12">
                <h2 className="display text-3xl sm:text-4xl xl:text-5xl">{game.title}</h2>
                <p className="mt-4 text-sm font-semibold text-[color:var(--accent)]">
                  {game.status}, {game.year}
                </p>
                <p className="mt-5 max-w-[54ch] text-lg leading-8">{game.hook}</p>
                <p className="mt-4 max-w-[54ch] text-sm leading-6">{game.tech.slice(0, 6).join(", ")}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={action.href} target="_blank" rel="noopener noreferrer" className="btn">
                    {action.label.replace("GitHub repository", "Source on GitHub")}
                  </a>
                  <Link href={`/devlog/${game.slug}`} className="btn-line">
                    What I built
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}

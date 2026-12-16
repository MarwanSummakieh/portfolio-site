import Image from "next/image";
import Link from "next/link";
import GameShelf, { type ShelfGame } from "@/components/site/GameShelf";
import Pc1Home from "@/components/pc1/Pc1Home";
import { profileContent } from "@/lib/profile";
import { findProject, projectHref } from "@/lib/projects";

const shelf: ShelfGame[] = [
  {
    slug: "detective-rivers",
    title: "Detective Rivers",
    facts: "Graduation game, DADIU 2026",
    about: "A murder mystery on a train, made by a team of 16. Search the carriages, question the suspects and accuse someone before time runs out.",
    mine: "I programmed the conversations: the dialogue with its voice lines, the dial you choose questions with, and parts of the menus.",
    image: { src: "/work/rivers-deck.webp", alt: "The detective smoking on the open side of the train at sunset, with the sea behind him" },
    action: { label: "Download on itch.io", href: "https://rattic-games.itch.io/detective-rivers-the-final-act" },
  },
  {
    slug: "neon-frontier",
    title: "Neon Frontier",
    facts: "My own game, 2026",
    about: "A real-time strategy game for one player, with two factions and 52 kinds of units and buildings. The Windows demo is free.",
    mine: "I programmed the whole match, from the first building to victory: economy, production, fog of war, aircraft and opponents at three difficulty levels.",
    image: { src: "/work/neon-frontier.webp", alt: "A base in Neon Frontier with the command console and minimap along the bottom", position: "center top" },
    action: { label: "Download the demo", href: "https://github.com/MarwanSummakieh/neon-frontier/releases/latest" },
  },
  {
    slug: "aphotic",
    title: "Aphotic",
    facts: "Vertical slice, DADIU 2026",
    about: "Underwater horror in 2.5D, made by a team of 16. Your light shows you the way, and shows the monster where you are.",
    mine: "I programmed the swimming and the underwater vents, and was one of three writers on the story.",
    image: { src: "/work/aphotic-swim.webp", alt: "The diver swimming backwards through murky water with her flashlight pointing the other way", position: "62% center" },
    action: { label: "Download on itch.io", href: "https://rattic-games.itch.io/aphotic" },
  },
  {
    slug: "ninja-fishing-vr",
    title: "Reel Deal",
    facts: "VR, DTU 2026",
    about: "A VR fishing game made in 13 weeks by a student group. Catch a fish, slice it with a katana, sell it and upgrade your gear.",
    mine: "I was the main programmer on hooking the fish, built the tutorial, and worked on the wristwatch that holds the shop and your collection.",
    image: { src: "/reel-deal/reel-deal-slicing.webp", alt: "Slicing a large fish with a katana on a fishing boat" },
    action: { label: "Source on GitHub", href: "https://github.com/MarwanSummakieh/ReelDeal" },
  },
  {
    slug: "klub-quest",
    title: "Klub Quest",
    facts: "Game jam, DADIU 2026",
    about: "A rhythm runner about gathering the boys on the way to the club. It plays in your browser.",
    mine: "I programmed the lane switching, the scoring on the beat, and the music that grows with every friend you pick up.",
    image: { src: "/work/klub-quest-run.webp", alt: "A crowd of friends running down a neon street, with the score and combo at the top" },
    action: { label: "Play on itch.io", href: "https://rattic-games.itch.io/klubquest" },
  },
  {
    slug: "murder-most-inconvenient",
    title: "Murder Most Inconvenient",
    facts: "Prototype, 2026",
    about: "A detective prototype on a carnival train, made by two developers. Question three suspects, then accuse one. Get it wrong and the case stays open.",
    mine: "I made the train you walk through, the camera, and the first version of the notebook.",
    image: { src: "/work/murder-carriage.webp", alt: "The detective walking down a train carriage with pink sofas and carnival bunting" },
    action: { label: "Source on GitHub", href: "https://github.com/MarwanSummakieh/murder-most-inconvenient" },
  },
];

const software = [
  { slug: "trader", line: "A bot that trades funds and crypto day and night, with paper money. You can watch its dashboard live." },
  { slug: "storyroom", line: "Write a novel together, live, in the same scene." },
  { slug: "prosthetic-vision", line: "My master's thesis: what a retinal implant could show you as you walk through a building." },
];

const github = profileContent.socials.find((s) => s.label === "GitHub")!;

export default function Home() {
  return (
    <>
      <section className="shell grid items-center gap-x-12 gap-y-7 pb-6 pt-6 sm:pt-10 lg:grid-cols-[7fr,5fr]">
        <div>
          <h1 className="display text-[2.1rem] sm:text-5xl xl:text-[3.4rem]">I make games, and I&apos;m building the console to play them on.</h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-8 text-cream-dim">
            I&apos;m Marwan Summakieh, a game developer in Copenhagen. This year I made three games with a team of 16 at DADIU and released a strategy
            game of my own. I&apos;m open to jobs in gameplay, UI and tools.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Contact me
            </Link>
            <a href={github.href} target="_blank" rel="noopener noreferrer" className="btn-line">
              GitHub
            </a>
          </div>
        </div>
        <Image
          src="/brand/marwan-mark.webp"
          alt="MARWAN, a wildstyle graffiti piece"
          width={1214}
          height={402}
          priority
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="order-first w-full max-w-[20rem] lg:order-none lg:max-w-none"
        />
      </section>

      <section className="shell pb-20" aria-label="Games">
        <GameShelf games={shelf} />
        <p className="mt-6 text-base">
          <Link href="/games" className="link font-semibold">
            All games and prototypes
          </Link>
        </p>
      </section>

      <section id="pc1" className="themed periwinkle">
        <div className="shell py-20 sm:py-24">
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2 lg:items-end">
            <h2 className="display text-4xl sm:text-5xl">PC1 is a games console I&apos;m making from a PC</h2>
            <p className="max-w-[58ch] text-lg leading-8 text-cream-dim">
              It starts straight into an interface I built in Godot, on a Linux system of its own. You install games, play, browse the web and manage files
              with a controller, and never see a desktop.
            </p>
          </div>
          <div className="mt-10">
            <Pc1Home />
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/pc1" className="btn">
              See how PC1 works
            </Link>
            <Link href="/pc1#why-not-steamos" className="btn-line">
              Why not SteamOS?
            </Link>
          </div>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-16 py-20 sm:py-24 lg:grid-cols-2">
        <div>
          <h2 className="display text-3xl sm:text-4xl">Software and research</h2>
          <ul className="mt-8">
            {software.map(({ slug, line }) => (
              <li key={slug} className="border-t border-line py-5">
                <h3 className="text-lg font-bold">
                  <Link href={projectHref(slug)} className="link">
                    {findProject(slug).title}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-base leading-7 text-cream-dim">{line}</p>
              </li>
            ))}
          </ul>
          <Link href="/work" className="btn mt-4">
            See all work
          </Link>
        </div>
        <div>
          <h2 className="display text-3xl sm:text-4xl">Where I&apos;ve worked and studied</h2>
          <dl className="mt-8">
            {[
              ...profileContent.experiences.map((e) => ({ name: e.company, what: e.role, when: e.period })),
              ...profileContent.education.map((e) => ({ name: e.school, what: e.degree, when: e.period })),
            ].map((row) => (
              <div key={row.name} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[1fr,auto]">
                <dt className="text-lg font-bold">{row.name}</dt>
                <dd className="text-sm text-cream-mute sm:pt-1">{row.when}</dd>
                <dd className="text-base text-cream-dim sm:col-span-2">{row.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

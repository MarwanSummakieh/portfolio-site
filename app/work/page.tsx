import Image from "next/image";
import Link from "next/link";
import ProjectRow from "@/components/site/ProjectRow";
import { gameProjects } from "@/lib/gameJourney";
import { profileContent } from "@/lib/profile";

export const metadata = {
  title: "Work | Marwan Summakieh",
  description: "Software, research and company work by Marwan Summakieh: the trading bot Trader, web platforms, cloud tools, a realtime writing app and an MSc thesis.",
};

const newestFirst = (a: (typeof gameProjects)[number], b: (typeof gameProjects)[number]) => (b.year ?? 0) - (a.year ?? 0);
const software = gameProjects.filter((p) => p.category === "software").sort(newestFirst);
const research = gameProjects.filter((p) => p.category === "research").sort(newestFirst);
const lead = software.find((p) => p.slug === "trader")!;

// DADIU is game work, so it is on the home and games pages instead.
const jobs = profileContent.experiences.filter((e) => e.company !== "DADIU");

const sections = [
  { id: "software", label: "Software" },
  { id: "companies", label: "Companies" },
  { id: "research", label: "Research" },
];

export default function WorkPage() {
  return (
    <div className="shell pb-24 pt-10 sm:pt-14">
      <h1 className="display text-5xl sm:text-6xl">Work</h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-8 text-cream-dim">
        The software I build and run myself, what I&apos;ve done for companies, and my research at DTU.
      </p>
      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="link">
            {s.label}
          </a>
        ))}
      </nav>

      <section id="software" className="scroll-mt-20 pt-16">
        <h2 className="display text-3xl sm:text-4xl">Software</h2>
        <article className="mt-8 rounded-2xl bg-tint p-6 sm:p-10">
          <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[7fr,5fr]">
            <figure>
              <Image
                src={lead.image!.src}
                alt={lead.image!.alt}
                width={1600}
                height={922}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full rounded-lg"
              />
              <figcaption className="mt-3 text-sm leading-6 text-cream-mute">
                The crypto side in December 2026, with simulated money. It is ahead and the stock side is behind; the live dashboard shows both.
              </figcaption>
            </figure>
            <div>
              <h3 className="display text-3xl sm:text-4xl">{lead.title}</h3>
              <p className="mt-4 text-lg leading-8">
                A bot that researches and trades on its own, with paper money. It runs day and night on my home server: funds on Alpaca&apos;s paper account,
                and crypto on a simulator I wrote.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-cream-dim marker:text-cream-mute">
                <li>Writes down every order before sending it, so a restart in the middle of a trade can be recovered</li>
                <li>Stops trading when the account holds something it doesn&apos;t recognise</li>
                <li>Tests strategies on years of past prices, including what the trades would have cost</li>
              </ul>
              <p className="mt-4 text-sm leading-6 text-cream-mute">{lead.tech.join(", ")}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={lead.links![0].href} target="_blank" rel="noopener noreferrer" className="btn">
                  Open the live dashboard
                </a>
                <Link href={`/devlog/${lead.slug}`} className="btn-line">
                  How it works
                </Link>
              </div>
            </div>
          </div>
        </article>
        <div className="mt-10">
          {software
            .filter((p) => p !== lead)
            .map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
        </div>
      </section>

      <section id="companies" className="scroll-mt-20 pt-16">
        <h2 className="display text-3xl sm:text-4xl">Companies</h2>
        <div className="mt-8">
          {jobs.map((job) => (
            <article key={job.company} className="grid gap-x-10 gap-y-4 border-t border-line py-8 md:grid-cols-[5fr,7fr]">
              <div>
                <h3 className="display text-2xl">{job.company}</h3>
                <p className="mt-2 text-base">{job.role}</p>
                <p className="mt-1 text-sm text-cream-mute">{job.period}</p>
              </div>
              <div>
                <p className="max-w-[62ch] text-lg leading-8">{job.summary}</p>
                <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-base leading-7 text-cream-dim marker:text-cream-mute">
                  {job.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-cream-mute">{job.tech.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="research" className="scroll-mt-20 pt-16">
        <h2 className="display text-3xl sm:text-4xl">Research</h2>
        <div className="mt-8">
          {research.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}

import Image from "next/image";
import Pc1Home from "@/components/pc1/Pc1Home";
import Pc1Numbers from "@/components/pc1/Pc1Numbers";
import { pc1Features, pc1Gallery, pc1Stories, whyNotSteamOS } from "@/lib/pc1";
import { findProject } from "@/lib/projects";

const project = findProject("pc1");

export const metadata = {
  title: "PC1, a games console built from a PC | Marwan Summakieh",
  description: project.hook,
};

export default function Pc1Page() {
  return (
    <div className="themed periwinkle">
      <section className="shell pb-20 pt-10 sm:pt-14">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[4fr,8fr] lg:items-end">
          <h1 className="display text-7xl sm:text-8xl">PC1</h1>
          <div>
            <p className="max-w-[66ch] text-lg leading-8 text-cream-dim">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links?.map((link, i) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn" : "btn-line"}>
                  {link.label.replace("GitHub repository", "Source on GitHub")}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10">
          <Pc1Home priority />
        </div>
        <div className="mt-12">
          <Pc1Numbers />
        </div>
      </section>

      <section className="shell space-y-16 pb-24">
        {pc1Features.map((feature) => (
          <div key={feature.title} className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[8fr,4fr]">
            <Image
              src={feature.image.src}
              alt={feature.image.alt}
              width={1600}
              height={667}
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="h-auto w-full rounded-xl ring-1 ring-line"
            />
            <div>
              <h2 className="display text-2xl sm:text-3xl">{feature.title}</h2>
              <p className="mt-4 max-w-[52ch] text-base leading-7 text-cream-dim">{feature.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-page">
        <div className="shell py-20 sm:py-24">
          <h2 className="display text-3xl sm:text-4xl">Problems I had to solve</h2>
          <div className="mt-10 grid gap-x-14 gap-y-12 md:grid-cols-2">
            {pc1Stories.map((story) => (
              <article key={story.title}>
                <h3 className="text-xl font-bold leading-snug sm:text-2xl">{story.title}</h3>
                <p className="mt-3 max-w-[62ch] text-base leading-7 text-cream-dim">{story.problem}</p>
                <p className="mt-3 max-w-[62ch] text-base leading-7">{story.fix}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why-not-steamos" className="shell scroll-mt-16 py-20 sm:py-24">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[5fr,7fr]">
          <div>
            <h2 className="display text-3xl sm:text-4xl">Why PC1, and not SteamOS?</h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-8 text-cream-dim">{whyNotSteamOS.lede}</p>
          </div>
          <div>
            <dl className="space-y-8">
              {whyNotSteamOS.reasons.map((reason) => (
                <div key={reason.title}>
                  <dt className="text-xl font-bold">{reason.title}</dt>
                  <dd className="mt-2 max-w-[62ch] text-base leading-7 text-cream-dim">{reason.description}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-[62ch] border-t border-line pt-6 text-base leading-7">{whyNotSteamOS.fair}</p>
          </div>
        </div>
      </section>

      <section className="shell pb-24">
        <h2 className="display text-3xl sm:text-4xl">More of the interface</h2>
        <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {pc1Gallery.map((shot) => (
            <li key={shot.src}>
              <div className="relative aspect-video overflow-hidden rounded-xl ring-1 ring-line">
                <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-3 text-base text-cream-dim">{shot.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell grid gap-x-14 gap-y-10 pb-24 lg:grid-cols-[5fr,7fr]">
        <div>
          <h2 className="display text-3xl sm:text-4xl">What it&apos;s made of</h2>
          <p className="mt-5 text-base leading-7 text-cream-dim">{project.tech.join(", ")}</p>
          <p className="mt-5 max-w-[50ch] text-base leading-7 text-cream-dim">{project.note}</p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {project.outcomes.map((outcome) => (
            <li key={outcome} className="py-4 text-base leading-7">
              {outcome}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

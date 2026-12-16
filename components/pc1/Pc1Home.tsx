import Image from "next/image";

/** PC1's home screen, captured from the running machine. */
export default function Pc1Home({ priority = false }: { priority?: boolean }) {
  return (
    <figure>
      <Image
        src="/work/pc1-rivers-home.webp"
        alt="PC1's home screen with Detective Rivers in focus. Its artwork, a steam train on a viaduct at night, fills the screen, with the title, a description and a Play button on the left and controller hints along the bottom"
        width={2200}
        height={926}
        priority={priority}
        sizes="(min-width: 1344px) 1280px, 100vw"
        className="h-auto w-full rounded-xl ring-1 ring-line"
      />
      <figcaption className="mt-3 text-sm text-cream-dim">
        A real screenshot from PC1. The game in focus is Detective Rivers, which I helped make.
      </figcaption>
    </figure>
  );
}

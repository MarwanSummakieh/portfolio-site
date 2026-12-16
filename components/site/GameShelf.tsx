"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { gameTheme, themeVars } from "@/lib/gameTheme";

export interface ShelfGame {
  slug: string;
  title: string;
  facts: string;
  about: string;
  mine: string;
  image: { src: string; alt: string; position?: string };
  action: { label: string; href: string };
}

/**
 * The games on the home page, laid out like PC1's own home screen: a row of
 * tiles, and the one in focus fills the stage. Works with a mouse, touch,
 * the arrow keys and a gamepad.
 */
export default function GameShelf({ games }: { games: ShelfGame[] }) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const [padOn, setPadOn] = useState(false);
  const [warm, setWarm] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(0);

  const select = useCallback(
    (index: number, focus = false) => {
      const next = (index + games.length) % games.length;
      activeRef.current = next;
      setActive(next);
      setMoved(true);
      const tile = tiles.current[next];
      // Keep the browser's focus with the selection, so two tiles never look chosen.
      if (focus || tiles.current.includes(document.activeElement as HTMLButtonElement)) tile?.focus({ preventScroll: true });
      const row = tile?.parentElement;
      if (tile && row) row.scrollTo({ left: tile.offsetLeft - row.clientWidth / 2 + tile.clientWidth / 2, behavior: "smooth" });
    },
    [games.length],
  );

  // Load the other pictures shortly after the page, so switching is instant.
  useEffect(() => {
    const id = window.setTimeout(() => setWarm(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    let frame = 0;
    let before = { left: false, right: false, open: false };

    const read = () => {
      const pad = navigator.getGamepads?.().find((p) => p?.connected);
      if (!pad) {
        frame = 0;
        setPadOn(false);
        return;
      }
      const now = {
        left: !!pad.buttons[14]?.pressed || (pad.axes[0] ?? 0) < -0.6,
        right: !!pad.buttons[15]?.pressed || (pad.axes[0] ?? 0) > 0.6,
        open: !!pad.buttons[0]?.pressed,
      };
      const box = root.current?.getBoundingClientRect();
      const onScreen = !!box && box.bottom > 120 && box.top < window.innerHeight - 120;
      if (onScreen && document.hasFocus()) {
        if (now.left && !before.left) select(activeRef.current - 1);
        if (now.right && !before.right) select(activeRef.current + 1);
        if (now.open && !before.open) router.push(`/devlog/${games[activeRef.current].slug}`);
      }
      before = now;
      frame = requestAnimationFrame(read);
    };

    const start = () => {
      setPadOn(true);
      if (!frame) {
        // Ignore the press that made the browser notice the controller.
        before = { left: true, right: true, open: true };
        frame = requestAnimationFrame(read);
      }
    };
    if (navigator.getGamepads?.().some((p) => p?.connected)) start();
    window.addEventListener("gamepadconnected", start);
    return () => {
      window.removeEventListener("gamepadconnected", start);
      cancelAnimationFrame(frame);
    };
  }, [games, router, select]);

  // Arrow keys also work before a tile has been focused, as long as the shelf is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement !== document.body || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const box = root.current?.getBoundingClientRect();
      if (!box || box.bottom < 120 || box.top > window.innerHeight - 120) return;
      select(activeRef.current + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [select]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: games.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(to, true);
  };

  return (
    <div ref={root}>
      <div className="flex items-end justify-between gap-6">
        <div
          role="tablist"
          aria-label="Games"
          onKeyDown={onKeyDown}
          className="relative -mx-5 flex gap-4 overflow-x-auto px-6 pb-5 pt-4 [scrollbar-width:none] sm:mx-0 sm:gap-5 sm:overflow-visible sm:px-2"
        >
          {games.map((game, i) => (
            <button
              key={game.slug}
              ref={(el) => {
                tiles.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${game.slug}`}
              aria-controls={`stage-${game.slug}`}
              aria-selected={i === active}
              aria-label={game.title}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className="tile h-[4.5rem] w-[4.5rem] sm:h-24 sm:w-24"
            >
              <Image src={gameTheme(game.slug).tile!} alt="" width={160} height={160} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <p className="hidden pb-6 text-right text-sm text-cream-mute lg:block" aria-live="polite">
          {padOn ? "Controller connected. Left and right to browse, bottom button to open." : "Use the arrow keys, or connect a controller."}
        </p>
      </div>

      {games.map((game, i) => (
        <div
          key={game.slug}
          role="tabpanel"
          id={`stage-${game.slug}`}
          aria-labelledby={`tab-${game.slug}`}
          hidden={i !== active}
          style={themeVars(game.slug)}
          className="themed overflow-hidden rounded-2xl"
        >
          <div className="grid lg:min-h-[30rem] lg:grid-cols-[5fr,8fr]">
            <div className="relative aspect-video lg:order-2 lg:aspect-auto">
              <Image
                src={game.image.src}
                alt={game.image.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : warm ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                style={{ objectPosition: game.image.position ?? "center" }}
              />
            </div>
            <div className={`flex flex-col p-6 sm:p-9 ${moved ? "stage-in" : ""}`}>
              <h2 className="display text-3xl sm:text-4xl">{game.title}</h2>
              <p className="mt-3 text-sm font-semibold text-[color:var(--accent)]">{game.facts}</p>
              <p className="mt-5 text-lg leading-7">{game.about}</p>
              <p className="mt-3 text-base leading-7">{game.mine}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <a href={game.action.href} target="_blank" rel="noopener noreferrer" className="btn">
                  {game.action.label}
                </a>
                <Link href={`/devlog/${game.slug}`} className="btn-line">
                  What I built
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

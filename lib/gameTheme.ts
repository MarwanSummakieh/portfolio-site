/** Each game has a deep colour for its surface, and a pastel of it for its title, small text and buttons. */
export interface GameTheme {
  bg: string;
  accent: string;
  /** Square picture for the shelf on the home page. */
  tile?: string;
}

const fallback: GameTheme = { bg: "#231d42", accent: "#fbe3a1" };

const themes: Record<string, GameTheme> = {
  // rose
  "detective-rivers": { bg: "#421a2b", accent: "#f9c3cc", tile: "/work/tiles/detective-rivers.webp" },
  // sage
  "neon-frontier": { bg: "#2b3518", accent: "#dbe6a8", tile: "/work/tiles/neon-frontier.webp" },
  // seafoam
  aphotic: { bg: "#0f3a40", accent: "#aee6de", tile: "/work/tiles/aphotic.webp" },
  // sky
  "ninja-fishing-vr": { bg: "#16315a", accent: "#b9d8f8", tile: "/work/tiles/ninja-fishing-vr.webp" },
  // lilac
  "klub-quest": { bg: "#43194f", accent: "#ebbdf2", tile: "/work/tiles/klub-quest.webp" },
  // peach
  "murder-most-inconvenient": { bg: "#4a2718", accent: "#fbcba6", tile: "/work/tiles/murder-most-inconvenient.webp" },
  // mint
  "basket-ball-vr": { bg: "#173b27", accent: "#b9ecc2" },
};

export const gameTheme = (slug: string): GameTheme => themes[slug] ?? fallback;

/** CSS variables that `.themed` and everything inside it reads. */
export const themeVars = (slug: string) => {
  const t = gameTheme(slug);
  return { "--bg": t.bg, "--accent": t.accent } as React.CSSProperties;
};

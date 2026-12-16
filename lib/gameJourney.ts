export interface FocusArea {
  title: string;
  description: string;
  deliverables: string[];
}

export type ProjectCategory = "systems" | "software" | "games" | "research";

export interface GameProject {
  slug: string;
  title: string;
  status: "Prototype" | "In development" | "Released" | "Research" | "Live";
  summary: string;
  focus: string;
  outcomes: string[];
  tech: string[];
  links?: { label: string; href: string }[];
  /** Broad shelf the piece sits on. Defaults to "games" for legacy entries. */
  category?: ProjectCategory;
  /** Year the piece was (last) painted. */
  year?: number;
  /** Fresh paint — surfaces on the home wall. */
  fresh?: boolean;
  /** One-line hook, shorter than summary. */
  hook?: string;
  /** Local hero image (public path). `center` keeps the middle of the image in view when it is cropped. */
  image?: { src: string; alt: string; center?: boolean };
  /** Note shown alongside the piece (e.g. educational disclaimer). */
  note?: string;
}

/** The parts of PC1 shown on the home page. */
export interface ToolkitCategory {
  name: string;
  tools: string[];
}

export interface ResourceLink {
  label: string;
  description: string;
  href: string;
}

export const journeyOverview = {
  role: "Full-Stack Engineer & Creative Technologist",
  mission:
    "Building production web apps by day, exploring VR experiences, game development, and creative computing by night — all through the lens of human-centered AI research at DTU.",
  headline: "Marwan Summakieh — Full-Stack Engineer & Creative Technologist",
  introduction: [
    "I ship production software — from enterprise cloud tooling at Joker IT, to a real-time turf management platform at Second Sun, to a full-stack order tracking system as a freelancer. I bring hands-on experience across the modern web stack, Unity game development, and VR interaction design.",
    "Currently pursuing my MSc in Human-Centered AI while exploring software engineering, visual computing, and creative expression through Reel Deal/NinjaFishingVR, real-time strategy AI, neural networks, and Elden Ring social graph analysis.",
  ],
  callToAction: {
    primary: { label: "View Projects", href: "/projects" },
    secondary: { label: "Explore GitHub", href: "https://github.com/MarwanSummakieh" },
  },
};

export const focusAreas: FocusArea[] = [
  {
    title: "Full-Stack Development",
    description:
      "Building complete web applications from front-end interfaces to backend APIs, databases, and deployment pipelines.",
    deliverables: [
      "Next.js and React production applications",
      "Flask and Node.js backend services",
      "MongoDB and SQL database design",
    ],
  },
  {
    title: "Game Development & VR",
    description:
      "Creating interactive experiences in Unity — from real-time strategy AI to tactile VR games with physics-driven systems, haptics, and custom shaders.",
    deliverables: [
      "Unity VR experiences with XR Interaction Toolkit and OpenXR",
      "Physics-driven VR interactions, haptics, and diegetic UI",
      "Custom ShaderLab & HLSL visual effects",
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Managing cloud infrastructure, containerizing applications, and automating deployment workflows for reliable delivery.",
    deliverables: [
      "Azure infrastructure management with PowerShell",
      "Docker containerization for consistent deployments",
      "CI/CD pipelines and Vercel deployments",
    ],
  },
  {
    title: "AI & Creative Computing",
    description:
      "Applying machine learning, network analysis, and human-centered AI research to creative and analytical projects.",
    deliverables: [
      "Neural networks built from scratch in Python",
      "Social graph analysis and NLP on game data",
      "Learning Blender for 3D visual storytelling",
    ],
  },
];

export const gameProjects: GameProject[] = [
  // ─── PC1 and games ─────────────────────────────────────────────────────
  {
    slug: "pc1",
    title: "PC1",
    status: "In development",
    category: "systems",
    year: 2026,
    fresh: true,
    hook: "A games console made from a PC. It boots its own Linux image into an interface I built in Godot, and everything works from a controller.",
    summary:
      "PC1 turns a PC into a games console. It boots a Linux image of its own, built with Yocto, straight into a full-screen interface written in Godot 4. Installing and launching games, browsing the web, managing files, Wi-Fi and settings all work from a controller, with no desktop and no keyboard.",
    focus:
      "Treating a console interface like a game. The shell runs in Godot, so focus, motion and input get the same care as gameplay: focus lifts toward you, presses dip and spring back, and nothing blocks the pad. Under it sit the parts a player should never notice, such as controller routing, Windows compatibility, downloads, audio and boot.",
    outcomes: [
      "Console interface in Godot 4 and GDScript: game library with artwork and play time, files, downloads, settings, user profiles and an on-screen keyboard",
      "Controller broker in Python that takes exclusive hold of the gamepads and hands games a virtual one, so the Home button always belongs to the console",
      "Windows games and installers run through Wine and Proton, with a small C program that lets setup wizards be completed from the controller",
      "Own Linux image built with Yocto, with its own kernel and a silent boot straight to the interface",
      "Library that fetches artwork and descriptions, records play time and shows Steam achievements",
      "Firefox with its own interface replaced by one made for a controller, including tabs, search, history and extensions",
      "Three apps in the same style, also written in Godot: Media, Music and a serverless Voice Chat with voice rooms and screen sharing",
      "While a game runs, background services get a smaller share of the processor and disk, and a monitor can record frame times",
      "Save report: one file with logs for a developer, with passwords, names and network details removed first",
      "Motion system and theme shared by every screen, with a reduced-motion mode",
      "Runs on a physical test machine. The update system, two system slots with signed bundles, is designed but has not been used on a real machine yet",
    ],
    tech: ["Godot 4", "GDScript", "Python", "C", "Linux", "Yocto", "Wine / Proton", "systemd", "Xorg", "Bash"],
    note: "The public repositories hold the shell, controller, installer and service code. The Yocto layers and the newest apps are not published yet.",
    image: { src: "/work/pc1-rivers-home.webp", alt: "PC1's home screen with Detective Rivers in focus and its artwork behind the Play button" },
    links: [
      { label: "GitHub repository", href: "https://github.com/MarwanSummakieh/pc1-os" },
      { label: "Shell source", href: "https://github.com/MarwanSummakieh/pc1-shell" },
      { label: "Controller broker source", href: "https://github.com/MarwanSummakieh/pc1-controllers" },
    ],
  },
  {
    slug: "detective-rivers",
    title: "Detective Rivers: The Final Act",
    status: "Released",
    category: "games",
    year: 2026,
    fresh: true,
    hook: "A murder mystery aboard a train, made by a team of 16 as our DADIU graduation game. I programmed the dialogue, the question picker and parts of the menus.",
    summary:
      "A famous actress is found dead on a train travelling overseas. You play detective Douglas O'Hara Rivers: search the carriages for clues, question the suspects before time runs out, and make a final accusation. It is our DADIU graduation game, and a free download on itch.io.",
    focus:
      "The conversations. I built the dialogue interface that plays each line with its voice recording, the dial where you pick what to ask, and the import that brings the writers' spreadsheets into the game with the right sound on every line.",
    outcomes: [
      "Dialogue interface with character portraits and voice lines that stay in sync with the text",
      "Question picker with a rotating dial, and a watch that shows how much time each question will cost you",
      "Dialogue importer that reads the writers' sheets and links every line to its Wwise event",
      "Pause menu with a blurred view of the game behind it, and a fade from the main menu into play",
      "Menu sounds through Wwise",
      "Fixes from playtests, such as a confirm press that chose a question the moment the picker opened",
    ],
    tech: ["Unity 6", "C#", "URP", "Wwise", "Cinemachine", "Unity Input System", "Git"],
    note: "Made by Rattic Games, a student team of 16 at DADIU. Art, design, sound and the rest of the code are by the team, and the source is private.",
    image: { src: "/work/rivers-deck.webp", alt: "Detective Rivers: the detective smoking on the open side of the train at sunset, with the sea behind him", center: true },
    links: [
      { label: "Download on itch.io", href: "https://rattic-games.itch.io/detective-rivers-the-final-act" },
      { label: "Watch the teaser", href: "https://www.youtube.com/watch?v=mBkkogPiivs" },
      { label: "DADIU page", href: "https://www.dadiu.dk/en/games/detective-rivers-the-final-act" },
    ],
  },
  {
    slug: "neon-frontier",
    category: "games",
    year: 2026,
    fresh: true,
    title: "Neon Frontier",
    status: "Released",
    hook: "A single-player military RTS in Unity 6 with two original factions, base building, fog of war and air sorties. The Windows demo is free to download.",
    summary:
      "A single-player military RTS with two original factions, 52 unit and structure variants, and a contested river valley. Establish supply lines, develop your technology, and break through the enemy defenses in a complete skirmish from deployment to victory.",
    focus:
      "Shipping a complete skirmish loop rather than a tech demo: base building, economy, production, research, combat, AI opponents at three difficulty levels, victory and rematch, packaged as a Windows installer anyone can run without Unity.",
    outcomes: [
      "Two factions, each with 16 mobile unit types and 10 structures: infantry, armor, artillery, air defense and aircraft",
      "Economy and base management: supply income, production queues, rally points, power generation and technology prerequisites",
      "Air sorties: airfields with four reserved aircraft slots, limited ammunition, and return-to-land rearming",
      "Fog of war, veteran ranks, control groups, attack move and a tactical minimap",
      "Windows installer and portable ZIP built by script with Inno Setup, plus an automated install and uninstall test",
    ],
    tech: ["Unity 6", "C#", "URP", "Unity Input System", "Blender", "Inno Setup", "Git LFS"],
    image: { src: "/work/neon-frontier.webp", alt: "Neon Frontier: the Vanguard starting base with the command console, minimap and production queue" },
    links: [
      { label: "GitHub repository", href: "https://github.com/MarwanSummakieh/neon-frontier" },
      { label: "Download Windows demo", href: "https://github.com/MarwanSummakieh/neon-frontier/releases/latest" },
    ],
  },
  {
    slug: "aphotic",
    title: "Aphotic",
    status: "Released",
    category: "games",
    year: 2026,
    fresh: true,
    hook: "An underwater psychological horror game where your light shows you the way and gives you away. I programmed the swimming and co-wrote the story.",
    summary:
      "A diver who once nearly drowned goes back down into the deep. Light is how she makes sense of what is around her, and it is also what exposes her to the thing hunting in the dark. Aphotic is our DADIU vertical slice, a 2.5D game for Windows that you can download for free on itch.io.",
    focus:
      "How she moves, and what that says about her. I wrote the swimming as a physics system where the direction she travels, the way her body points and the way she looks are separate, so she can back away from something while keeping her light on it. I was also one of three narrative writers, so calm drifting and panicked swimming could follow the story.",
    outcomes: [
      "Swimming on Unity physics, with travel, body and look directions controlled separately",
      "Animation blended by hand with Unity Playables, including a tuck turn that follows the movement instead of a fixed clip length",
      "Hydrothermal vents that push the diver off course, with the push area drawn in the editor for level designers",
      "Python tool that puts a new character model on the existing rig without losing any animation",
      "Editor tools that snap objects to the player's depth and assign animation clips automatically",
      "Narrative writing: the theme, the diver's past and what the monster stands for",
    ],
    tech: ["Unity 6", "C#", "URP", "Playables", "Rigidbody physics", "Python", "Wwise", "Git"],
    note: "Made by Rattic Games, a student team of 16 at DADIU. Art, design, sound and the rest of the code are by the team, and the source is private.",
    image: { src: "/work/aphotic-swim.webp", alt: "Aphotic: the diver swimming backwards through murky water with her flashlight pointing the other way", center: true },
    links: [{ label: "Download on itch.io", href: "https://rattic-games.itch.io/aphotic" }],
  },
  {
    slug: "ninja-fishing-vr",
    category: "games",
    year: 2026,
    fresh: true,
    image: { src: "/reel-deal/reel-deal-slicing.webp", alt: "Reel Deal: slicing a large fish with a katana on a fishing boat" },
    hook: "A finished VR fishing game from DTU: hook the fish, slice it with a katana, and upgrade your gear on a wristwatch. I was the main programmer on the hook and built the tutorial.",
    title: "Reel Deal",
    status: "Released",
    summary:
      "A finished Unity VR game, made in 13 weeks as a group project at DTU. Players fish from a boat, store catches in a cooler, slice them with a katana, earn money, and upgrade equipment.",
    focus:
      "Programming tactile VR systems for the hook minigame, guided onboarding, wristwatch progression, and the feedback loops that make fishing and slicing readable in-headset.",
    outcomes: [
      "Main programmer for the hook mechanic: thumbstick bobber control, moving target circle, success/fail progress, fish difficulty scaling, and rod upgrade balancing",
      "Built step-by-step VR tutorial flow with holographic instructions, controller button imagery, pulsing input highlights, and blinking world-object guidance",
      "Co-implemented progression systems through a Unity UI Toolkit wristwatch with collection book, equipment shop, money display, and render-texture previews",
      "Contributed to a 13-week playable vertical slice with fishing, cooler storage, slicing, earnings, upgrades, mostly self-made 3D assets, and final demo-day validation",
      "Used two rounds of user testing with 16 total participants to improve casting, hook clarity, cooler feedback, tutorial visibility, sound, and bobber physics",
      "Helped connect feedback across sound, haptics, readable UI, physical VR objects, and motion-control interactions",
    ],
    tech: [
      "Unity 6",
      "C#",
      "XR Interaction Toolkit",
      "OpenXR",
      "Unity Input System",
      "Unity UI Toolkit",
      "URP",
      "EzySlice",
    ],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MarwanSummakieh/ReelDeal",
      },
      {
        label: "Project README",
        href: "https://github.com/MarwanSummakieh/ReelDeal#readme",
      },
    ],
  },
  {
    slug: "klub-quest",
    title: "Klub Quest",
    status: "Released",
    category: "games",
    year: 2026,
    fresh: true,
    hook: "A rhythm runner where you switch lanes on the beat and gather the boys on the way to the club. I programmed the movement, the beat scoring and the music that builds as you play.",
    summary:
      "A game jam game about getting your friends to the club. You run through the city, switch lanes on the beat to build a combo, and every friend you pick up makes the music bigger. It was the first game we made at DADIU, and you can play it in the browser on itch.io.",
    focus:
      "Making it feel fair to play on the beat. Lane switches are judged against the audio clock instead of the frame rate, and the music is eight layers that stay in sync and only change at the start of a bar, so the song always sounds like one song.",
    outcomes: [
      "Three-lane movement that reacts at once and settles with a short, springy slide",
      "Beat scoring against the audio clock, with a 0.2 second window and at most one hit per beat",
      "Combo system that drives both the interface and the music",
      "Adaptive music with eight synchronised layers that follow your combo and the friends you have collected",
    ],
    tech: ["Unity 6", "C#", "URP", "DSP-timed audio", "WebGL", "Git"],
    note: "Made by Rattic Games, a student team of 16 at DADIU. Art, design, sound and the rest of the code are by the team, and the source is private.",
    image: { src: "/work/klub-quest-run.webp", alt: "Klub Quest: a crowd of friends running down a neon street, with the score and combo at the top", center: true },
    links: [{ label: "Play on itch.io", href: "https://rattic-games.itch.io/klubquest" }],
  },
  {
    slug: "murder-most-inconvenient",
    title: "Murder Most Inconvenient",
    status: "Prototype",
    category: "games",
    year: 2026,
    fresh: true,
    hook: "A Unity 6 detective prototype on a carnival train. Search the carriages, question three suspects, build a theory in your notebook, then accuse someone.",
    summary:
      "A third-person murder mystery prototype set on a carnival train. You inspect evidence, interview three suspects and combine clues and testimony in a notebook into questions, motives and opportunities. A wrong accusation leaves the case open. Built by two developers from a game design document and a writer's script.",
    focus:
      "My part was the place you investigate and the memory you investigate with: the walkable carriages, the camera that switches between fixed corner shots and a follow view, and the first version of the detective's notebook.",
    outcomes: [
      "Three-carriage third-person scene with fixed corner cameras and a switchable follow camera",
      "Detective's notebook that keeps testimony and observations, with filters, search, pinning and the player's own notes",
      "Scene builders and validators in the Unity editor, so the train can be regenerated and checked by script",
      "The team's reasoning graph turns clues and statements into questions tagged as motive or opportunity",
      "Story content is written in a spreadsheet and imported with checks for missing references and unreachable lines",
    ],
    tech: ["Unity 6", "C#", "URP", "Unity Input System", "uGUI", "Unity Test Framework"],
    note: "Work in progress made by two developers. Characters come from an asset pack and there is no voice recording yet.",
    image: { src: "/work/murder-carriage.webp", alt: "Murder Most Inconvenient: the detective walking down a train carriage with pink sofas and carnival bunting", center: true },
    links: [{ label: "GitHub repository", href: "https://github.com/MarwanSummakieh/murder-most-inconvenient" }],
  },
  {
    slug: "basket-ball-vr",
    category: "games",
    year: 2021,
    title: "Basketball VR",
    status: "Prototype",
    hook: "My first VR project, from 2021: pick up a ball and shoot at a hoop on an enclosed court.",
    summary:
      "A small Unity VR scene for Oculus headsets where you pick up basketballs and shoot at a hoop. Built in 2021 to learn the XR Interaction Toolkit, and kept here as the starting point for the VR work that came after.",
    focus: "Learning how grabbing and throwing should feel in a headset, using the XR Interaction Toolkit and Unity physics.",
    outcomes: [
      "Enclosed court with a hoop and four basketballs you can grab and throw",
      "XR rig with left and right hand controllers for Oculus headsets",
    ],
    tech: ["Unity 2020", "C#", "XR Interaction Toolkit", "Oculus XR Plugin"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MarwanSummakieh/basketball-vr",
      },
    ],
  },

  // ─── Other work from 2026 ──────────────────────────────────────────────
  {
    slug: "trader",
    title: "Trader",
    status: "Live",
    category: "software",
    year: 2026,
    fresh: true,
    hook: "A trading research and execution bot that runs ETF strategies on Alpaca paper trading, with a live dashboard, backtests and walk-forward validation.",
    summary:
      "A Python trading research and execution bot that runs a $10,000 ETF sleeve on Alpaca paper trading, with a FastAPI dashboard, backtests and walk-forward validation. A second, independent instance trades crypto 24/7 with its own $1,000 ledger on an internal fill simulator.",
    focus:
      "Execution safety before returns: a durable order book records intent before an order is submitted, recovers uncertain orders across restarts, reconciles against the full Alpaca account, and pauses on anything it does not own.",
    outcomes: [
      "Four switchable strategies: tactical trend-following, fixed-weight income ETFs, six-month momentum rotation across nine ETFs, and the original intraday rules on ~60 US stocks",
      "Durable order book that records intent before submission and reconciles against the broker account after a restart",
      "Backtester over 5-minute and daily bars with expanding-window parameter selection, cost sensitivity and dated research reports",
      "Market monitor on the dashboard: trend, downturn stress, inflation (FRED CPI), news and social pulse, all informational only",
      "Docker image published to GHCR by GitHub Actions, running on a NAS behind a Cloudflare tunnel",
    ],
    tech: ["Python 3.11", "FastAPI", "Alpaca API", "pandas", "NumPy", "SQLite", "pytest", "Docker", "GitHub Actions"],
    note: "Paper trading only, so no real money is involved. In December 2026 the crypto side is ahead and the stock side is behind, and the dashboard shows both. Nothing here is financial advice.",
    image: { src: "/work/trader-dashboard.webp", alt: "The Trader dashboard on its crypto tab, with simulated equity, profit and loss, and a list of positions" },
    links: [
      { label: "Live dashboard", href: "https://trader.marwansummakieh.me" },
      { label: "GitHub repository", href: "https://github.com/MarwanSummakieh/trader" },
    ],
  },
  {
    slug: "storyroom",
    title: "Storyroom",
    status: "Released",
    category: "software",
    year: 2026,
    fresh: true,
    hook: "A realtime multiplayer novel-writing workspace: shared cursors, scene chat, a story bible, and CRDT-safe co-editing.",
    summary:
      "A realtime collaborative novel-writing workspace built with Next.js, TipTap, Yjs, Hocuspocus, and Prisma. Co-authors write in the same scene simultaneously with live presence, shared cursors, scene chat, chapter/scene navigation, a story bible, Markdown export, and a one-click Windows installer.",
    focus:
      "Realtime state synchronisation done properly: Yjs CRDTs for conflict-free edits, awareness for presence, stateless WebSocket events for chat that are persisted after broadcast, with a production data model and an automated two-tab Playwright test proving the multiplayer path.",
    outcomes: [
      "TipTap/ProseMirror editor bound to Yjs documents served by a Hocuspocus WebSocket server",
      "Live cursors and presence via Yjs awareness; scene chat over stateless events, persisted after broadcast",
      "Story bible panel for characters, places, canon facts and lore beside the draft",
      "Zero-setup JSON dev store plus Prisma/Postgres schema for hosted deployments; Docker one-command deploy",
      "Native Windows installer (Inno Setup + portable Node) that runs the servers in the background and opens the app",
      "Vitest unit tests and an automated two-browser Playwright realtime test",
    ],
    tech: ["Next.js", "TypeScript", "TipTap", "Yjs", "Hocuspocus", "Prisma", "Postgres", "Tailwind CSS", "Playwright", "Vitest", "Inno Setup"],
    image: { src: "/work/storyroom-editor.webp", alt: "Storyroom workspace with the manuscript editor, story bible and scene chat" },
    links: [{ label: "GitHub repository", href: "https://github.com/MarwanSummakieh/storyroom" }],
  },
  {
    slug: "prosthetic-vision",
    title: "Simulated Prosthetic Vision",
    status: "Research",
    category: "research",
    year: 2026,
    fresh: true,
    hook: "MSc thesis: real-time depth-based walkable-space encoding for simulated prosthetic vision in indoor navigation.",
    summary:
      "Master's thesis playground: a PC-based Python pipeline that takes an RGB-D source, detects walkable space, encodes the scene, and renders it as a simulated phosphene percept with latency metrics. It is the platform for a human study comparing a raw depth encoder against a simplified, hazard-aware one.",
    focus:
      "Designing what a person with a retinal implant would actually perceive, then measuring whether a smarter encoding (suppress the floor, light up obstacles by proximity, pulse drop-offs, mark the deepest walkable direction) beats raw depth under an identical simulated implant.",
    outcomes: [
      "RGB-D → RANSAC floor + height rules → encoder → phosphene renderer (jitter, dropout, brightness levels, afterglow)",
      "Two experimental encoders sharing one simulated implant so percept differences come from encoding alone",
      "TinySegNet: ~70K-parameter depthwise-separable U-Net predicting walkability from inverse depth + validity, trained on procedurally generated corridors",
      "Synthetic data generator, training/evaluation CLI (IoU + latency vs. rule baseline), NYU Depth V2 support",
      "Live viewer with debug/percept toggles, headless capture mode, and a pytest suite",
    ],
    tech: ["Python", "NumPy", "OpenCV", "PyTorch", "RGB-D", "RANSAC", "Computer Vision", "Human-Centered AI"],
    links: [{ label: "GitHub repository", href: "https://github.com/MarwanSummakieh/prosthetic-vision-simulator" }],
  },
  {
    slug: "media",
    title: "Media",
    status: "In development",
    category: "software",
    year: 2026,
    fresh: true,
    hook: "A self-hosted, Plex-style media server for a home NAS: it scans your folders and picks direct play, remux or transcode per device.",
    summary:
      "A self-hosted, Plex-style media server for the films and shows on your own NAS. It scans the library folders, fetches posters and descriptions, remembers where everyone got to, and streams to browsers and TVs, copying the original video whenever the device can play it and re-encoding only when it cannot. Version 3 is a rewrite in Python (FastAPI) with a dependency-free web UI.",
    focus:
      "Delivery engineering: the browser reports what it can decode with each play request, the server copies streams whenever possible, and an unnecessary lossy transcode is treated as a regression. If a device fails to play what it claimed it could, the player steps up one level and resumes where it stopped.",
    outcomes: [
      "Folder scanner that understands movie folders, seasons, absolute anime numbering and sidecar subtitles, with a manual review queue for files it cannot place",
      "Playback chosen by codec per device: direct play, remux into HLS with the video copied, or transcode to H.264 with QuickSync, VA-API or x264",
      "Automatic fallback from direct play to remux to transcode, and from hardware to software encoding, without losing the playback position",
      "Metadata and artwork cached locally, with admin edits locked against later refreshes and an offline mode",
      "Runs in Docker on an Intel N100 NAS",
    ],
    tech: ["Python", "FastAPI", "SQLite", "FFmpeg", "HLS", "JavaScript", "Docker"],
    note: "Personal, educational project built for one household's NAS, not a hosted service.",
    links: [{ label: "GitHub repository", href: "https://github.com/MarwanSummakieh/media" }],
  },
  {
    slug: "music",
    title: "Music",
    status: "In development",
    category: "software",
    year: 2026,
    fresh: true,
    hook: "A Spotify-style web player with jam sessions over SSE, UPnP/Sonos casting, a PWA, and a Kotlin Android Auto app.",
    summary:
      "An educational reference for how a streaming-player UI, media proxy, invite-only auth, UPnP/Cast output and a PWA fit together. Search and metadata go through the YouTube Music Innertube API; audio is resolved with yt-dlp and proxied with Range support. Includes a Kotlin Android Auto companion.",
    focus:
      "Product-level polish on a solo project: full-screen mobile now-playing, gapless-ish prefetch, playback surviving reloads, drag-to-reorder playlists, and synchronized multi-device jam sessions where any member can be a remote control.",
    outcomes: [
      "Invite-only accounts with scrypt-hashed passwords, cookie sessions in SQLite, login rate limiting and an admin panel",
      "Jam sessions: shared queue, one speaker, live progress and control over server-sent events; host handoff if the host leaves",
      "Cast to smart TVs and Sonos over UPnP/DLNA from any browser; PWA install; Kotlin Android Auto app",
      "Per-user libraries, radio stations, daily mixes, lyrics, quality selector, FLAC/MP3 export via bundled ffmpeg",
      "Content-type visual language so playlists, singles, albums and stations read at a glance",
    ],
    tech: ["Node.js", "Express", "youtubei.js", "yt-dlp", "SQLite", "SSE", "UPnP / DLNA", "PWA", "Kotlin", "Android Auto"],
    note: "Educational reference only, not affiliated with YouTube, Spotify or Sonos.",
    links: [{ label: "GitHub repository", href: "https://github.com/MarwanSummakieh/music" }],
  },

  // ─── Older pieces ──────────────────────────────────────────────────────

  {
    slug: "neural-network",
    category: "research",
    year: 2025,
    title: "Neural Network from Scratch",
    status: "Research",
    summary:
      "A ground-up neural network implementation in pure Python: no frameworks, just math. Covers neurons, layers, activation functions, and loss calculation.",
    focus:
      "Deep understanding of neural network fundamentals by implementing every component from first principles.",
    outcomes: [
      "Built forward-pass computation with dot products and layer objects",
      "Implemented ReLU and Softmax activation functions from scratch",
      "Coded categorical cross-entropy loss calculation",
      "Demonstrated multi-input neuron and multi-layer architectures",
    ],
    tech: ["Python", "NumPy", "Machine Learning"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MarwanSummakieh/neural-network-from-scratch",
      },
    ],
  },
  {
    slug: "elden-ring-social-graphs",
    category: "research",
    year: 2025,
    title: "Elden Ring Social Graphs",
    status: "Research",
    summary:
      "Network analysis of the Elden Ring universe, mapping character relationships through community detection, NLP, and TF-IDF text analysis. DTU coursework.",
    focus:
      "Applying social graph theory and NLP to game narrative data, extracting meaningful community structures from interconnected lore.",
    outcomes: [
      "Constructed character relationship graphs from Elden Ring wiki data",
      "Applied community detection algorithms to identify character factions",
      "Used TF-IDF and NLP techniques to analyze lore text patterns",
      "Visualized network structures with interactive graph renderings",
    ],
    tech: ["Python", "Jupyter", "NetworkX", "NLP", "TF-IDF"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MarwanSummakieh/elden-ring-lore-network",
      },
      {
        label: "Live explorer",
        href: "https://marwansummakieh.github.io/elden-ring-lore-network/",
      },
    ],
  },
  {
    slug: "emergency-button",
    category: "software",
    year: 2025,
    title: "Emergency Alert App",
    status: "Released",
    summary:
      "A React Native/Expo mobile app for sending emergency alerts with real-time GPS location and push notifications, built collaboratively with 3 contributors.",
    focus:
      "Delivering a reliable, location-aware emergency communication tool with instant notifications and minimal user friction.",
    outcomes: [
      "Built with React Native and Expo for cross-platform deployment",
      "Integrated Firebase for real-time alerts and push notifications",
      "Implemented GPS location sharing on emergency trigger",
      "Collaborated with 2 other developers through structured Git workflow",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "GPS"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MarwanSummakieh/emergency-button",
      },
    ],
  },
  {
    slug: "terminal-go",
    category: "software",
    year: 2025,
    title: "Custom Terminal",
    status: "Prototype",
    summary:
      "A custom terminal emulator built from the ground up in Go, exploring systems programming, process management, and shell mechanics.",
    focus:
      "Learning Go and low-level systems concepts by building a functional terminal from scratch.",
    outcomes: [
      "Implemented command parsing with argument handling",
      "Built process spawning and I/O stream management in Go",
      "Explored Go concurrency patterns for background processes",
    ],
    tech: ["Go", "Systems Programming"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MarwanSummakieh/fyne-terminal",
      },
    ],
  },
  {
    slug: "vibe-opsy",
    category: "software",
    year: 2025,
    hook: "7-class skin-lesion classifier wrapped in a 3D retro Macintosh UI, deployed on Cloudflare Workers.",
    title: "Vibe-Opsy, skin cancer detection",
    status: "Released",
    summary:
      "An ML-first skin lesion classification app delivering 7-class diagnostic predictions from dermatoscopic images, wrapped in a retro 3D interface.",
    focus:
      "Prioritizing machine learning reliability and inference workflow: dataset handling, model serving, and prediction delivery, with the frontend designed to make clinical-style outputs understandable.",
    outcomes: [
      "Implemented end-to-end 7-category skin lesion inference flow",
      "Connected frontend uploads to production ML prediction service",
      "Validated prediction output format and confidence reporting for user readability",
      "Built interactive 3D Macintosh Classic using Three.js and React Three Fiber",
      "Designed retro CRT effects, scanline animations, and thermal receipt UI",
      "Deployed to Cloudflare Workers with CI/CD on push to master",
      "Collaborated with a team of 5 contributors",
    ],
    tech: ["React 19", "TypeScript", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind CSS", "Cloudflare Workers", "Vite"],
    links: [
      {
        label: "Live website",
        href: "https://vibe-opsy.aryan-mi.workers.dev/",
      },
      {
        label: "GitHub repository",
        href: "https://github.com/Aryan-Mi/vibe-opsy",
      },
    ],
  },
];

export const toolkit: ToolkitCategory[] = [
  {
    name: "Languages",
    tools: ["Python", "JavaScript", "TypeScript", "Java", "C#", "Go", "Kotlin"],
  },
  {
    name: "Front-End",
    tools: ["React", "React Native", "Next.js", "Three.js", "React Three Fiber", "Tailwind CSS", "HTML/CSS"],
  },
  {
    name: "Back-End & Databases",
    tools: ["Flask", "Node.js", "ASP.NET", "MongoDB", "SQL", "Firebase", "REST APIs"],
  },
  {
    name: "Cloud & DevOps",
    tools: ["Azure", "Docker", "Cloudflare Workers", "PowerShell", "Vercel", "CI/CD", "GitHub Actions"],
  },
  {
    name: "Game Dev & VR",
    tools: ["Unity", "C# for Unity", "XR Interaction Toolkit", "OpenXR", "Unity Input System", "Unity UI Toolkit", "Oculus XR", "ShaderLab", "HLSL", "EzySlice"],
  },
  {
    name: "AI & Data",
    tools: ["Neural Networks", "NLP / TF-IDF", "NetworkX", "Jupyter", "MLOps", "Multi-Agent Systems", "Human-Centered AI"],
  },
  {
    name: "Creative Tools",
    tools: ["Blender (learning)", "Figma", "UX Research", "3D Modeling"],
  },
  {
    name: "Collaboration",
    tools: ["Git", "GitHub", "Microsoft Power Platform", "Notion"],
  },
];

export const resources: ResourceLink[] = [
  {
    label: "GitHub Profile",
    description: "All source code, game prototypes, and open-source projects.",
    href: "https://github.com/MarwanSummakieh",
  },
  {
    label: "LinkedIn",
    description: "Professional profile, experience, and connections.",
    href: "https://www.linkedin.com/in/marwan-summakieh-36aab4290/",
  },
];
// End of resources array

/** Projects listed in the devlog and sitemap: anything with public source or a public game page. */
export const listedProjects = gameProjects.filter((project) =>
  project.links?.some((link) => /github\.com|itch\.io/.test(link.href)),
);

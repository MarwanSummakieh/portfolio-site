/** Content for PC1. Start time and memory were read from the test machine on 16 December 2026; the controller gap was measured there on 10 October 2026. */

export const pc1Numbers: { value: string; label: string }[] = [
  { value: "7 s", label: "From Linux starting to the interface running" },
  { value: "1.2 GB", label: "Memory in use at the home screen" },
  { value: "33,000", label: "Lines of GDScript in the interface" },
  { value: "24 ms", label: "Longest gap between controller updates, down from 318 ms" },
];

export interface Pc1Feature {
  title: string;
  description: string;
  image: { src: string; alt: string };
}

export const pc1Features: Pc1Feature[] = [
  {
    title: "A browser you can use from the sofa",
    description:
      "Firefox with its whole interface hidden and replaced by mine. The D-pad steps between a page's own links and buttons, the left stick moves a pointer, and tabs, search and history are screens made for a controller.",
    image: {
      src: "/work/pc1-browser-page.webp",
      alt: "PC1's browser on the itch.io page of Detective Rivers, with a glowing ring around the screenshot the D-pad has selected",
    },
  },
  {
    title: "One press to the system menu",
    description:
      "The Home button always belongs to the console, also during a game. From the home screen it leads to stores, the browser, files, downloads, sound, settings and power.",
    image: {
      src: "/work/pc1-system-menu.webp",
      alt: "PC1's system menu along the bottom of the home screen, with Detective Rivers dimmed behind it",
    },
  },
];

export const pc1Gallery: { src: string; alt: string; caption: string }[] = [
  {
    src: "/work/pc1-voice-chat.webp",
    alt: "PC1's Voice Chat app with a group chat and a voice room",
    caption: "Voice Chat, with rooms and screen sharing. The conversations here are samples.",
  },
  {
    src: "/work/pc1-browser-tabs.webp",
    alt: "The browser's tabs as large cards, with a live picture of the page in focus",
    caption: "Browser tabs as cards, big enough to read from the sofa.",
  },
  {
    src: "/work/pc1-files.webp",
    alt: "PC1's Files screen with places on the left, folders on the right and controller button hints",
    caption: "Files, with the controller buttons along the bottom.",
  },
  {
    src: "/work/pc1-profiles.webp",
    alt: "PC1's Who's playing screen with a user profile in focus",
    caption: "Everyone who uses the console gets a profile.",
  },
];

/** Short versions of real engineering problems, for the PC1 page. */
export const pc1Stories: { title: string; problem: string; fix: string }[] = [
  {
    title: "The controller that froze for a third of a second",
    problem:
      "Menus and games felt late, even with a USB cable. The screen was drawing at 175 Hz without a problem, but controller updates stopped for up to 318 ms at a time.",
    fix: "Once a second, the controller service opened every input device to look for new gamepads, and closing them blocked the thread that reads the sticks. It now reads what a device can do from sysfs first. The longest gap in the next measurement was 24 ms.",
  },
  {
    title: "The speaker and microphone inside a DualSense",
    problem:
      "Over Bluetooth, Linux doesn't see a DualSense as a sound device. Worse, the kernel driver reads its microphone data as button presses, and mutes the microphone about 25 times a second.",
    fix: "I wrote a C service that speaks the controller's own audio format, and a second one that attaches a packet filter to the Bluetooth connection so the kernel never sees the microphone data. Apps see the speaker and the microphone as normal sound devices.",
  },
  {
    title: "A Windows installer without a mouse",
    problem: "Games from outside Steam come with a Windows setup wizard, which expects a mouse and a keyboard.",
    fix: "A small C program runs beside the wizard, reads its buttons and text fields, and PC1 draws them again as a controller screen. When setup finishes, the game is added to the home screen.",
  },
  {
    title: "Voice chat with no server",
    problem: "I wanted voice rooms and screen sharing for a few friends, without an account or a company in the middle.",
    fix: "Each device makes its own key, and its identity is the hash of that key. Devices connect directly to each other over TLS and prove who they are. Chat history catches up from whoever is online.",
  },
];

export const whyNotSteamOS = {
  lede: "SteamOS is good. If your games are on Steam and your PC has an AMD graphics card, use it. I wanted the ease of a PS5 without being tied to one store: something like Playnite, but as the operating system.",
  reasons: [
    {
      title: "Steam is one place games come from",
      description:
        "On SteamOS, Steam is the console. Games from other shops need a launcher you install from the desktop. On PC1, a Steam game and a Windows game from a normal installer sit side by side, with the same artwork and play time.",
    },
    {
      title: "There is no desktop to fall back to",
      description:
        "SteamOS switches to a Linux desktop for what its gaming mode doesn't cover. PC1 does the browser, files, downloads and Windows setup in the same interface, with the same controller.",
    },
    {
      title: "It's built around my NVIDIA card",
      description:
        "SteamOS support for NVIDIA is still in development as of December 2026. PC1 has run on an RTX 3070 from the start, so the driver and display problems were mine to solve.",
    },
  ],
  fair: "SteamOS is still far ahead where it counts for most people: Valve tests games for it, it runs on many machines, and it gets regular updates. PC1 runs on one test machine, and its own update system hasn't installed a real update yet.",
};

import type { ImageMetadata } from "astro";

import gameboyDemo from "../assets/gameboy_demo.png";
import bassgptDemo from "../assets/bassgpt_demo.jpg";
import sourcemanDemo from "../assets/sourceman_demo.png";
import synergyVideo from "../assets/synergy_demo.mp4";
import synergyPoster from "../assets/synergy_poster.png";

export type ProjectMedia =
  | { type: "image"; src: ImageMetadata; alt: string }
  | { type: "video"; src: string; poster: ImageMetadata; label: string };

export type Project = {
  title: string;
  /** Trusted HTML: may contain links and emphasis. */
  description: string;
  media: ProjectMedia;
  links: { href: string; label: string }[];
  tags: string[];
};

/** Shown on the projects page in this order. */
export const projects: Project[] = [
  {
    title: "Gameboy Emulator",
    description: "Gameboy emulator written in C++ with Qt6 for the UI.",
    media: { type: "image", src: gameboyDemo, alt: "Gameboy Emulator Demo" },
    links: [
      {
        href: "https://github.com/collin-b1/gameboy-emulator",
        label: "GitHub",
      },
    ],
    tags: ["C++", "Qt6"],
  },
  {
    title: "BassGPT (RevolutionUC 2025)",
    description: `Big Mouth Billy Bass modded to take user input and respond
      using Google Gemini and ElevenLabs text-to-speech. TTS file is processed
      and movement data is sent to ESP8266 through webserver to fish. Winner of
      <strong>Most Useless Hack</strong> category.`,
    media: { type: "image", src: bassgptDemo, alt: "BassGPT Demo" },
    links: [
      { href: "https://devpost.com/software/bassgpt", label: "Devpost" },
      { href: "https://github.com/collin-b1/rev-uc-2025", label: "GitHub" },
    ],
    tags: ["Arduino", "C++", "Java"],
  },
  {
    title: "Synergy",
    description: `Tile-moving puzzle game based on the classic
      <a href="https://legacy.thinkfun.com/wp-content/uploads/2017/01/ALL-Lunar-6802-Instructions-Updated.pdf">Lunar Landing</a>
      puzzle. It features 21 base levels and a level editor for creating and
      sharing custom levels.`,
    media: {
      type: "video",
      src: synergyVideo,
      poster: synergyPoster,
      label: "Synergy Demo",
    },
    links: [
      { href: "https://collinb.me/synergy/", label: "Live Demo" },
      { href: "https://github.com/collin-b1/synergy", label: "GitHub" },
    ],
    tags: ["TypeScript", "React", "Vite"],
  },
  {
    title: "SourceMan",
    description: `Allows you to play hangman inside the console of Source
      Engine games. It communicates with the game by reading and writing
      configuration files to the game's cfg folder.`,
    media: { type: "image", src: sourcemanDemo, alt: "SourceMan Demo" },
    links: [
      { href: "https://github.com/collin-b1/SourceMan/", label: "GitHub" },
    ],
    tags: ["Java"],
  },
];

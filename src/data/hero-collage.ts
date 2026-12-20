// Every piece of text and every link in the photo collage on the home page.
// Change the values here; the layout lives in src/components/hero-collage.tsx.

export const heroCollage = {
  // Small caption, top left
  topLeftCaption: {
    line1: "Now shipping",
    line2: "on github.com/Pragya-rays",
  },

  // Small link, top right
  topRightLink: {
    label: "Next project",
    href: "/projects",
  },

  // Big outlined words behind the photo
  outlineWords: ["<code/>"],

  // Pill, upper left
  starPill: {
    label: "Star my repos",
    href: "https://github.com/Pragya-rays",
  },

  // Terminal window, upper right
  terminal: {
    title: "~/pragya — zsh",
    lines: [
      { command: "whoami", output: "pragya · full-stack dev" },
      { command: "cat focus.txt", output: "backend, security, web" },
    ],
    prompt: "git push origin dreams",
  },

  // "Now playing" widget, left
  nowPlaying: {
    label: "Now coding to",
    song: "Song name",
    artist: "Artist",
    href: "https://open.spotify.com",
  },

  // Pill, right
  morePill: {
    label: "See more projects",
    href: "/projects",
  },

  // Profile card, lower left
  profileCard: {
    source: "GitHub",
    name: "Pragya Rai",
    handle: "@Pragya-rays",
    meta: ["Open source", "Full-stack"],
    buttonLabel: "Visit profile",
    href: "https://github.com/Pragya-rays",
  },

  // Hashtag chip, lower right
  hashtag: {
    label: "#buildinpublic",
    href: "https://x.com/20sPragya",
  },

  // Small caption, bottom left
  bottomLeftCaption: "Designed & coded by Pragya",
};

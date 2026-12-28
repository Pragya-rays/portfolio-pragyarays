import { siteConfig } from "@/data/site";

// The sections shown on /contact, in order.
// An action with an empty `href` shows as "Coming soon" instead of a link.

export type ContactAction = {
  kind: "email" | "resume" | "call" | "dm";
  label: string;
  detail: string;
  href: string;
};

export type ContactSection = {
  /** Used for direct links, e.g. /contact#hire */
  id: string;
  title: string;
  description: string;
  actions: ContactAction[];
};

const bookCall: ContactAction = {
  kind: "call",
  label: "Book a call",
  detail: "Pick a time that suits you",
  href: siteConfig.bookingUrl,
};

export const contactSections: ContactSection[] = [
  {
    id: "hire",
    title: "Want me on your team?",
    description:
      "For full-stack development, product building, web engineering, and early-stage startups looking for someone who can turn ideas into functional products, build reliable systems, and contribute to growth with equal focus on quality and execution.",
    actions: [
      {
        kind: "email",
        label: "Email me",
        detail: siteConfig.email,
        href: `mailto:${siteConfig.email}`,
      },
      {
        kind: "resume",
        label: "View my resume",
        detail: "Opens in a new tab",
        href: siteConfig.resumeUrl,
      },
      bookCall,
    ],
  },
  {
    id: "work",
    title: "Want to work with me?",
    description:
      "I work alongside founders and early-stage startups to build distribution, drive product launches, experiment with growth, and create communities that help products gain visibility.",
    actions: [bookCall],
  },
  {
    id: "dm",
    title: "Want to send a fun DM?",
    description:
      "For random banter, questionable ideas, oddly specific product concepts, playlist exchanges, spontaneous side quests, and conversations that start somewhere and end up nowhere. Basically, everything that doesn't need an email thread.",
    actions: [
      {
        kind: "dm",
        label: "DM me on X",
        detail: "@20sPragya",
        href: siteConfig.socialLinks.twitter,
      },
    ],
  },
];

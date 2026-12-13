export const site = {
  name: "Muzammil Mohamed",
  role: "Full-Stack Developer",
  url: "https://muzammilonline.vercel.app",
  description:
    "Muzammil Mohamed is a full-stack developer building fast, animated web apps and AI agents with Next.js, React, TypeScript, Node.js and PostgreSQL.",
  tagline: "I build fast, motion-rich web apps and AI-powered products.",
  avatar: "/avatar.jpeg",
  // PLACEHOLDER copy: edit freely.
  about: [
    "I'm a full-stack developer who cares about the details users feel: fast loads, smooth motion and interfaces that just make sense.",
    "My work spans the full stack. I build typed React and Next.js front-ends, Node.js APIs backed by PostgreSQL, and AI agents that automate real workflows. I ship with Docker and a clean Git history.",
  ],
  location: "", // optional, e.g. "Colombo, Sri Lanka"
  // TODO: replace placeholders with real profiles.
  socials: {
    github: "https://github.com/your-handle",
    linkedin: "https://www.linkedin.com/in/your-handle",
    x: "",
  },
  email: "", // TODO: public contact email (left blank intentionally)
} as const;

export type Site = typeof site;

export const nav = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

/** Social URLs that are filled in (skips blanks and "your-handle" placeholders). */
export const liveSocials = Object.entries(site.socials)
  .filter(([, url]) => url && !url.includes("your-handle"))
  .map(([label, url]) => ({ label, url }));

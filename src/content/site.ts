/**
 * Everything personal lives in src/content — components only read from here.
 * `null` = not provided yet; the UI hides it or falls back gracefully.
 */
export const site = {
  name: "Rithick Parangen",
  shortName: "Rithick",
  title: "AI Engineer & Full Stack Developer",
  /** Cycles under the name in the hero, every 2 seconds. */
  roles: ["Software Engineer", "AI Engineer", "Full Stack Developer"],
  location: "Kerala, India",
  timeZone: "Asia/Kolkata",
  url: "https://rithick.online" as string | null,

  bio: "AI Engineer and Full Stack Developer with 3+ years of experience, building HIPAA-grade NestJS systems for healthcare and SaaS. I pair production discipline with AI-augmented workflows (Claude Code, Cursor, MCP) to ship features faster than teams 3× my size.",

  /** Contact email: the "Send a Message" form delivers here. */
  email: "rithick.online@gmail.com" as string | null,
  /** WhatsApp — the fastest way to reach me. `url` is a wa.me link (country code, no + or spaces). */
  whatsapp: { number: "+91 95395 90441", url: "https://wa.me/919539590441" } as null | { number: string; url: string },
  /** Résumé PDF, built from resume/resume.html with `npm run resume`. */
  resumePdf: "/resume.pdf" as string | null,

  /** Status shown with a green dot (About page, contact card). */
  status: "Building at NuvemRx",

  /** Cover. null = the built-in animated Kerala night scene (CoverArt). Set an image/video in public/images to replace it. */
  banner: null as null | { type: "image" | "video"; src: string; alt: string },
  /** Shown when a visitor clicks the placeholder avatar ("you found me :)"). */
  avatar: { src: "/images/avatar.jpg", alt: "Rithick Parangen" } as null | { src: string; alt: string },
  /** Signature in the footer (dark strokes on transparent; inverted in dark mode). */
  signature: "/images/signature.png" as string | null,

  /** TODO(Rithick): favourite tracks. Put audio files in public/music, e.g. { title, artist, src: "/music/song.mp3" }. */
  playlist: [{ title: "Leanin (Slowed)", artist: "CorMill", src: "/music/leanin-slowed.m4a" }] as { title: string; artist: string; src: string }[],

  github: { username: "Rithick574", url: "https://github.com/Rithick574" },
  /** Images in the hover cards on the hero's social icons. Replace with real screenshots any time (800×400 works well). */
  previews: {
    github: "/images/previews/github.jpg",
    linkedin: "/images/previews/linkedin.jpg",
    x: "/images/previews/x.jpg",
  } as { github: string | null; linkedin: string | null; x: string | null },
  /** This site's source — the footer invites people to fork it. null hides that note. */
  repo: "https://github.com/Rithick574/personal-website" as string | null,
  /** Medium profile. Its articles are listed with the blog posts (read from the RSS feed, refreshed hourly). null hides them. */
  medium: "https://medium.com/@rithick.panoor574" as string | null,
  /** Tip jar, shown in the footer and ⌘K as "Buy me a beer". null hides it. */
  buyMeACoffee: "https://buymeacoffee.com/rithickpanp" as string | null,
  linkedin: "https://www.linkedin.com/in/rithick-parangen-678167214/",
  x: "https://x.com/RITHICK____" as string | null,

  /** Contact form: a Web3Forms access key (free, web3forms.com). Until set, the form opens the visitor's mail app. */
  web3formsKey: null as string | null,

  /** Countries I've been to — shown as flags in the header. `code` is the ISO 3166 code of an SVG in public/flags. */
  countriesVisited: [
    { code: "in", name: "India" },
    { code: "tr", name: "Türkiye" },
    { code: "sa", name: "Saudi Arabia" },
  ] as { code: string; name: string }[],


  /** Visitor counter (abacus.jasoncameron.dev, free, no account). Each browser is counted once; localhost is never counted. null hides it. */
  visitorCounter: { namespace: "rp-portfolio-site", key: "visits" } as null | { namespace: string; key: string },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/ask", label: "Ask" },
] as const;

export const moreNav = [
  { href: "/hire", label: "Hire me", description: "Availability & how to reach me" },
  { href: "/projects", label: "Projects", description: "Things I've built" },
  { href: "/certifications", label: "Certifications", description: "Licenses & credentials" },
  { href: "/blog", label: "Blog", description: "Notes and write-ups" },
  { href: "/guestbook", label: "Guestbook", description: "Leave a note" },
  { href: "/resume", label: "Resume", description: "The one-page version" },
] as const;

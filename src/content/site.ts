/**
 * Site-wide facts. Anything set to `null` is a placeholder still to be filled
 * in by Rithick — the UI shows a muted `[PLACEHOLDER]` until it is.
 * Never guess these values.
 */
export const site = {
  name: "Rithick Parangen",
  location: "Kerala, India",
  timezone: "IST (UTC+5:30)",
  experience: "2+ years",
  company: "NuvemRx",
  product: "Louvir",

  /** TODO(Rithick): contact email. */
  email: null as string | null,
  /** TODO(Rithick): drop the PDF in /public and set this to "/resume.pdf". */
  resumeUrl: null as string | null,
  /** TODO(Rithick): drop a photo in /public and set this, e.g. "/rithick.jpg". */
  photoUrl: null as string | null,

  links: {
    github: "https://github.com/Rithick574",
    githubLabel: "github/Rithick574",
    linkedin: "https://www.linkedin.com/in/rithick-parangen-678167214/",
    linkedinLabel: "linkedin/rithick-parangen",
  },
} as const;

export const nav = [
  { href: "/", label: "/home" },
  { href: "/work", label: "/work" },
  { href: "/experience", label: "/experience" },
  { href: "/about", label: "/about" },
  { href: "/notes", label: "/notes" },
] as const;

/** Where the "resume.pdf" header link goes until the PDF exists. */
export const resumeHref = site.resumeUrl ?? "/experience#resume";

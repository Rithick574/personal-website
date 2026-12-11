// Grouped by depth of real use — never percentages or meters.
// DRAFT: the split between groups is for Rithick to confirm.
export type SkillGroup = {
  title: string;
  note: string;
  marker: "●" | "○";
  variant: "production" | "projects" | "exploring";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "In production",
    note: "daily, at work",
    marker: "●",
    variant: "production",
    items: ["JavaScript", "React", "Node.js", "PostgreSQL", "REST APIs", "Azure", "Docker", "Git & GitHub", "DBeaver"],
  },
  {
    title: "In projects",
    note: "built with",
    marker: "●",
    variant: "projects",
    items: [
      "TypeScript", "Next.js", "Express", "NestJS", "MongoDB", "MySQL", "Kafka",
      "Socket.io", "Redux Toolkit", "Tailwind CSS", "Kubernetes", "AWS", "Gemini API",
    ],
  },
  {
    title: "Exploring",
    note: "learning now",
    marker: "○",
    variant: "exploring",
    items: ["Claude Code", "Cursor", "AI coding agents", "System design", "Distributed systems", "Go", "Python"],
  },
];

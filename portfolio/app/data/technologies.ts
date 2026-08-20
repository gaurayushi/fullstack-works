export type TechnologyIcon =
  | "frontend"
  | "backend"
  | "languages"
  | "database"
  | "tools"
  | "atlassian";

export type TechnologyGroup = {
  title: string;
  icon: TechnologyIcon;
  skills: string[];
};

export const technologyGroups: TechnologyGroup[] = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: ["React.js", "JavaScript", "Next.js", "Tailwind", "Framer Motion", "React Router"],
  },
  {
    title: "Backend & APIs",
    icon: "backend",
    skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "JWT", "WebSockets"],
  },
  {
    title: "Languages",
    icon: "languages",
    skills: ["JavaScript", "Python", "Java", "C++", "SQL"],
  },
  {
    title: "Database",
    icon: "database",
    skills: ["MongoDB", "Motor", "Redis", "SQL"],
  },
  {
    title: "Tools",
    icon: "tools",
    skills: ["Git", "Bitbucket", "Jenkins", "CI/CD", "Vite", "Vercel", "ESLint", "GA4"],
  },
  {
    title: "Atlassian",
    icon: "atlassian",
    skills: ["Jira Software", "Atlassian SDK", "Marketplace"],
  },
];

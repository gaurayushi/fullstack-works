export type ProjectTechIcon =
  | "javascript"
  | "chrome"
  | "dom"
  | "react"
  | "tailwind"
  | "node"
  | "mongodb";

export type Project = {
  name: string;
  category: string;
  description: string;
  image?: string;
  tech: {
    label: string;
    icon: ProjectTechIcon;
  }[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "CareerTrack",
    category: "Browser Extension",
    description: "Tracks job applications, detects duplicate applies, and manages follow-ups.",
    image: "/careertrack-logo.png",
    tech: [
      { label: "JavaScript", icon: "javascript" },
      { label: "Chrome APIs", icon: "chrome" },
      { label: "DOM", icon: "dom" },
    ],
    github: "https://github.com/gaurayushi/Extensions/tree/main/CareerTrack",
    live: "https://microsoftedge.microsoft.com/addons/detail/hmcpcbhggajbecmnckkoledeohpgnlgj",
    featured: true,
  },
  {
    name: "Task Tracker",
    category: "Full-Stack App",
    description: "Manages tasks, projects, priorities, due dates, and workflow progress.",
    tech: [
      { label: "React", icon: "react" },
      { label: "Tailwind", icon: "tailwind" },
      { label: "Node", icon: "node" },
      { label: "MongoDB", icon: "mongodb" },
    ],
    github: "",
    live: "",
  },
];

export type ProjectTechIcon =
  | "react"
  | "tailwind"
  | "vite"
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
    name: "Rabito",
    category: "Ecommerce Frontend",
    description: "Fashion shopping frontend with collections, product detail pages, cart, checkout, and order screens.",
    tech: [
      { label: "React", icon: "react" },
      { label: "Vite", icon: "vite" },
      { label: "Tailwind", icon: "tailwind" },
    ],
    featured: true,
  },
  {
    name: "Task Tracker",
    category: "Full-Stack App",
    description: "Full-stack project and task management app with email/password and Google authentication, protected APIs, and persistent workflow tracking.",
    tech: [
      { label: "React", icon: "react" },
      { label: "Tailwind", icon: "tailwind" },
      { label: "Node", icon: "node" },
      { label: "MongoDB", icon: "mongodb" },
    ],
    github: "https://github.com/gaurayushi/Web-Ui/tree/main/task-tracker",
    live: "https://web-ui-one-tau.vercel.app/",
    featured: true,
  },
];

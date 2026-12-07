export type ProjectTechIcon =
  | "react"
  | "tailwind"
  | "vite"
  | "node"
  | "mongodb"
  | "javascript"
  | "typescript"
  | "express"
  | "html"
  | "css"
  | "edge";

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
    description: "Live on Microsoft Edge Add-ons. A privacy-focused job application tracker that detects job activity, prevents duplicate applications, and stores progress locally in the browser.",
    tech: [
      { label: "JavaScript", icon: "javascript" },
      { label: "HTML", icon: "html" },
      { label: "CSS", icon: "css" },
      { label: "Edge Add-ons", icon: "edge" },
    ],
    live: "https://microsoftedge.microsoft.com/addons/detail/careertrack/hmcpcbhggajbecmnckkoledeohpgnlgj",
    featured: true,
  },
  {
    name: "JobNest",
    category: "Full-Stack App",
    description: "Job portal and applicant tracking system. Candidates can find jobs, apply with a resume, and track their applications. Recruiters can post jobs, review applicants, and manage hiring stages.",
    tech: [
      { label: "TypeScript", icon: "typescript" },
      { label: "React", icon: "react" },
      { label: "Node.js", icon: "node" },
      { label: "Express", icon: "express" },
      { label: "MongoDB", icon: "mongodb" },
    ],
    github: "https://github.com/gaurayushi/Web-Ui/tree/main/JobNest",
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

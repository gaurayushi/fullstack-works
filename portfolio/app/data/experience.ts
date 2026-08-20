export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Associate Software Engineer",
    company: "Vamhi Pvt Ltd",
    period: "Jan 2026 – Present",
    type: "Full-time",
    summary:
      "Working across internal Atlassian tooling and Enlov, a production dating application, with full-stack feature development responsibilities.",
    points: [
      "Implemented Xero cloud integration on the Atlassian Marketplace for managing Xero invoices within Jira.",
      "Built backend and frontend features for Enlov’s moderator dashboard, including hide, unhide, hard-delete controls, and review queue.",
      "Worked on ETag and Redis-backed caching, WebSocket heartbeat fixes, and GA4 event tracking via Firebase.",
    ],
    stack: ["Python", "FastAPI", "Motor", "Redis", "React", "React Native", "Java", "Atlassian SDK"],
  },
  {
    role: "Software Engineer Intern",
    company: "Vamhi Pvt Ltd",
    period: "Jul 2025 – Jan 2026",
    type: "Internship",
    summary:
      "Worked on Atlassian Marketplace plugins and Jira-integrated features using Java and Atlassian SDK.",
    points: [
      "Investigated and fixed production bugs on Jira-integrated features like labels and comments.",
      "Wrote unit and integration tests to improve plugin reliability.",
      "Collaborated on CI/CD pipelines using Jenkins and Bitbucket.",
    ],
    stack: ["Java", "Atlassian SDK", "Jira Software", "Jenkins", "Bitbucket"],
  },
  {
    role: "Frontend Web Developer",
    company: "Dice Menu",
    period: "Dec 2023 – Jan 2024",
    type: "Internship",
    summary:
      "Built responsive frontend UI integrated with a MongoDB backend for a cross-device web experience.",
    points: [
      "Developed responsive UI using React.js, HTML5, CSS3, and Tailwind CSS.",
      "Integrated frontend with MongoDB-backed functionality.",
      "Improved page performance using lazy loading and image compression.",
    ],
    stack: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "MongoDB"],
  },
];

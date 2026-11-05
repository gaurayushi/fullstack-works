export type PortfolioFaqAction = "resume" | "contact";

export interface PortfolioFaq {
  id: string;
  question: string;
  answer: string;
  action?: PortfolioFaqAction;
}

export const portfolioFAQs: PortfolioFaq[] = [
  {
    id: "current-role",
    question: "What does Ayushi currently work on?",
    answer:
      "Ayushi is currently an Associate Software Engineer at Vamhi, where she works across frontend, backend and production systems. Her recent work includes Atlassian/Jira integrations, FastAPI services, Redis caching, WebSockets and production application features.",
  },
  {
    id: "tech-stack",
    question: "What is her tech stack?",
    answer:
      "Her day-to-day stack includes Python, FastAPI, React, React Native and Node.js/Express on the app side, with Redis, MongoDB/Motor and WebSockets for data and realtime needs. She also works with Java, Jira's Atlassian SDK, Jenkins, Bitbucket, REST APIs, JWT auth and GA4/Firebase.",
  },
  {
    id: "production-experience",
    question: "Tell me about her production experience.",
    answer:
      "Ayushi has debugged and shipped fixes for live production systems, including Jira-integrated features, caching layers, WebSocket connectivity issues, APIs, analytics pipelines, authentication and CI/CD, alongside ongoing frontend/backend integration work.",
  },
  {
    id: "xero-jira",
    question: "What did she build with Xero and Jira?",
    answer:
      "She implemented a Xero cloud integration for an Atlassian Marketplace product, bringing Xero invoice-related workflows directly into Jira. Her work spanned the integration logic as well as the surrounding frontend and backend development.",
  },
  {
    id: "backend-experience",
    question: "Does she have backend experience?",
    answer:
      "Yes — she builds backend services with Python, FastAPI, Node.js and Express, working with Redis and MongoDB/Motor for data, WebSockets for realtime features, JWT for authentication, and REST APIs that power both web and mobile clients.",
  },
  {
    id: "enlov",
    question: "What did she work on for Enlov?",
    answer:
      "On Enlov, a production dating application, she built backend and frontend features for the moderator dashboard — hide/unhide controls, hard-delete and review queue functionality — plus Redis-backed and ETag caching, WebSocket heartbeat debugging, and GA4 event tracking through Firebase.",
  },
  {
    id: "projects",
    question: "What projects has she built?",
    answer:
      "Two highlights: CareerTrack, a privacy-focused Manifest V3 browser extension built with JavaScript, HTML, CSS, content scripts and browser storage and published on Microsoft Edge Add-ons; and Task Tracker, a deployed full-stack project management app using React, Node.js, Express, MongoDB, JWT and Firebase Google authentication.",
  },
  {
    id: "resume",
    question: "View her resume",
    answer: "Here's Ayushi's resume — opening it in a new tab.",
    action: "resume",
  },
  {
    id: "contact",
    question: "How can I contact her?",
    answer: "You can reach Ayushi through LinkedIn, GitHub or email.",
    action: "contact",
  },
];

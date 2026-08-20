export type HighlightIcon =
  | "github"
  | "certificate"
  | "code"
  | "penNib";

export type Highlight = {
  title: string;
  label: string;
  description: string;
  meta: string;
  icon: HighlightIcon;
  href?: string;
  linkLabel?: string;
};

export const highlights: Highlight[] = [
  {
    title: "Open Source",
    label: "Public Work",
    description:
      "Active on GitHub with project repositories, pull requests, and contributions across development-focused work.",
    meta: "GitHub Activity",
    icon: "github",
    href: "https://github.com/gaurayushi",
    linkLabel: "View GitHub",
  },
  {
    title: "Certifications",
    label: "Verified Credentials",
    description:
      "Completed certifications across programming, frontend development, data fundamentals, and hackathon participation.",
    meta: "LinkedIn Credentials",
    icon: "certificate",
    href: "https://www.linkedin.com/in/ayushi-gaur-72a060299/details/certifications/",
    linkLabel: "View Certifications",
  },
  {
    title: "Problem Solving",
    label: "DSA Practice",
    description:
      "Solving coding problems as part of structured DSA preparation, including Striver’s A2Z path and interview-focused practice.",
    meta: "123+ Problems",
    icon: "code",
    href: "https://leetcode.com/u/gaurayushi/",
    linkLabel: "View LeetCode",
  },
  {
    title: "Technical Writing",
    label: "Engineering Notes",
    description:
      "Writing concise notes around debugging, project decisions, frontend development, and practical engineering learnings.",
    meta: "Developer Notes",
    icon: "penNib",
  },
];
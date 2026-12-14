import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
  tag?: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    imgSrc: "/screenshots/social-media-app-screenshot.png",
    imgAlt: "screenshot of the social-media app",
    projectName: "Yap - Social media app",
    title: "CSS Frameworks",
    tag: ["Tailwind", "JavaScript"],
    description: "A social media app built as a course assignment at Noroff.",
    slug: "css-frameworks",
  },
  {
    id: 2,
    imgSrc: "/screenshots/online-store-screenshot.png",
    imgAlt: "screenshot of online-store app",
    projectName: "NextAisle - Online store",
    title: "JavaScript Frameworks",
    tag: ["Tailwind", "TypeScript", "React"],
    description:
      "An online store built with Next.js as a course assignment at Noroff.",
    slug: "javascript-frameworks",
  },
  {
    id: 3,
    imgSrc: "/screenshots/auction-house-screenshot.png",
    imgAlt: "screenshot of the auction house app",
    projectName: "Gavel - Auction house",
    title: "Semester Project 2",
    tag: ["Tailwind", "JavaScript"],
    description: "An online auction built as a course assignment at Noroff.",
    slug: "semester-project-2",
  },
];

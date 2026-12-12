import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
};

export const projects: Project[] = [
  {
    id: 1,
    imgSrc: "/screenshots/social-media-app-screenshot.png",
    imgAlt: "screenshot of the social-media app",
    tag: "Tailwind CSS",
    title: "CSS Frameworks",
    description: "A social media app built as a course assignment at Noroff.",
    slug: "css-frameworks",
  },
  {
    id: 2,
    imgSrc: "/screenshots/online-store-screenshot.png",
    imgAlt: "screenshot of online-store app",
    tag: "Tailwind CSS / React / NextJs ",
    title: "JavaScript Frameworks",
    description:
      "An online store built with Next.js as a course assignment at Noroff.",
    slug: "javascript-frameworks",
  },
  {
    id: 3,
    imgSrc: "/screenshots/auction-house-screenshot.png",
    imgAlt: "screenshot of the auction house app",
    tag: "Vanilla Javascript / Tailwind CSS",
    title: "Semester Project 2",
    description: "An online auction built as a course assignment at Noroff.",
    slug: "semester-project-2",
  },
];

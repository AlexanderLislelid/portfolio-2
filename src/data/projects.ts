import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
};

export const projects: Project[] = [
  {
    id: 1,
    imgSrc: "/screenshots/social-media-app-screenshot.png",
    imgAlt: "screenshot of the site",
    tag: "Tailwind CSS",
    title: "CSS Frameworks",
    description: "A social media app built as a course assignment at Noroff.",
    link: "/css-frameworks",
  },
  {
    id: 2,
    imgSrc: "/placeholder.png",
    imgAlt: "screenshot of the site",
    tag: "Tailwind CSS / React / NextJs ",
    title: "JavaScript Frameworks",
    description:
      "An online store built with Next.js as a course assignment at Noroff.",
    link: "/javacript-frameworks",
  },
  {
    id: 3,
    imgSrc: "/screenshots/auction-house-screenshot.png",
    imgAlt: "screenshot of the site",
    tag: "Vanilla Javascript / Tailwind CSS",
    title: "Semester Project 2",
    description: "An online auction built as a course assignment at Noroff.",
    link: "/semester-project-2",
  },
];

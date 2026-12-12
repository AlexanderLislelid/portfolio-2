import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
};

export const projects: Project[] = [
  {
    id: 1,
    imgSrc: "/placeholder.png",
    imgAlt: "screenshot of the site",
    tag: "Tailwind CSS",
    title: "CSS Frameworks",
    description: "A social media app built as a course assignment at Noroff",
    link: "/css-frameworks",
  },
  {
    id: 2,
    imgSrc: "/placeholder.png",
    imgAlt: "screenshot of the site",
    tag: "Tailwind CSS / React / NextJs ",
    title: "JavaScript Frameworks",
    description:
      "Next-Aisle is an online store built with Next.js where users can browse products, view product details and reviews, manage a shopping cart, and check out.",
    link: "/javacript-frameworks",
  },
  {
    id: 3,
    imgSrc: "/placeholder.png",
    imgAlt: "screenshot of the site",
    tag: "Vanilla Javascript / Tailwind CSS",
    title: "Semester Project 2",
    description:
      "An online auction house where users can list items for bidding and place bids on listings.",
    link: "/semester-project-2",
  },
];

import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
  tag?: string[];
  images: { src: string; alt: string }[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    thumbnailSrc: "/screenshots/thumbnails/social-media-app-screenshot.png",
    thumbnailAlt: "screenshot of the social-media app",
    images: [
      { src: "placeholder", alt: "placeholder" },
      { src: "placeholder", alt: "placeholder" },
      { src: "placeholder", alt: "placeholder" },
    ],
    projectName: "Yap - Social media app",
    title: "CSS Frameworks",
    tag: ["Tailwind", "JavaScript"],
    description: "A social media app built as a course assignment at Noroff.",
    slug: "css-frameworks",
  },
  {
    id: 2,
    thumbnailSrc: "/screenshots/thumbnails/online-store-screenshot.png",
    thumbnailAlt: "screenshot of online-store app",
    images: [
      { src: "placeholder", alt: "placeholder" },
      { src: "placeholder", alt: "placeholder" },
      { src: "placeholder", alt: "placeholder" },
    ],
    projectName: "NextAisle - Online store",
    title: "JavaScript Frameworks",
    tag: ["Tailwind", "TypeScript", "React"],
    description:
      "An online store built with Next.js as a course assignment at Noroff.",
    slug: "javascript-frameworks",
  },
  {
    id: 3,
    thumbnailSrc: "/screenshots/thumbnails/auction-house-screenshot.png",
    thumbnailAlt: "screenshot of the auction house app",
    images: [
      { src: "placeholder", alt: "placeholder" },
      { src: "placeholder", alt: "placeholder" },
      { src: "placeholder", alt: "placeholder" },
    ],
    projectName: "Gavel - Auction house",
    title: "Semester Project 2",
    tag: ["Tailwind", "JavaScript"],
    description: "An online auction built as a course assignment at Noroff.",
    slug: "semester-project-2",
  },
];

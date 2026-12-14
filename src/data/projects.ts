import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
  tag: string[];
  images: { src: string; alt: string }[];
  liveUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    id: 1,
    thumbnailSrc: "/screenshots/thumbnails/social-media-app-screenshot.png",
    thumbnailAlt: "screenshot of the social-media app",
    images: [
      {
        src: "/screenshots/yap/yap-1.png",
        alt: "Yap profile page with bio, follower stats and latest posts",
      },
    ],
    projectName: "Yap - Social media app",
    title: "CSS Frameworks",
    tag: ["Tailwind", "JavaScript"],
    description: "A social media app built as a course assignment at Noroff.",
    slug: "css-frameworks",
    liveUrl: "https://alexanderlislelid.github.io/CSS-Frameworks-CA/",
    githubUrl:
      "https://github.com/AlexanderLislelid/CSS-Frameworks-CA/tree/css-frameworks",
  },
  {
    id: 2,
    thumbnailSrc: "/screenshots/thumbnails/online-store-screenshot.png",
    thumbnailAlt: "screenshot of online-store app",
    images: [
      {
        src: "/screenshots/nextaisle/nextaisle-1.png",
        alt: "NextAisle product grid with search field and discounted prices",
      },
    ],
    projectName: "NextAisle - Online store",
    title: "JavaScript Frameworks",
    tag: ["Tailwind", "TypeScript", "React"],
    description:
      "An online store built with Next.js as a course assignment at Noroff.",
    slug: "javascript-frameworks",
    liveUrl: "https://jsf-ca.vercel.app/",
    githubUrl: "https://github.com/AlexanderLislelid/jsf-ca",
  },
  {
    id: 3,
    thumbnailSrc: "/screenshots/thumbnails/auction-house-screenshot.png",
    thumbnailAlt: "screenshot of the auction house app",
    images: [
      {
        src: "/screenshots/gavel/gavel-1.png",
        alt: "Gavel auction page with product image, time remaining, highest bid and bid button",
      },
    ],
    projectName: "Gavel - Auction house",
    title: "Semester Project 2",
    tag: ["Tailwind", "JavaScript"],
    description: "An online auction built as a course assignment at Noroff.",
    slug: "semester-project-2",
    liveUrl: "https://alexanderlislelid.github.io/semester-project-2/",
    githubUrl: "https://github.com/AlexanderLislelid/semester-project-2",
  },
];

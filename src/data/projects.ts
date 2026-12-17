import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
  tag: string[];
  images: { src: string; alt: string }[];
  liveUrl: string;
  githubUrl: string;
  year: number;
  about: string;
  tools: string[];
};

export const projects: Project[] = [
  {
    id: 1,
    thumbnailSrc: "/screenshots/thumbnails/social-media-app-screenshot.png",
    thumbnailAlt: "screenshot of the social-media app",
    images: [
      {
        src: "/screenshots/yap/yap-1.webp",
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
    year: 2026,
    about:
      "Yap is the front end of a social media app, with a login and register page, a social feed and a user profile. The focus of the assignment was building a responsive interface with Tailwind CSS, with a navbar on desktop and a bottom navigation on mobile.",
    tools: ["Tailwind CSS", "JavaScript", "Font Awesome", "Prettier"],
  },
  {
    id: 2,
    thumbnailSrc: "/screenshots/thumbnails/online-store-screenshot.png",
    thumbnailAlt: "screenshot of online-store app",
    images: [
      {
        src: "/screenshots/nextaisle/nextaisle-1.webp",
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
    year: 2026,
    about:
      "NextAisle is an online store where users can search for products, read reviews, add items to a cart and check out. Products come from the Noroff Online Shop API, the cart is saved between visits, and the checkout and contact forms are validated.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Zustand",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: 3,
    thumbnailSrc: "/screenshots/thumbnails/auction-house-screenshot.png",
    thumbnailAlt: "screenshot of the auction house app",
    images: [
      {
        src: "/screenshots/gavel/gavel-1.webp",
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
    year: 2026,
    about:
      "Gavel is an online auction house where users can create listings and bid on items from other users. It includes search, bid history and a profile page with credit balance, and uses the Noroff Auction API for accounts, listings and bids.",
    tools: ["JavaScript", "Tailwind CSS", "Vite", "ESLint", "Prettier", "Figma"],
  },
];

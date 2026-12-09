import type { ProjectCardProps } from "@/components/cards/ProjectCard";

export type Project = ProjectCardProps & {
  id: number;
};

export const projects: Project[] = [
  {
    id: 1,
    imgSrc: "",
    imgAlt: "",
    tag: "",
    title: "",
    description: "",
    link: "",
  },
  {
    id: 2,
    imgSrc: "",
    imgAlt: "",
    tag: "",
    title: "",
    description: "",
    link: "",
  },
  {
    id: 3,
    imgSrc: "",
    imgAlt: "",
    tag: "",
    title: "",
    description: "",
    link: "",
  },
];

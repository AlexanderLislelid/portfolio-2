import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProjectName from "../text/ProjectName";

export type ProjectCardProps = {
  imgSrc: string;
  imgAlt: string;
  projectName: string;
  title: string;
  description: string;
  slug: string;
};
export default function ProjectCard({
  imgSrc,
  imgAlt,
  projectName,
  title,
  description,
  slug,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group flex">
      <article className="flex flex-1 flex-col border border-border group-hover:border-primary">
        <img
          src={imgSrc}
          alt={imgAlt}
          className="aspect-video w-full object-cover"
        />
        <div className="flex flex-1 flex-col p-4  bg-surface gap-2">
          <ProjectName projectName={projectName} />
          <h3 className="text-2xl font-bold">{title}</h3>
          <p>{description}</p>
          <span className="mt-auto flex items-center gap-1 pt-4 text-sm text-primary font-mono">
            read_more(){" "}
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}

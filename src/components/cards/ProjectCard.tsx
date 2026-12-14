import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProjectName from "../text/ProjectName";

export type ProjectCardProps = {
  thumbnailSrc: string;
  thumbnailAlt: string;
  projectName: string;
  title: string;
  description: string;
  slug: string;
};
export default function ProjectCard({
  thumbnailSrc,
  thumbnailAlt,
  projectName,
  title,
  description,
  slug,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group flex">
      <article className="flex flex-1 flex-col border border-border group-hover:border-primary">
        <Image
          src={thumbnailSrc}
          alt={thumbnailAlt}
          width={1280}
          height={720}
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
          quality={90}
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

import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import BreadCrumb from "@/components/navigation/BreadCrumb";
import ProjectName from "@/components/text/ProjectName";
import CopyLinkBtn from "@/components/buttons/CopyLinkBtn";
import Image from "next/image";

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function SingleProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);

  if (!project) notFound();

  return (
    <div className="px-4 sm:px-6 max-w-300 mx-auto">
      <BreadCrumb pathname={`/`} />
      <ProjectName projectName={project.projectName} />
      <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] my-4">
        {project.title}
      </h1>
      <div className="font-mono text-sm flex items-baseline gap-4 flex-wrap">
        <CopyLinkBtn />
        {project.tag?.length ? (
          <div className="flex gap-2">
            <span aria-hidden="true">[</span>
            <ul className="flex gap-4">
              {project.tag.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <span aria-hidden="true">]</span>
          </div>
        ) : null}
      </div>
      <div className="my-8 flex flex-col gap-6">
        <Image
          src={project.images[0].src}
          alt={project.images[0].alt}
          width={1280}
          height={720}
          quality={90}
          preload
          sizes="(min-width: 1300px) 1200px, 100vw"
          className="border-4 border-border"
        />
      </div>
    </div>
  );
}

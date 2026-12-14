import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import BreadCrumb from "@/components/navigation/BreadCrumb";
import ProjectName from "@/components/text/ProjectName";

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
    <div className="px-4 sm:px-6">
      <BreadCrumb pathname={`/`} />
      <ProjectName projectName={project.projectName} />
      <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] my-4">
        {project.title}
      </h1>
      <div className="font-mono text-sm">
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
    </div>
  );
}

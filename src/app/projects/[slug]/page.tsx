import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import BreadCrumb from "@/components/navigation/BreadCrumb";
import ProjectName from "@/components/ProjectName";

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
      <h1>{project.title}</h1>
    </div>
  );
}

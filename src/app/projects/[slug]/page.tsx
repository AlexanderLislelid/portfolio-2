import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import BreadCrumb from "@/components/navigation/BreadCrumb";

export default async function SingleProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);

  if (!project) notFound();

  return (
    <div>
      <BreadCrumb pathname={`/`} />
      <h1>{project.title}</h1>
    </div>
  );
}

import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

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
      <h1>{project.title}</h1>
    </div>
  );
}

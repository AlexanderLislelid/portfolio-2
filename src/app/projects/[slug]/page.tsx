import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import BreadCrumb from "@/components/navigation/BreadCrumb";
import ProjectName from "@/components/text/ProjectName";
import CopyLinkBtn from "@/components/buttons/CopyLinkBtn";
import Image from "next/image";
import PrimaryBtn from "@/components/buttons/PrimaryBtn";
import SecondaryBtn from "@/components/buttons/SecondaryBtn";
import ContentTitle from "@/components/layout/ContentTitle";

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
      <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] mb-4 ">
        {project.title}
      </h1>
      <div className="font-mono text-sm flex items-baseline gap-4 flex-wrap">
        <CopyLinkBtn />
        <span>{project.year}</span>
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
      <div className="my-8 flex flex-col gap-2">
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
        <p className="font-mono text-sm">
          {">"} {project.images[0].alt}
        </p>
      </div>
      <div className="flex gap-4 flex-wrap">
        <PrimaryBtn newTab href={project.liveUrl}>
          Live site
        </PrimaryBtn>
        <SecondaryBtn href={project.githubUrl}>GitHub repo</SecondaryBtn>
      </div>
      <div className="my-12 flex flex-col gap-12">
        <article>
          <ContentTitle number={1} title="About the project" size="sm" />
          <p className="mt-6 max-w-prose">{project.about}</p>
        </article>
        <section>
          <ContentTitle number={2} title="Tools" size="sm" />
          <ul className="mt-6 flex flex-wrap gap-2 font-mono text-sm">
            {project.tools.map((tool) => (
              <li
                key={tool}
                className="border border-border bg-surface px-3 py-1"
              >
                {tool}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

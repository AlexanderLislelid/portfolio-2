import PrimaryBtn from "@/components/buttons/PrimaryBtn";
import SecondaryBtn from "@/components/buttons/SecondaryBtn";
import ContentTitle from "@/components/layout/ContentTitle";
import ProjectCard from "@/components/cards/ProjectCard";
import { projects } from "@/data/projects";
import Overline from "@/components/text/Overline";

export default function Home() {
  return (
    <div className="bg-grid sm:px-12 px-4 min-h-screen">
      <div className="max-w-300 mx-auto">
        <div className="py-8">
          <Overline text={`System.boot("portfolio")_`} />
        </div>
        <h1 className="text-[clamp(44px,15vw,88px)] font-bold uppercase leading-[0.9] text">
          alexander
          <span className="text-primary block">lislelid</span>
        </h1>
        <p className="mt-6 sm:max-w-125 text-muted">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <div className="flex gap-4 py-6 mb-22">
          <PrimaryBtn href="/contact">Contact Me</PrimaryBtn>
          <SecondaryBtn
            href="https://github.com/AlexanderLislelid"
            newTab={true}
          >
            GitHub
          </SecondaryBtn>
        </div>
        <ContentTitle number={1} title="Projects" />
        <div className="pt-6 pb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}

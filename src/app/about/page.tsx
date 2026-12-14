import CareerLog from "@/components/layout/CareerLog";
import ContentTitle from "@/components/layout/ContentTitle";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="px-4 sm:px-6 max-w-300 mx-auto">
      <div className="flex flex-col md:flex-row  md:justify-between gap-8 py-8">
        <div className="max-w-100 lg:max-w-130 flex flex-col gap-4">
          <span className="font-mono text-sm text-secondary">
            {">"} whoami_
          </span>
          <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] mb-4 lg:text-[72px]">
            From factory floor to{" "}
            <span className="text-primary block whitespace-nowrap">
              front-end
            </span>
          </h1>
          <p className="text-muted">
            Front-end developer with a trade certificate in automation and 13
            years as a production operator at a solar company. I swapped the
            factory floor for a code editor.
          </p>
        </div>
        <div>
          <div className="w-72 lg:w-96 shrink-0 self-start bg-border p-1 [clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,0_100%)]">
            <Image
              src="/me-clipped.png"
              alt="Portrait of Alexander"
              width={563}
              height={600}
              className="w-full aspect-4/5 object-cover [clip-path:inherit]"
            />
          </div>
          <div className="font-mono p-2 text-sm flex gap-1.5 items-center">
            <p>
              {"> "}status:<span className="text-primary">online</span>
            </p>
            <span>•</span>
            <p>Based in Norway</p>
          </div>
        </div>
      </div>
      <ContentTitle number={1} title="Career log" size="sm" />
      <CareerLog
        period="2024 -> Now"
        title="Front-end developer"
        organization="Noroff Fagskole"
        description="Building responsive, accessible sites with JavaScript, TypeScript, React and Tailwind."
      />
      <CareerLog
        period="2011 -> 2024"
        title="Operator & assistant team leader"
        organization="NorSun"
        description="Mainly quality control: checking product against spec, catching deviations early and reporting them. Some years as assistant team leader on my shift."
      />
      <CareerLog
        period="Apprenticeship"
        title="Automation technician"
        organization="Hydro Aluminium"
        description="Trade certificate in automation. PLC programming, fault-finding and maintenance. My first code ran on machines, not in browsers."
      />
    </div>
  );
}

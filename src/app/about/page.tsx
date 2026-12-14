import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="px-4 sm:px-6 max-w-300 mx-auto">
      <div className="flex flex-col md:flex-row  md:justify-between gap-8 py-8">
        <div className="max-w-100 flex flex-col gap-4">
          <span className="font-mono text-sm text-secondary">
            {">"} whoami_
          </span>
          <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] mb-4 ">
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
        <div className="w-72 shrink-0 self-start bg-border p-1 [clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,0_100%)]">
          <Image
            src="/me-clipped.png"
            alt="Portrait of Alexander Lislelid"
            width={563}
            height={608}
            className="w-full aspect-4/5 object-cover [clip-path:inherit]"
          />
        </div>
      </div>
    </div>
  );
}

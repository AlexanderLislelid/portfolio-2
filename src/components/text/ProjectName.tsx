export default function ProjectName({ projectName }: { projectName: string }) {
  return (
    <span className="text-[12px] font-mono text-secondary">
      {"//"} {projectName}
    </span>
  );
}

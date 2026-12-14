export default function ProjectName({ projectName }: { projectName: string }) {
  return (
    <span className="text-sm font-mono text-secondary">
      {"//"} {projectName}
    </span>
  );
}

export default function Tag({ tag }: { tag: string }) {
  return (
    <span className="text-sm font-mono text-secondary">
      {"//"} {tag}
    </span>
  );
}

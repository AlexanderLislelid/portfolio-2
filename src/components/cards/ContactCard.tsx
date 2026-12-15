import { MoveUpRight } from "lucide-react";
import Link from "next/link";

export default function ContactCard({
  link,
  tag,
  linkText,
}: {
  link: string;
  tag: string;
  linkText: string;
}) {
  return (
    <Link
      href={link}
      className="group flex justify-between p-4 bg-surface border border-border min-w-80 hover:border-primary/50 transition duration-400"
    >
      <div className="flex flex-col gap-2">
        <p className="text-secondary text-[12px] font-mono">{`// ${tag}`}</p>
        <p>{linkText}</p>
      </div>
      <MoveUpRight
        size={14}
        className="group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-300 self-center "
      />
    </Link>
  );
}

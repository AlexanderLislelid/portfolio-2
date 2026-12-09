import type { ReactNode } from "react";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";

type SecondaryBtnProps = {
  children: ReactNode;
  href: string;
  newTab?: boolean;
};

export default function SecondaryBtn({
  children,
  href,
  newTab,
}: SecondaryBtnProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-6 py-3 border text-secondary font-mono text-[15px] border-secondary hover:bg-secondary/10 focus:bg-secondary/10 transition-colors duration-400"
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
      <MoveUpRight size={14} aria-hidden="true" />
    </Link>
  );
}

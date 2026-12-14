import type { ReactNode } from "react";
import Link from "next/link";

type PrimaryBtnProps = {
  children: ReactNode;
  href: string;
  newTab?: boolean;
};

export default function PrimaryBtn({
  children,
  href,
  newTab,
}: PrimaryBtnProps) {
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="bg-primary font-mono text-bg px-6 py-3 [clip-path:polygon(0_0,100%_0,100%_65%,85%_100%,0_100%)] inline-block text-[15px] transition-colors duration-400 hover:bg-secondary focus-visible:bg-secondary "
    >
      {children}
    </Link>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";

type PrimaryBtnProps = {
  children: ReactNode;
  href: string;
};

export default function PrimaryBtn({ children, href }: PrimaryBtnProps) {
  return <Link href={href}>{children}</Link>;
}

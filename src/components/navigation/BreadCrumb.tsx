import { MoveLeft } from "lucide-react";
import Link from "next/link";

export default function BreadCrumb({ pathname }: { pathname: string }) {
  return (
    <Link
      href={pathname}
      className="flex items-center gap-2 group text-primary text-sm font-mono px-6 py-8"
    >
      <MoveLeft
        size={14}
        className="transition-transform group-hover:-translate-x-1"
      />{" "}
      back to {pathname === "/" ? "projects" : pathname}
    </Link>
  );
}

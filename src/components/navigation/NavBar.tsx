"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "01. projects", href: "/" },
  { name: "02. about", href: "/about" },
  { name: "03. contact", href: "/contact" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-4 font-mono text-sm">
      {navLinks.map((link) => {
        const isActive =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        return (
          <Link
            key={link.name}
            href={link.href}
            className={
              isActive
                ? "text-primary font-bold"
                : "text-body hover:text-secondary"
            }
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

import Link from "next/link";
export default function Logo() {
  return (
    <Link
      href="/"
      className="font-bold font-heading text-text uppercase text-2xl"
    >
      al<span className="text-primary">{"//"}</span>lislelid
    </Link>
  );
}

import type { CSSProperties } from "react";

export default function Overline({ text }: { text: string }) {
  const content = `> ${text}`;

  return (
    <p
      aria-hidden="true"
      style={{ "--chars": content.length } as CSSProperties}
      className="font-mono text-sm text-secondary relative w-max
        before:absolute before:inset-0 before:bg-bg before:animate-typewriter
        after:absolute after:inset-0 after:w-[0.125em] after:bg-secondary after:animate-caret
        motion-reduce:before:hidden motion-reduce:after:hidden "
    >
      {content}
    </p>
  );
}

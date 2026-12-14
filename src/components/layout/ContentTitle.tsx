type ContentTitleProps = {
  number: number;
  title: string;
  size?: "lg" | "sm";
};

const sizes = {
  lg: "uppercase text-3xl sm:text-4xl",
  sm: "text-xl sm:text-2xl",
};

export default function ContentTitle({
  number,
  title,
  size = "lg",
}: ContentTitleProps) {
  return (
    <div className="pb-6 border-b border-border flex gap-4 items-baseline">
      <span className="font-mono text-secondary">0{number}.</span>
      <h2 className={`font-bold ${sizes[size]}`}>{title}</h2>
    </div>
  );
}

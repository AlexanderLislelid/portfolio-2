type ContentTitleProps = {
  number: number;
  title: string;
};

export default function ContentTitle({ number, title }: ContentTitleProps) {
  return (
    <div className="pb-6 border-b border-border flex gap-4 items-baseline">
      <span className="font-mono text-secondary">0{number}.</span>
      <h2 className="font-bold uppercase text-3xl sm:text-4xl">{title}</h2>
    </div>
  );
}

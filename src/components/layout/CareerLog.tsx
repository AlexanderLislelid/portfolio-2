type CareerLogProps = {
  period: string;
  title: string;
  organization: string;
  description: string;
};

export default function CareerLog({
  period,
  title,
  organization,
  description,
}: CareerLogProps) {
  return (
    <div className="flex gap-12 sm:gap-20 py-6">
      <p className="font-mono text-primary text-sm text-nowrap">{period}</p>
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="font-mono text-sm text-secondary">
          {"// "}
          {organization}
        </p>
        <p>{description}</p>
      </div>
    </div>
  );
}

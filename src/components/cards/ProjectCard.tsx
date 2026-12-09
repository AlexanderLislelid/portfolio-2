import Link from "next/link";

export type ProjectCardProps = {
  imgSrc: string;
  imgAlt: string;
  tag: string;
  title: string;
  description: string;
  link: string;
};
export default function ProjectCard({
  imgSrc,
  imgAlt,
  tag,
  title,
  description,
  link,
}: ProjectCardProps) {
  return (
    <article>
      <img src={imgSrc} alt={imgAlt} />
      <div>
        <p>{tag}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <Link href={link}></Link>
      </div>
    </article>
  );
}

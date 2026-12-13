import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, summary, stack, href, repo, image } = project;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative aspect-[16/10] bg-gradient-to-br from-surface-2 to-bg">
        {image ? (
          <Image src={image} alt={`${title} screenshot`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-mono text-2xl text-muted/40">
            {title}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-h3 font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{summary}</p>
        <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
        {(href || repo) && (
          <div className="mt-5 flex gap-5 text-sm font-medium">
            {href && (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live site<span className="sr-only">: {title}</span> ↗
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                Source<span className="sr-only">: {title}</span> ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

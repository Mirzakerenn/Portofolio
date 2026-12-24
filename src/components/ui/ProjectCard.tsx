import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { categoryLabels } from "@/lib/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const shown = project.tech.slice(0, 3);
  const extra = project.tech.length - shown.length;

  return (
    <article className="group relative h-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]">
      <ProjectVisual
        project={project}
        priority={priority}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
      />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span>{categoryLabels[project.category]}</span>
          {project.badge && (
            <span className="rounded-full border border-border-strong px-2 py-0.5 normal-case tracking-normal text-text">
              {project.badge}
            </span>
          )}
        </div>
        <h3 className="text-xl font-semibold tracking-tight">
          {/* Seluruh kartu bisa diklik lewat pseudo-element link ini */}
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label="Teknologi">
          {shown.map((t) => (
            <li key={t} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-muted">+{extra}</li>
          )}
        </ul>
      </div>
    </article>
  );
}

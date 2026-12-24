import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import { categoryLabels, getAdjacent, getProject } from "@/lib/projects";
import { ProjectSlider } from "@/components/ui/ProjectSlider";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Work`,
    description: project.summary,
  };
}

const linkBase =
  "inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors";

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const adjacent = getAdjacent(project.slug);

  return (
    <article className="mx-auto w-full max-w-6xl px-6 pb-24 pt-28 sm:pt-32">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-text"
      >
        <span aria-hidden="true">←</span> Semua karya
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
          <span>{categoryLabels[project.category]}</span>
          {project.badge && (
            <span className="rounded-full border border-border-strong px-2.5 py-0.5 normal-case tracking-normal text-text">
              {project.badge}
            </span>
          )}
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 text-lg text-muted text-balance sm:text-xl">{project.summary}</p>

        {(project.repo || project.demo || project.link) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkBase} bg-accent text-accent-fg hover:opacity-85`}
              >
                Coba demo <span aria-hidden="true">↗</span>
                <span className="sr-only">(tab baru)</span>
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkBase} border border-border-strong hover:bg-surface-2`}
              >
                Lihat repo <span aria-hidden="true">↗</span>
                <span className="sr-only">(tab baru)</span>
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkBase} border border-border-strong hover:bg-surface-2`}
              >
                {project.linkLabel ?? "Buka tautan"} <span aria-hidden="true">↗</span>
                <span className="sr-only">(tab baru)</span>
              </a>
            )}
          </div>
        )}
      </header>

      {/* Dokumentasi: slider gambar (autoplay 3 dtk, geser, perbesar) */}
      <Reveal className="mt-12">
        {project.images.length > 0 ? (
          <ProjectSlider images={project.images} title={project.title} />
        ) : (
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
            <ProjectVisual project={project} sizes="(min-width: 1152px) 1104px, 92vw" priority />
          </div>
        )}
      </Reveal>

      {/* Isi */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <section aria-labelledby="tentang">
          <h2 id="tentang" className="font-mono text-xs uppercase tracking-widest text-muted">
            Tentang proyek
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{project.description}</p>

          {project.note && (
            <p className="mt-8 max-w-2xl rounded-2xl border border-border bg-surface px-5 py-4 text-sm leading-relaxed text-muted">
              <span className="font-medium text-text">Catatan. </span>
              {project.note}
            </p>
          )}
        </section>

        <aside aria-label="Ringkasan proyek" className="lg:border-l lg:border-border lg:pl-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Teknologi</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">Kategori</h2>
          <p className="mt-3 text-sm">{categoryLabels[project.category]}</p>
        </aside>
      </div>

      {/* Prev / Next */}
      {adjacent && (
        <nav aria-label="Proyek lain" className="mt-24 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          <Link
            href={`/work/${adjacent.prev.slug}`}
            className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-muted">← Sebelumnya</span>
            <span className="mt-2 block text-lg font-semibold tracking-tight">{adjacent.prev.title}</span>
          </Link>
          <Link
            href={`/work/${adjacent.next.slug}`}
            className="group rounded-2xl border border-border bg-surface p-5 text-left transition-colors hover:border-border-strong sm:text-right"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-muted">Berikutnya →</span>
            <span className="mt-2 block text-lg font-semibold tracking-tight">{adjacent.next.title}</span>
          </Link>
        </nav>
      )}
    </article>
  );
}

import Image from "next/image";
import type { Project } from "@/types/portfolio";
import { categoryLabels } from "@/lib/projects";

function initials(title: string) {
  const words = title.replace(/[_-]/g, " ").split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words.slice(0, 2).map((w) => w[0]).join("") : title.slice(0, 2)).toUpperCase();
}

/** Cover proyek: gambar pertama, atau placeholder monokrom bila belum ada gambar. */
export function ProjectVisual({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const cover = project.images[0];

  if (cover) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Gambar untuk ${project.title} belum tersedia`}
      className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-surface-2"
      style={{
        backgroundImage:
          "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <span className="text-outline text-7xl font-bold leading-none tracking-tight sm:text-8xl">
        {initials(project.title)}
      </span>
      <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-widest text-muted">
        {categoryLabels[project.category]}
      </span>
    </div>
  );
}

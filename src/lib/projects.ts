import { projects } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";

export const categoryLabels: Record<ProjectCategory, string> = {
  technical: "Technical",
  digital: "Digital",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Proyek sebelum dan sesudah (berputar) untuk navigasi di halaman detail. */
export function getAdjacent(slug: string): { prev: Project; next: Project } | null {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1 || projects.length < 2) return null;
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

/** Kelompokkan gambar menurut `group` dengan mempertahankan urutan. */
export function groupImages(images: Project["images"]) {
  const groups: { title: string; images: Project["images"] }[] = [];
  for (const img of images) {
    const title = img.group ?? "Galeri";
    const found = groups.find((g) => g.title === title);
    if (found) found.images.push(img);
    else groups.push({ title, images: [img] });
  }
  return groups;
}

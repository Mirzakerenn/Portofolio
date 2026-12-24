import type { Metadata } from "next";
import { projects } from "@/data/portfolio";
import { WorkGallery } from "@/components/sections/WorkGallery";

export const metadata: Metadata = {
  title: "Work — Mirza Suria Sahir",
  description: "Kumpulan proyek Technical dan Digital oleh Mirza Suria Sahir.",
};

export default function WorkPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-24 pt-28 sm:pt-32">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">Work</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">Karya</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Proyek kuliah, lab pribadi, dan kegiatan pengabdian. Klik kartu untuk melihat detailnya.
      </p>
      <div className="mt-10">
        <WorkGallery projects={projects} />
      </div>
    </section>
  );
}

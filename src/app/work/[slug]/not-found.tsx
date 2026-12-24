import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-24 pt-32 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Proyek tidak ditemukan</h1>
      <p className="mt-3 text-muted">Tautannya mungkin salah atau proyeknya sudah dipindahkan.</p>
      <Link
        href="/work"
        className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg hover:opacity-85"
      >
        Lihat semua karya
      </Link>
    </section>
  );
}

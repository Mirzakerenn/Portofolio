import { skills, toolbox } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">What I Can Do</p>
          <h2 id="skills-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Dari ide sampai aplikasi yang jalan.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <li key={s.number}>
              <Reveal delay={(i % 3) * 0.08} className="h-full border-t border-border-strong pt-5">
                <span className="text-outline font-mono text-5xl font-bold leading-none">{s.number}</span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-16">
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Tools yang saya pakai</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {toolbox.map((t) => (
              <li key={t} className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

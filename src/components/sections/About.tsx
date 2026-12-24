"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { metrics, profile, traits } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const [active, setActive] = useState(0);
  const uid = useId();

  return (
    <section id="about" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">About</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Belajar sambil membangun, satu proyek demi satu proyek.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal delay={0.05}>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Saya {profile.name}, mahasiswa {profile.university} dan vibe coder: saya
              mengubah ide menjadi aplikasi yang jalan, dibantu AI, mulai dari aplikasi web,
              analisis data, sampai lab keamanan jaringan pribadi.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-6">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-xs leading-snug text-muted sm:text-sm">{m.label}</dt>
                  <dd className="text-4xl font-semibold tracking-tight sm:text-5xl">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                Mata kuliah
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.courses.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted"
                  >
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-xl text-muted">{profile.interests}</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Tentang saya</h3>
            <ul className="mt-4 space-y-3">
              {traits.map((t, i) => {
                const open = active === i;
                return (
                  <li key={t.title}>
                    <div
                      className={`rounded-2xl border bg-surface transition-colors ${
                        open ? "border-border-strong" : "border-border"
                      }`}
                    >
                      <h4>
                        <button
                          type="button"
                          onClick={() => setActive(i)}
                          onMouseEnter={(e) => {
                            if (e.nativeEvent instanceof MouseEvent && window.matchMedia("(hover: hover)").matches)
                              setActive(i);
                          }}
                          aria-expanded={open}
                          aria-controls={`${uid}-${i}`}
                          className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-lg font-medium"
                        >
                          {t.title}
                          <span
                            aria-hidden="true"
                            className={`text-xl text-muted transition-transform ${open ? "rotate-45" : ""}`}
                          >
                            +
                          </span>
                        </button>
                      </h4>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            id={`${uid}-${i}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 text-muted">{t.description}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { awardGroupLabels, awards } from "@/data/portfolio";
import type { Award } from "@/types/portfolio";
import { Reveal } from "@/components/ui/Reveal";

const groupOrder: Award["group"][] = ["sertifikasi", "kekayaan-intelektual", "seminar", "pengabdian"];

const linkCls =
  "inline-flex items-center rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-surface-2";

export function Awards() {
  return (
    <section id="awards" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Awards &amp; Trainings
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Sertifikat, pelatihan, dan dokumentasi kegiatan.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-14">
          {groupOrder.map((group) => {
            const items = awards.filter((a) => a.group === group);
            if (!items.length) return null;
            return (
              <Reveal key={group}>
                <h3 className="flex items-baseline gap-3 border-b border-border pb-3 text-xl font-semibold tracking-tight">
                  {awardGroupLabels[group]}
                  <span className="font-mono text-xs font-normal text-muted">{items.length}</span>
                </h3>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {items.map((a) => {
                    const hasPhotos = a.images.length > 0;
                    return (
                      <li
                        key={a.id}
                        className={`rounded-2xl border border-border bg-surface p-5 ${
                          hasPhotos ? "md:col-span-2 md:grid md:grid-cols-[1fr_1.5fr] md:gap-8 md:p-6" : "flex flex-col"
                        }`}
                      >
                        <div className={hasPhotos ? "md:self-center" : ""}>
                          <h4 className="text-base font-medium leading-snug text-balance">{a.title}</h4>
                          {(a.issuer || a.date) && (
                            <p className="mt-2 text-sm text-muted">
                              {[a.issuer, a.date].filter(Boolean).join(" · ")}
                            </p>
                          )}
                          {a.note && <p className="mt-2 text-sm text-muted">{a.note}</p>}
                          {(a.url || a.verifyUrl) && (
                            <div className="mt-4 flex flex-wrap gap-2 pt-1">
                              {a.url && (
                                <a href={a.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                                  Lihat sertifikat ↗
                                  <span className="sr-only"> — {a.title} (tab baru)</span>
                                </a>
                              )}
                              {a.verifyUrl && (
                                <a href={a.verifyUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                                  Verifikasi ↗
                                  <span className="sr-only"> — {a.title} (tab baru)</span>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                        {hasPhotos && (
                          <div
                            className={`mt-5 grid gap-2 md:mt-0 ${
                              a.images.length > 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"
                            }`}
                          >
                            {a.images.map((img, i) => (
                              <Image
                                key={img.src}
                                src={img.src}
                                alt={img.alt}
                                width={img.width}
                                height={img.height}
                                sizes="(min-width: 768px) 30vw, 90vw"
                                className={`h-full w-full rounded-xl border border-border object-cover ${
                                  a.images.length > 2 && i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

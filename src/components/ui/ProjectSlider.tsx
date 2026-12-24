"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue } from "framer-motion";
import type { ProjectImage } from "@/types/portfolio";

const AUTOPLAY_MS = 3000;

const roundBtn =
  "inline-flex size-11 items-center justify-center rounded-full border border-border-strong bg-bg/85 text-text backdrop-blur transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/** Teks keterangan: nama kelompok bila ada, kalau tidak deskripsi gambar. */
const captionOf = (img: ProjectImage) => img.group ?? img.alt;

export function ProjectSlider({ images, title }: { images: ProjectImage[]; title: string }) {
  const n = images.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [width, setWidth] = useState(0);

  const viewport = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  // Preferensi gerak: tanpa autoplay & tanpa animasi bila pengguna meminta "reduce motion"
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      setPlaying(!mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Ukuran area tampil
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Geser track ke slide aktif
  useEffect(() => {
    const controls = animate(x, -index * width, {
      duration: reduced ? 0 : 0.55,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [index, width, reduced, x]);

  // Hanya jalan bila tab terlihat di layar
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay 3 detik; timer di-reset tiap pindah slide
  const running = playing && !hovered && !focused && !lightbox && visible && n > 1;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % n), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [running, index, n]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  }

  const current = images[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`Dokumentasi ${title}`}
      onKeyDown={onKeyDown}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="group relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <div ref={viewport} className="overflow-hidden">
          <motion.ul
            style={{ x }}
            drag={n > 1 ? "x" : false}
            dragConstraints={{ left: -(n - 1) * width, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              const threshold = width * 0.18;
              if (info.offset.x < -threshold || info.velocity.x < -450) go(index + 1);
              else if (info.offset.x > threshold || info.velocity.x > 450) go(index - 1);
              else animate(x, -index * width, { duration: 0.3 });
            }}
            className="flex touch-pan-y"
          >
            {images.map((img, i) => (
              <li
                key={img.src}
                aria-roledescription="slide"
                aria-label={`${i + 1} dari ${n}`}
                aria-hidden={i !== index}
                className="relative aspect-[16/10] w-full shrink-0 sm:aspect-[16/9]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  draggable={false}
                  priority={i === 0}
                  loading={i <= 1 ? "eager" : "lazy"}
                  sizes="(min-width: 1152px) 1104px, 92vw"
                  className="select-none object-contain"
                />
                <button
                  type="button"
                  onClick={() => setLightbox(true)}
                  tabIndex={i === index ? 0 : -1}
                  aria-label={`Perbesar gambar ${i + 1}`}
                  className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
                />
              </li>
            ))}
          </motion.ul>
        </div>

        {n > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Gambar sebelumnya" className={`${roundBtn} absolute left-3 top-1/2 -translate-y-1/2`}>
              <Arrow dir="prev" />
            </button>
            <button type="button" onClick={next} aria-label="Gambar berikutnya" className={`${roundBtn} absolute right-3 top-1/2 -translate-y-1/2`}>
              <Arrow dir="next" />
            </button>
          </>
        )}
      </div>

      {/* Keterangan & kontrol */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="min-w-0 flex-1 basis-60 text-sm text-muted" aria-live={playing ? "off" : "polite"}>
          {captionOf(current)}
        </p>

        {n > 1 && (
          <div className="flex items-center gap-4">
            <ul className="flex items-center gap-1" aria-label="Pilih gambar">
              {images.map((img, i) => (
                <li key={img.src}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Gambar ${i + 1}`}
                    aria-current={i === index}
                    className="flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        i === index ? "w-6 bg-text" : "w-2 bg-border-strong"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <span className="font-mono text-xs tabular-nums text-muted" aria-hidden="true">
              {index + 1} / {n}
            </span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Jeda pergantian otomatis" : "Putar pergantian otomatis"}
              aria-pressed={playing}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border-strong transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
              </svg>
            </button>
          </div>
        )}
      </div>

      {lightbox && (
        <Lightbox
          images={images}
          index={index}
          onPrev={prev}
          onNext={next}
          onClose={() => setLightbox(false)}
        />
      )}
    </div>
  );
}

function Lightbox({
  images,
  index,
  onPrev,
  onNext,
  onClose,
}: {
  images: ProjectImage[];
  index: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const img = images[index];
  const n = images.length;

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    dlg.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (dlg.open) dlg.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Tampilan gambar diperbesar"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") onPrev();
        if (e.key === "ArrowRight") onNext();
      }}
      className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
    >
      <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes="100vw"
          className="max-h-[78dvh] w-auto max-w-full rounded-xl object-contain"
        />
        <p className="max-w-2xl text-center text-sm text-white/80">
          {captionOf(img)} <span className="font-mono text-xs text-white/60">· {index + 1} / {n}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup"
        className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {n > 1 && (
        <>
          <button type="button" onClick={onPrev} aria-label="Gambar sebelumnya" className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25">
            <Arrow dir="prev" />
          </button>
          <button type="button" onClick={onNext} aria-label="Gambar berikutnya" className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25">
            <Arrow dir="next" />
          </button>
        </>
      )}
    </dialog>
  );
}

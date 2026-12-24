"use client";

import Image from "next/image";
import { ContactButton } from "@/components/contact/ContactButton";
import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const { hero } = profile;
  const [firstWord, ...restWords] = hero.outlineText.split(" ");

  // "Kurangi gerakan" ditangani MotionProvider: perpindahan (y/scale) dimatikan, fade tetap.
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" className="relative isolate overflow-hidden pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Panggung: teks outline di belakang, portrait di depan */}
        <div className="relative mx-auto flex h-[min(58svh,34rem)] items-end justify-center">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-outline pointer-events-none absolute inset-x-0 top-2 z-0 select-none whitespace-nowrap text-center text-[clamp(2.6rem,11.5vw,10rem)] font-bold leading-[0.92] tracking-tight"
          >
            <span className="block">{firstWord}</span>
            <span className="block">{restWords.join(" ")}</span>
          </motion.div>

          <motion.div
            {...reveal(0.1)}
            className="relative z-10 aspect-[4/5] h-full [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
          >
            {hasPortrait ? (
              <Image
                src={profile.portrait}
                alt={`Foto ${profile.name}`}
                fill
                priority
                sizes="(min-width: 768px) 460px, 80vw"
                className="object-contain object-bottom"
              />
            ) : (
              <PortraitPlaceholder />
            )}
          </motion.div>
        </div>

        {/* Headline + CTA */}
        <div className="relative z-20 -mt-4 pb-20 text-center sm:pb-28">
          <motion.h1
            {...reveal(0.25)}
            className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            <span className="sr-only">{profile.name} — </span>
            {hero.headline}
          </motion.h1>
          <motion.p
            {...reveal(0.35)}
            className="mx-auto mt-4 max-w-xl text-lg text-muted text-balance"
          >
            {hero.subtext}
          </motion.p>
          <motion.div
            {...reveal(0.45)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href={hero.primaryCta.href}
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-85"
            >
              {hero.primaryCta.label}
            </Link>
            <ContactButton
              className="inline-flex items-center rounded-full border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-2"
            >
              {hero.secondaryCta.label}
            </ContactButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

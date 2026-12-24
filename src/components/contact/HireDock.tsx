"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContact } from "./ContactProvider";

/**
 * Tombol "Hire Me" melayang. Agar tidak menutupi konten (terutama di ponsel):
 * baru muncul setelah melewati hero, sembunyi saat menggulir turun,
 * muncul lagi saat menggulir naik, dan hilang saat section kontak terlihat.
 */
export function HireDock() {
  const { open, isOpen } = useContact();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let nearFooter = false;
    const footer = document.getElementById("contact");
    const io = footer
      ? new IntersectionObserver(([entry]) => {
          nearFooter = entry.isIntersecting;
          if (nearFooter) setVisible(false);
        })
      : null;
    if (footer) io?.observe(footer);

    const onScroll = () => {
      const y = window.scrollY;
      const goingUp = y < lastY - 4;
      const goingDown = y > lastY + 4;
      if (y < 500 || nearFooter) setVisible(false);
      else if (goingUp) setVisible(true);
      else if (goingDown) setVisible(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && !isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <button
            type="button"
            onClick={open}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-fg shadow-[0_8px_28px_-8px_rgba(0,0,0,0.45)] transition-opacity hover:opacity-85"
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-accent-fg" />
            Hire Me
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

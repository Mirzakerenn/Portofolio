"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems, spySections, type NavItem } from "@/lib/nav";
import { useContact } from "@/components/contact/ContactProvider";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const { open: openContact, isOpen: contactOpen } = useContact();
  const [spy, setSpy] = useState<NavItem["id"]>("home");
  // Setelah link diklik, item itu langsung aktif sampai pengguna menggulir sendiri.
  const lockRef = useRef<NavItem["id"] | null>(null);

  // Scroll-spy untuk section di halaman Home
  useEffect(() => {
    lockRef.current = null; // kunci lama tidak berlaku setelah pindah halaman
    if (pathname !== "/") return;

    const update = () => {
      if (lockRef.current) return;
      let current: NavItem["id"] = "home";
      for (const id of spySections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = "contact";
      setSpy(current);
    };

    const release = () => {
      lockRef.current = null;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Gerakan pengguna sendiri mengembalikan kendali ke scroll-spy
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", release);
    window.addEventListener("pointerdown", release); // termasuk menyeret scrollbar
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", release);
      window.removeEventListener("pointerdown", release);
    };
  }, [pathname]);

  function handleNavClick(id: NavItem["id"]) {
    if (pathname === "/" && id !== "work") {
      lockRef.current = id;
      setSpy(id);
    }
  }

  const active: NavItem["id"] | null = pathname.startsWith("/work")
    ? "work"
    : pathname === "/"
      ? spy
      : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <motion.nav
        aria-label="Navigasi utama"
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-border bg-surface/80 p-1 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:gap-1 sm:p-1.5"
      >
        <ul className="flex items-center">
          {navItems.map((item) => {
            const isActive = active === item.id;
            const cls = `relative block rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${
              isActive ? "text-accent-fg" : "text-muted hover:text-text"
            }`;
            const pill = isActive && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            );
            if (item.id === "contact") {
              // Contact membuka modal kontak
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={openContact}
                    aria-haspopup="dialog"
                    aria-expanded={contactOpen}
                    className={cls}
                  >
                    {pill}
                    <span className="relative">{item.label}</span>
                  </button>
                </li>
              );
            }
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={
                    isActive ? (item.id === "home" || item.id === "work" ? "page" : "location") : undefined
                  }
                  className={cls}
                >
                  {pill}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />
        <ThemeToggle />
      </motion.nav>
    </div>
  );
}

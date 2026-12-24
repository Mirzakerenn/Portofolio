"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

/** Menyalin email tanpa menampilkannya sebagai teks di halaman. */
export function CopyEmailButton({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      // Cadangan untuk browser/konteks tanpa Clipboard API
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center justify-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2 ${className}`}
    >
      {state === "copied" ? "Email tersalin ✓" : state === "failed" ? "Gagal menyalin" : "Salin Email"}
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? "Email berhasil disalin" : state === "failed" ? "Gagal menyalin email" : ""}
      </span>
    </button>
  );
}

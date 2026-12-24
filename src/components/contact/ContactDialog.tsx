"use client";

import { useEffect, useRef, useState } from "react";
import { useContact } from "./ContactProvider";
import { CopyEmailButton } from "./CopyEmailButton";

const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "mt-1.5 w-full rounded-xl border border-border-strong bg-surface px-3.5 py-2.5 text-base text-text placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm";

export function ContactDialog() {
  const { isOpen, close } = useContact();
  const ref = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (isOpen && !dlg.open) {
      dlg.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!isOpen && dlg.open) dlg.close();
    if (!isOpen) {
      document.documentElement.style.overflow = "";
      // Reset form setelah animasi tutup
      const t = setTimeout(() => setStatus("idle"), 250);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ENDPOINT) {
      setStatus("error");
      return;
    }
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close(); // klik latar gelap
      }}
      className="contact-dialog m-auto w-[min(32rem,calc(100%-2rem))] max-w-none rounded-3xl border border-border bg-bg p-0 text-text shadow-2xl backdrop:bg-black/50 max-sm:mb-0 max-sm:w-full max-sm:rounded-b-none"
    >
      <div className="max-h-[90dvh] overflow-y-auto p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Contact</p>
            <h2 id="contact-title" className="mt-2 text-2xl font-semibold tracking-tight">
              Punya ide atau proyek?
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Tutup"
            className="-mr-2 -mt-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-text"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {status === "success" ? (
          <div className="mt-6" role="status">
            <p className="text-lg font-medium">Terima kasih, pesanmu terkirim.</p>
            <p className="mt-2 text-muted">Saya akan membalas secepatnya.</p>
            <button
              type="button"
              onClick={close}
              className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg hover:opacity-85"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="c-name" className="text-sm font-medium">Nama</label>
              <input id="c-name" name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="c-email" className="text-sm font-medium">Email</label>
              <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
            </div>
            <div>
              <label htmlFor="c-msg" className="text-sm font-medium">Pesan</label>
              <textarea id="c-msg" name="message" required rows={4} className={`${field} resize-y`} />
            </div>
            {/* Jebakan bot: manusia tidak melihat/mengisinya */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {status === "error" && (
              <p role="alert" className="rounded-xl border border-border-strong bg-surface-2 px-4 py-3 text-sm">
                {ENDPOINT
                  ? "Pesan gagal terkirim. Coba lagi, atau salin email saya dan kirim langsung."
                  : "Form belum aktif. Salin email saya dan kirim langsung."}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center">
              <CopyEmailButton />
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-85 disabled:opacity-50 sm:ml-auto"
              >
                {status === "sending" ? "Mengirim…" : "Kirim Pesan"}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

import { profile } from "@/data/portfolio";
import { ContactButton } from "@/components/contact/ContactButton";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

const ghost =
  "inline-flex w-fit items-center justify-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-16 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Punya ide atau proyek?
          </h2>
          <p className="mt-3 max-w-md text-muted">
            Kirim pesan lewat form, atau salin email saya dan hubungi langsung.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ContactButton className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-85">
            Kirim Pesan
          </ContactButton>
          <CopyEmailButton />
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={ghost}>
            GitHub ↗
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={ghost}>
              LinkedIn ↗
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-6xl px-6 py-6 text-sm text-muted">
          © 2026 {profile.name} · {profile.tagline}
          {profile.location && <> · {profile.location}</>}
        </p>
      </div>
    </footer>
  );
}

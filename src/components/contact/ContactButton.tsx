"use client";

import { useContact } from "./ContactProvider";

/** Tombol pembuka modal kontak. */
export function ContactButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open } = useContact();
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}

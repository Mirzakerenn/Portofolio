"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ContactDialog } from "./ContactDialog";
import { HireDock } from "./HireDock";

interface ContactContextValue {
  open: () => void;
  close: () => void;
  isOpen: boolean;
}

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact harus dipakai di dalam ContactProvider");
  return ctx;
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);

  return (
    <ContactContext.Provider value={value}>
      {children}
      <HireDock />
      <ContactDialog />
    </ContactContext.Provider>
  );
}

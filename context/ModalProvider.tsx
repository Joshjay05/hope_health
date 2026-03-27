"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { WaitlistModal } from "@/components/ui/modal/Waitlist";

type Ctx = {
  openWaitlist: () => void;
  closeWaitlist: () => void;
};

const ModalContext = createContext<Ctx | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const openWaitlist = useCallback(() => setIsWaitlistOpen(true), []);
  const closeWaitlist = useCallback(() => setIsWaitlistOpen(false), []);

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent;
      if (ce.detail?.modalId === "waitlist") openWaitlist();
    };
    window.addEventListener("openModal", handler);
    return () => window.removeEventListener("openModal", handler);
  }, [openWaitlist]);

  return (
    <ModalContext.Provider value={{ openWaitlist, closeWaitlist }}>
      {children}
      <WaitlistModal isOpen={isWaitlistOpen} onClose={closeWaitlist} />
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}
